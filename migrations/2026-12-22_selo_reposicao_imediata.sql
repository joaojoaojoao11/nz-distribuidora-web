-- Linhas com reposição imediata: com saldo no pátio, o selo é "Pronta entrega",
-- nunca "Últimas unidades". Zerado continua "Sob encomenda". João, 22/12/2026.
-- Mesma régua em api/_lib/handlers/estoque.ts (classificar).
begin;
alter table loja_config add column if not exists linhas_reposicao_imediata text[] not null default '{}';
update loja_config set linhas_reposicao_imediata = array['nzfilm'] where id = 1;
create or replace view loja_catalogo_completo as
 SELECT p.id,
    p.slug,
    p.erp_sku,
    p.tipo_vinculo,
    p.pai_id,
    p.alias_de,
    p.nome,
    p.subtitulo,
    p.marca_exibicao,
    p.brand_key,
    p.linha_key,
    p.linha_label,
    p.vertical,
    p.kind,
    p.aplicacoes,
    p.codigo,
    p.imagem,
    p.galeria,
    p.hex,
    p.cor_declarada,
    p.transparente,
    p.hex_inferido,
    p.acabamentos,
    p.acabamento_label,
    p.familia_padrao,
    p.descricao,
    p.ficha,
    p.badges,
    p.garantia_anos,
    p.durabilidade_anos,
    p.legacy_path,
    p.shipping_profile_id,
    p.seo_titulo,
    p.seo_descricao,
    p.ordem,
    p.origem,
    e.largura_m,
    e.metragem_padrao,
    e.unidade,
        CASE
            WHEN (e.sku IS NULL) THEN NULL::text
            WHEN ((NOT e.ativo) OR (e.saldo_ml <= (0)::numeric)) THEN 'sob-encomenda'::text
            WHEN (p.linha_key = ANY (c.linhas_reposicao_imediata)) THEN 'pronta-entrega'::text
            WHEN (e.saldo_ml <= COALESCE(NULLIF(e.estoque_minimo, (0)::numeric), c.limite_ultimas_unidades_ml)) THEN 'ultimas-unidades'::text
            ELSE 'pronta-entrega'::text
        END AS nivel_estoque,
    GREATEST(p.atualizado_em, COALESCE(e.sincronizado_em, p.atualizado_em)) AS atualizado_em,
    ( SELECT COALESCE(jsonb_agg(jsonb_build_object('tipo', m.tipo, 'url', m.url, 'poster', m.poster_url, 'alt', m.alt, 'largura', m.largura, 'altura', m.altura, 'duracao', m.duracao_s) ORDER BY m.capa DESC, m.ordem, m.criado_em), '[]'::jsonb) AS "coalesce"
           FROM produto_midia m
          WHERE (m.produto_id = p.id)) AS midias,
    p.hex_amostra,
    p.paleta_amostra,
    p.publicar_em,
    p.variante,
    ( SELECT pp.slug
           FROM produtos pp
          WHERE (pp.id = p.pai_id)) AS pai_slug,
        CASE
            WHEN ((p.kind = 'vestuario'::text) AND (COALESCE(e.preco_rolo, (0)::numeric) > (0)::numeric)) THEN e.preco_rolo
            ELSE NULL::numeric
        END AS preco_publico
   FROM ((produtos p
     LEFT JOIN erp_produtos e ON ((e.sku = p.erp_sku)))
     CROSS JOIN loja_config c)
  WHERE (p.publicado AND (NOT p.oculto_manual) AND ((p.tipo_vinculo = 'familia'::text) OR COALESCE(e.ativo, false)));
commit;
notify pgrst, 'reload schema';
-- VOLTA: update loja_config set linhas_reposicao_imediata = '{}' where id = 1;

-- NZFILM: garantia, catálogo em PDF e números medidos na loja, e perfil de frete.
-- Rodar ANTES do deploy (o registro novo grava linha_escolhida = 'NZFilm').
-- Só acrescenta: nenhum registro de garantia existente muda.
begin;

alter table public.garantias_nz drop constraint garantias_nz_linha_escolhida_check;
alter table public.garantias_nz add constraint garantias_nz_linha_escolhida_check
  check (linha_escolhida in ('NZWrap', 'PPF', 'NZFilm'));

-- Prism: medição da NZ em 22/12/2026 (LS160, G35 e G5). Carbon e garantias: registro da linha.
insert into public.linha_familias
  (linha_key, familia_key, label, prefixos, nome_prefixos, ficha, chamada, aplicacoes, cuidados, fonte_nota, publicado, ordem, pagina_url, catalogo_url, galeria)
values
  ('nzfilm', 'prism', 'NZFILM Prism Ceramic', '{}', array['prism ceramic'],
   '[{"label":"Infravermelho barrado","value":"90,8% na G35 e 95,2% na G5 (medição NZ, 940 nm)"},{"label":"UV barrado","value":"100% na medição"},{"label":"Espessura","value":"2 mil (cerca de 50 micra)"},{"label":"Garantia","value":"12 anos"},{"label":"Interferência em sinais","value":"Nenhuma: película sem metal"}]',
   'Nano cerâmica para quem quer o carro mais fresco sem depender só do vidro escuro.', array['Vidros automotivos'],
   'Não abaixe os vidros nos primeiros 7 dias. Limpe com microfibra, água e detergente neutro, sem amônia nem álcool.',
   'Medição da NZ em 22/12/2026 com medidor LS160 (G35 e G5; a G20 não foi medida). Espessura e garantia: ficha técnica e catálogo da linha.',
   true, 10, '/film#prism', '/assets/docs/nzfilm/NZFILM_Prism_Ceramic_Catalogo.pdf',
   '[{"url":"/assets/images/nzfilm/prism.webp","titulo":"NZFILM Prism Ceramic","sub":"Nano cerâmica · 12 anos de garantia"}]'),
  ('nzfilm', 'carbon', 'NZFILM Carbon Sense', '{}', array['carbon sense'],
   '[{"label":"Infravermelho barrado","value":"Até 60%"},{"label":"UV barrado","value":"99%+"},{"label":"Espessura","value":"2 mil (cerca de 50 micra)"},{"label":"Garantia","value":"10 anos"},{"label":"Interferência em sinais","value":"Nenhuma: película sem metal"}]',
   'Carbono para quem pede vidro preto, fechado e uniforme.', array['Vidros automotivos'],
   'Não abaixe os vidros nos primeiros 7 dias. Limpe com microfibra, água e detergente neutro, sem amônia nem álcool.',
   'Dados do catálogo da linha. O rolo atual ainda não foi medido.',
   true, 20, '/film#carbon', '/assets/docs/nzfilm/NZFILM_Carbon_Sense_Catalogo.pdf',
   '[{"url":"/assets/images/nzfilm/carbon.webp","titulo":"NZFILM Carbon Sense","sub":"Carbono · 10 anos de garantia"}]');

update public.linhas set catalogo_url = '/assets/docs/nzfilm/NZFILM_Catalogo_Completo.pdf' where linha_key = 'nzfilm';

-- Número da própria tonalidade, no anúncio dela.
update public.produtos p set ficha = p.ficha || jsonb_build_array(
    jsonb_build_object('label', 'Luz que passa', 'value', v.luz || ' (medição NZ)'),
    jsonb_build_object('label', 'Infravermelho barrado', 'value', v.ir || ' (medição NZ, 940 nm)'))
  from (values ('NZF03', '33,7%', '90,8%'), ('NZF01', '4,2%', '95,2%')) v(sku, luz, ir)
 where p.erp_sku = v.sku and not p.ficha @> '[{"label":"Luz que passa"}]';

-- Frete: peso ESTIMADO (João, 22/12/2026). Anúncios de rolo 1,52 x 30 m, 2 mil, embalado: 7 a 8 kg.
with p as (
  insert into public.shipping_profiles (nome, formato, peso_kg, comprimento_cm, largura_cm, altura_cm, valor_declarado, observacao)
  values ('Rolo NZFILM 1,52 × 30 m', 'rolo', 8, 163, 16, 16, 100,
          'Peso ESTIMADO por anúncios de rolo igual (7 a 8 kg embalado). Pesar um rolo e corrigir.')
  returning id)
insert into public.shipping_profile_lines (profile_id, line_key, is_default) select id, 'nzfilm', true from p;

commit;
notify pgrst, 'reload schema';

-- VOLTA: delete from linha_familias where linha_key='nzfilm'; update linhas set catalogo_url=null where linha_key='nzfilm';
--        delete from shipping_profile_lines where line_key='nzfilm'; delete from shipping_profiles where nome='Rolo NZFILM 1,52 × 30 m';

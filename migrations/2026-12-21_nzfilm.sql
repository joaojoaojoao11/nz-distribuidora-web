-- NZFILM: vertical própria e os 6 produtos (Prism Ceramic e Carbon Sense).
-- Rodar ANTES do deploy: o sync novo grava vertical 'FILM', que a trava antiga recusa.
-- Os produtos continuam ocultos (oculto_manual); ir ao ar é o último passo, à parte.
begin;

create table if not exists bkp_nzfilm_produtos_20261221 as select * from produtos where erp_sku ~ '^NZF[0-9]+$';
alter table bkp_nzfilm_produtos_20261221 enable row level security;

alter table produtos drop constraint produtos_vertical_check;
alter table produtos add constraint produtos_vertical_check
  check (vertical = any (array['PPF','WRAP','SIGN','DECOR','FILM']));

insert into linhas (linha_key, label, marca_key, ficha, chamada, descricao, aplicacoes, publicado, ordem, pagina_url, galeria)
values ('nzfilm', 'NZFILM', 'nzfilm', '[{"label":"Uso","value":"Vidros automotivos"}]'::jsonb,
  'Película automotiva em nano cerâmica e carbono.',
  'Película para vidros automotivos da NZ, nas linhas Prism Ceramic (nano cerâmica) e Carbon Sense (carbono), com as tonalidades G5, G20 e G35.',
  array['automotivo'], true, 130, '/film', '[]'::jsonb)
on conflict (linha_key) do nothing;

-- A linha inteira sai de "Diversos / NZSIGN"
update produtos set linha_key = 'nzfilm', linha_label = 'NZFILM', vertical = 'FILM', kind = 'linha',
       marca_exibicao = 'NZFILM', brand_key = 'nz', aplicacoes = array['automotivo'], oculto_manual = true
 where erp_sku ~ '^NZF[0-9]+$';

with t(sku, linha, tec, ton, ordem, frase) as (values
  ('NZF03','Prism Ceramic','Nano cerâmica','G35',1,'A tonalidade mais clara da linha: escurece sem fechar o vidro.'),
  ('NZF02','Prism Ceramic','Nano cerâmica','G20',2,'O meio-termo entre privacidade e visão de dentro para fora.'),
  ('NZF01','Prism Ceramic','Nano cerâmica','G5',3,'A tonalidade mais escura da linha, para privacidade máxima.'),
  ('NZF06','Carbon Sense','Carbono','G35',4,'A tonalidade mais clara da linha: escurece sem fechar o vidro.'),
  ('NZF05','Carbon Sense','Carbono','G20',5,'O meio-termo entre privacidade e visão de dentro para fora.'),
  ('NZF04','Carbon Sense','Carbono','G5',6,'A tonalidade mais escura da linha, para privacidade máxima.'))
update produtos p set
  nome = t.linha || ' ' || t.ton, subtitulo = t.tec, ordem = t.ordem,
  imagem = '/assets/images/nzfilm/' || lower(split_part(t.linha, ' ', 1) || '-' || t.ton) || '.webp',
  descricao = 'NZFILM ' || t.linha || ' ' || t.ton || ', película automotiva de ' || lower(t.tec) || '. ' || t.frase ||
    ' Não usar no para-brisa nem nos vidros laterais dianteiros, onde o Contran exige pelo menos 70% de passagem de luz (Resolução 960/2022).',
  ficha = jsonb_build_array(jsonb_build_object('label','Tecnologia','value',t.tec), jsonb_build_object('label','Tonalidade','value',t.ton)),
  seo_titulo = 'NZFILM ' || t.linha || ' ' || t.ton || ': película automotiva'
  from t where p.erp_sku = t.sku;

insert into produto_midia (produto_id, tipo, url, alt, ordem, capa, largura, altura, origem)
select p.id, 'imagem', '/assets/images/nzfilm/' || f.arq || '.webp', f.alt, f.ordem, f.ordem = 0, f.w, f.h, 'estatico'
  from produtos p
  cross join lateral (select split_part(lower(p.nome), ' ', 1) l, split_part(lower(p.nome), ' ', 3) g) x
  cross join lateral (values
    (x.l || '-' || x.g, 'Vista de dentro do carro pela ' || p.nome || ' (simulação)', 0, 1600, 1600),
    (x.l, 'Carro com vidros escurecidos, linha ' || p.nome, 1, 1400, 930)) f(arq, alt, ordem, w, h)
 where p.erp_sku in ('NZF01','NZF02','NZF03','NZF04','NZF05','NZF06')
   and not exists (select 1 from produto_midia m where m.produto_id = p.id);

commit;
notify pgrst, 'reload schema';

-- IR AO AR (só com o "pode publicar" do João, depois do deploy):
-- update produtos set oculto_manual = false where erp_sku in ('NZF01','NZF02','NZF03','NZF04','NZF05','NZF06');
-- VOLTA: update produtos p set imagem=b.imagem, nome=b.nome, linha_key=b.linha_key, linha_label=b.linha_label, vertical=b.vertical, kind=b.kind, oculto_manual=true
--        from bkp_nzfilm_produtos_20261221 b where b.id=p.id;

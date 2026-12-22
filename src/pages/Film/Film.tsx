// NZFILM: página da marca de película para vidros (21/12/2026).
//
// Números: Prism G35 e G5 medidos pela NZ em 22/12/2026 (medidor LS160); a G20
// não foi medida. Carbon e garantias vêm do registro da linha (catálogo NZFILM).
// Os PDFs em /assets/docs/nzfilm saem de NZ-AGENTES/CLEDNA/scripts/nzfilm/catalogo.py:
// mudou número aqui, gere os PDFs de novo.
//
// Os cartões de tonalidade levam ao anúncio da NZSTORE quando ele está no ar;
// fora da loja, abrem a Central de Vendas.

import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import { LinkVendas } from '../../components/ContatoVendas/ContatoVendas';
import { SITE_URL } from '../../lib/siteConfig';
import { useShopCatalog } from '../../lib/shop/store';
import styles from './Film.module.css';

const DOCS = '/assets/docs/nzfilm';
const IMG = '/assets/images/nzfilm';
const LOGOS = '/assets/logos/nzfilm';

const TONS = [
  { id: 'g35', nome: 'G35', uso: 'A mais clara. Escurece sem fechar o vidro.' },
  { id: 'g20', nome: 'G20', uso: 'O meio-termo entre privacidade e visão de dentro para fora.' },
  { id: 'g5', nome: 'G5', uso: 'A mais escura. Privacidade máxima.' },
] as const;

const LINHAS = [
  {
    id: 'prism',
    nome: 'Prism Ceramic',
    chamada: 'Nano cerâmica. Menos calor dentro do carro.',
    texto:
      'As partículas de cerâmica trabalham sobre o infravermelho, a parte do sol que esquenta. O conforto térmico não depende só de escurecer o vidro.',
    pontos: ['Barra 95,2% do infravermelho na G5 e 90,8% na G35', '100% de UV barrado na medição', 'Visual neutro, sem metal', '12 anos de garantia'],
    pdf: 'NZFILM_Prism_Ceramic_Catalogo.pdf',
    skus: { g5: 'NZF01', g20: 'NZF02', g35: 'NZF03' },
  },
  {
    id: 'carbon',
    nome: 'Carbon Sense',
    chamada: 'Carbono. O preto que valoriza o carro.',
    texto:
      'O carbono dá o tom fechado e uniforme que o cliente procura quando pede vidro escuro. É a linha de entrada do NZFILM para o dia a dia da loja.',
    pontos: ['Preto profundo e uniforme', 'Barra até 60% do infravermelho e 99%+ de UV', 'Sem metal', '10 anos de garantia'],
    pdf: 'NZFILM_Carbon_Sense_Catalogo.pdf',
    skus: { g5: 'NZF04', g20: 'NZF05', g35: 'NZF06' },
  },
] as const;

const COMPARA = [
  ['Tecnologia', 'Nano cerâmica', 'Carbono'],
  ['Para quem pede', 'Conforto térmico', 'Estética e privacidade'],
  ['Infravermelho barrado', '90,8% (G35) e 95,2% (G5)', 'Até 60%'],
  ['UV barrado', '100% na medição', '99%+'],
  ['Garantia', '12 anos', '10 anos'],
  ['Tonalidades', 'G5, G20 e G35', 'G5, G20 e G35'],
  ['Rolo', '1,52 × 30 m', '1,52 × 30 m'],
  ['Venda', 'Rolo fechado ou por metro', 'Rolo fechado ou por metro'],
];

function Simulador() {
  const [ton, setTon] = useState<(typeof TONS)[number]['id']>('g20');
  const [corte, setCorte] = useState(50);
  const atual = TONS.find((t) => t.id === ton)!;
  return (
    <section className={styles.secao} id="tonalidades">
      <div className="container">
        <h2 className={styles.titulo}>Veja de dentro do carro</h2>
        <p className={styles.sub}>Escolha a tonalidade e arraste para comparar com o vidro sem película.</p>
        <div className={styles.tons} role="group" aria-label="Tonalidade">
          {TONS.map((t) => (
            <button key={t.id} type="button" aria-pressed={t.id === ton} className={styles.tom} onClick={() => setTon(t.id)}>
              {t.nome}
            </button>
          ))}
        </div>
        <div className={styles.vista} style={{ '--corte': `${corte}%` } as CSSProperties}>
          <img src={`${IMG}/vista-${ton}.webp`} alt={`Vista de dentro do carro com a tonalidade ${atual.nome}`} width={1600} height={905} />
          <img src={`${IMG}/vista.webp`} alt="" className={styles.vistaSem} width={1800} height={1018} />
          <span className={styles.linhaCorte} aria-hidden="true" />
          <span className={`${styles.etiqueta} ${styles.etiquetaEsq}`}>Sem película</span>
          <span className={`${styles.etiqueta} ${styles.etiquetaDir}`}>{atual.nome}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={corte}
            onChange={(e) => setCorte(Number(e.target.value))}
            className={styles.faixa}
            aria-label={`Comparar sem película e com ${atual.nome}`}
          />
        </div>
        <p className={styles.legenda}>
          <strong>{atual.nome}.</strong> {atual.uso} <span>Simulação ilustrativa.</span>
        </p>
      </div>
    </section>
  );
}

export default function Film() {
  const { hash } = useLocation();
  // /film#prism e /film#carbon vêm do menu do celular: o ScrollToTop sobe a
  // página, então quem desce até a linha é daqui, no quadro seguinte.
  useEffect(() => {
    if (!hash) return;
    const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(id);
  }, [hash]);
  const catalogo = useShopCatalog();
  const slugPorSku = useMemo(
    () => new Map(catalogo.filter((i) => i.lineKey === 'nzfilm').map((i) => [i.code?.toUpperCase(), i.slug])),
    [catalogo],
  );

  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'NZFILM: película para vidros automotivos',
    description: 'Linhas Prism Ceramic (nano cerâmica) e Carbon Sense (carbono), nas tonalidades G5, G20 e G35.',
    url: `${SITE_URL}/film`,
  });

  return (
    <div className={styles.pagina}>
      <SEO
        title="NZFILM — Película Automotiva Nano Cerâmica e Carbono"
        description="NZFILM é a película para vidros da NZ: Prism Ceramic, nano cerâmica, e Carbon Sense, carbono. Tonalidades G5, G20 e G35, em rolo ou por metro."
        keywords="película automotiva, insulfilm, nano cerâmica, película de carbono, nzfilm, g5, g20, g35"
        canonicalUrl="/film"
        imageUrl={`${SITE_URL}${IMG}/og-nzfilm.jpg`}
        schema={schema}
      />

      <header className={styles.hero}>
        <img src={`${IMG}/hero.webp`} alt="" className={styles.heroFoto} fetchPriority="high" width={2200} height={1244} />
        <div className={`container ${styles.heroTexto}`}>
          <img src={`${LOGOS}/logo-nzfilm-branco.svg`} alt="NZFILM" className={styles.heroLogo} width={1513} height={307} />
          <h1>O vidro também faz parte do acabamento.</h1>
          <p>Película automotiva em nano cerâmica e carbono, com o padrão de quem faz o NZPPF.</p>
          <div className={styles.acoes}>
            <a href="#tons-loja" className={styles.botao}>Ver as tonalidades</a>
            <LinkVendas mensagem="Olá! Quero saber mais sobre a linha NZFILM." className={styles.botaoVazado}>
              Falar com vendas
            </LinkVendas>
          </div>
        </div>
      </header>

      {LINHAS.map((l) => (
        <section key={l.id} id={l.id} className={`${styles.linha} ${styles[l.id]}`}>
          <img src={`${IMG}/${l.id}.webp`} alt={`Carro com vidros escurecidos, linha ${l.nome}`} className={styles.linhaFoto} loading="lazy" width={1400} height={930} />
          <div className={styles.linhaTexto}>
            <h2>
              <img src={`${LOGOS}/linha-${l.id}.svg`} alt={l.nome} className={styles.letreiro} />
            </h2>
            <p className={styles.chamada}>{l.chamada}</p>
            <p>{l.texto}</p>
            <ul>
              {l.pontos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a href={`${DOCS}/${l.pdf}`} download className={styles.baixar}>
              Baixar o catálogo {l.nome} (PDF)
            </a>
          </div>
        </section>
      ))}

      <Simulador />

      <section className={styles.secao}>
        <div className="container">
          <h2 className={styles.titulo}>Qual indicar para o seu cliente</h2>
          <table className={styles.tabela}>
            <thead>
              <tr>
                <td />
                <th scope="col"><img src={`${LOGOS}/linha-prism.svg`} alt="Prism Ceramic" /></th>
                <th scope="col"><img src={`${LOGOS}/linha-carbon.svg`} alt="Carbon Sense" /></th>
              </tr>
            </thead>
            <tbody>
              {COMPARA.map(([r, a, b]) => (
                <tr key={r}>
                  <th scope="row">{r}</th>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.fonte}>
            Prism: medição da NZ em dezembro de 2026, na película solta, com medidor LS160 (infravermelho em torno de 940 nm,
            margem de ±2%). A G20 ainda não foi medida. Carbon: dados de registro da linha. Infravermelho barrado não é o mesmo que calor total barrado.
          </p>
          <p className={styles.docs}>
            <a href={`${DOCS}/NZFILM_Catalogo_Completo.pdf`} download className={styles.baixar}>Baixar o catálogo completo (PDF)</a>
            <Link to="/registro-garantia" className={styles.baixar}>Registrar a garantia</Link>
          </p>
          <p className={styles.lei}>
            <strong>Onde aplicar.</strong> No para-brisa e nos vidros laterais dianteiros, o Contran exige pelo menos 70% de
            passagem de luz (Resolução 960/2022). As tonalidades G5, G20 e G35 não atendem a esse limite. Nos demais vidros,
            confira a regra vigente antes de aplicar.
          </p>
        </div>
      </section>

      <section className={styles.secao} id="tons-loja">
        <div className="container">
          <h2 className={styles.titulo}>Escolha a sua tonalidade</h2>
          {LINHAS.map((l) => (
            <div key={l.id} className={`${styles.grade} ${styles[l.id]}`}>
              {TONS.map((t) => {
                const slug = slugPorSku.get(l.skus[t.id]);
                const conteudo = (
                  <>
                    <img src={`${IMG}/${l.id}-${t.id}.webp`} alt={`NZFILM ${l.nome} ${t.nome}`} loading="lazy" width={1600} height={1600} />
                    <span className={styles.cartaoNome}>{l.nome} {t.nome}</span>
                    <span className={styles.cartaoAcao}>{slug ? 'Ver na NZSTORE' : 'Consultar com vendas'}</span>
                  </>
                );
                return slug ? (
                  <Link key={t.id} to={`/loja/${slug}`} className={styles.cartao}>{conteudo}</Link>
                ) : (
                  <LinkVendas key={t.id} className={styles.cartao} mensagem={`Olá! Quero o NZFILM ${l.nome} ${t.nome}.`}>
                    {conteudo}
                  </LinkVendas>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

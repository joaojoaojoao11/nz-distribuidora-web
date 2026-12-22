// /loja/:slug — template ÚNICO de produto, para as 11 fontes do catálogo.
//
// Regra estrutural: cada bloco é uma função render* que devolve `null` quando o
// dado não existe. Nunca "Não informado", nunca skeleton permanente. É isso que
// permite o mesmo componente servir um padrão Etherna (foto, specs, sem cor),
// uma cor Oracal (hex, sem foto) e uma linha Avery (sem cor e sem foto) sem
// nenhum buraco no layout.

import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import { SITE_URL } from '../../lib/siteConfig';
import { VERTICAL_LABEL } from '../../lib/shop/catalog';
import { atualizarItemDoBanco, getShopItem, useCatalogoEstado, useEstadoPrevia, useShopCatalog, variantesDe } from '../../lib/shop/store';
import { useAuth } from '../../contexts/AuthContext';
import SeletorTamanho from './SeletorTamanho';
import { buildShopItemSchema } from '../../lib/shop/schema';
import { relatedItems } from '../../lib/shop/related';
import { usePrecosMapa } from '../../lib/shop/precos';
import { alternarFavorito, registrarVisto, useEhFavorito } from '../../lib/shop/listasPessoais';
import { COLOR_LABEL, SUBFAMILY_LABEL } from '../../lib/shop/color/lexicon';
import { FINISH_LABEL } from '../../lib/shop/finish/tree';
import type { MidiaPublica, ShopItem } from '../../lib/shop/types';
import Disponibilidade from './Disponibilidade';
import InformarProblema from './InformarProblema';
import Preco from './Preco';
import { usePromoMoto } from '../../lib/shop/promoMoto';
import PrazoEntrega from './PrazoEntrega';
import Avaliacoes from './Avaliacoes';
import FichaTecnica, { DescricaoDoProduto } from './FichaTecnica';
import { ShopCard } from './ShopCard';
import { useLimiteNome } from './useLimiteNome';
import { LinkVendas } from '../../components/ContatoVendas/ContatoVendas';
import BotaoMostruario from './mostruario/BotaoMostruario';
import { DECOR, linkWhatsApp } from '../../lib/contatos';
import BotaoTutorial from '../../components/Tutorial/BotaoTutorial';
import styles from './LojaProduct.module.css';

const VERTICAL_PATH: Record<string, string> = {
  PPF: '/ppf',
  WRAP: '/wrap',
  SIGN: '/sign',
  DECOR: '/decor',
  FILM: '/film',
};

function mensagemOrcamento(item: ShopItem): string {
  const codigo = item.code ? ` (${item.code})` : '';
  return `Olá, tenho interesse em ${item.name}${codigo} — ${item.brand}. Pode me passar disponibilidade e orçamento?`;
}

export default function LojaProduct() {
  const { slug = '' } = useParams();
  const location = useLocation();
  // Assina o store: quando o catálogo do banco chegar, o item (ou o 404) é
  // recalculado. Sem isso um slug que só existe no ERP redirecionaria antes
  // de o JSON responder.
  useShopCatalog();
  const estado = useCatalogoEstado();
  const estadoPrevia = useEstadoPrevia();
  const { isAdmin, loading: authCarregando } = useAuth();
  const item = getShopItem(slug);

  // A LISTA pode estar alguns minutos atrasada (o JSON do catálogo é cacheado
  // na borda). A PÁGINA DO PRODUTO, não: ela relê a própria linha direto do
  // banco a cada abertura. É uma consulta de uma linha, fora da CDN — é o que
  // garante que uma foto apagada no painel some daqui na próxima carga, em vez
  // de depender do cache vencer. Ver `atualizarItemDoBanco`.
  useEffect(() => {
    void atualizarItemDoBanco(slug);
  }, [slug]);

  // Slug inexistente: o edge devolve 404 real para crawlers; aqui só levamos o
  // visitante de volta à loja em vez de mostrar uma página quebrada. Enquanto
  // o banco não respondeu, não decide — o estático pode não ter o slug.
  if (!item) {
    if (estado === 'estatico' || estado === 'carregando') return null;
    // Admin abrindo um produto AGENDADO (prévia): ele só chega pela RPC da
    // prévia, depois do login. Espera antes de desistir do slug.
    if (authCarregando || (isAdmin && estadoPrevia !== 'pronta')) return null;
    return <Navigate to="/loja" replace />;
  }

  // Tamanho de uma peça (P/G/GG): a página é a da vitrine, com o tamanho já
  // escolhido. Um endereço por produto — o canonical já aponta para lá.
  if (item.paiSlug) {
    const busca = new URLSearchParams(location.search);
    if (item.variante) busca.set('tam', item.variante);
    return <Navigate to={`/loja/${item.paiSlug}?${busca.toString()}`} replace />;
  }

  const from = (location.state as { from?: string } | null)?.from;
  // `?s=<token>`: veio de uma seleção. Fica na URL (e não no state do Link)
  // para o preço sobreviver a um F5 e para o link do produto ser compartilhável
  // dentro da conversa com o cliente.
  const busca = new URLSearchParams(location.search);
  const selecao = busca.get('s') || undefined;
  // `?promo=moto`: veio da Promoção Moto. A galeria abre nas fotos de moto.
  const promoMoto = busca.get('promo') === 'moto';
  return (
    <ProductView
      item={item}
      backTo={from ?? (promoMoto ? '/loja?promo=moto' : '/loja')}
      viaHistorico={Boolean(from)}
      selecao={selecao}
      promoMoto={promoMoto}
    />
  );
}

function ProductView({
  item,
  backTo,
  viaHistorico,
  selecao,
  promoMoto = false,
}: {
  item: ShopItem;
  backTo: string;
  /** Veio de um card da lista: voltar pelo histórico restaura posição e filtros. */
  viaHistorico: boolean;
  /** Token da seleção que trouxe o visitante até aqui, se houver. */
  selecao?: string;
  /** Veio da Promoção Moto (`?promo=moto`). */
  promoMoto?: boolean;
}) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  // Tamanhos (camisetas): a vitrine e os filhos dela. Assina o catálogo para
  // recalcular quando os tamanhos chegarem (leitura direta do banco).
  const catalogo = useShopCatalog();
  const variantes = useMemo(
    () => variantesDe(item.slug),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.slug, catalogo]
  );
  const temTamanhos = variantes.length > 1;
  const tam = (params.get('tam') ?? '').toUpperCase();
  const escolhida = temTamanhos ? (variantes.find((v) => (v.variante ?? '').toUpperCase() === tam) ?? null) : null;
  // O SKU que preço, disponibilidade e carrinho usam. Sem tamanho escolhido,
  // o preço mostrado é o da vitrine (todos os tamanhos custam o mesmo) e o
  // botão de compra espera a escolha.
  const ativo = escolhida ?? item;
  const escolherTamanho = (v: ShopItem) => {
    const prox = new URLSearchParams(params);
    if (v.variante) prox.set('tam', v.variante);
    setParams(prox, { replace: true });
  };

  // Mesmo corte de nome da listagem: os relacionados usam os mesmos cards e
  // têm de cortar no mesmo ponto.
  const relacionadosRef = useRef<HTMLDivElement>(null);
  const limiteNome = useLimiteNome(relacionadosRef);
  const [activeImage, setActiveImage] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [copied, setCopied] = useState(false);
  const [problemaAberto, setProblemaAberto] = useState(false);

  // Só lê o cache (quem registra o slug é o <Preco/> logo abaixo). Serve para
  // uma coisa: quando a pessoa PODE comprar, o WhatsApp deixa de ser o botão
  // vermelho da tela — o botão vermelho passa a ser "Adicionar ao carrinho".
  const { estado: estadoPreco, itens: mapaPrecos } = usePrecosMapa(selecao);
  const precoItem = mapaPrecos.get(ativo.slug);
  const podeComprar =
    item.kind !== 'linha' &&
    estadoPreco === 'ok' &&
    Boolean(precoItem?.disponivel) &&
    (precoItem?.rolo != null || precoItem?.metro != null) &&
    // Dentro de uma seleção o preço é negociado e o botão de compra vira
    // WhatsApp (ver Preco.tsx). O CTA vermelho da página tem que continuar
    // sendo o WhatsApp, senão sobram dois botões dizendo a mesma coisa.
    !precoItem?.viaSelecao;

  const favorito = useEhFavorito(item.slug);
  const paraLembrar = { slug: item.slug, nome: item.name, codigo: item.code, imagem: item.image, hex: item.hex };

  // Rastro de "vistos recentemente" (/painel/vistos). Fica no navegador: os
  // eventos de analytics guardam a sessão, não o usuário, e não respondem
  // "o que EU vi".
  useEffect(() => {
    registrarVisto({ slug: item.slug, nome: item.name, codigo: item.code, imagem: item.image, hex: item.hex });
  }, [item.slug, item.name, item.code, item.image, item.hex]);

  const related = useMemo(() => relatedItems(item), [item]);
  const gallery = item.gallery.length ? item.gallery : item.image ? [item.image] : [];
  // `media` só vem do catálogo do banco; as fontes estáticas continuam com as
  // URLs soltas de `gallery`. Um caminho só para renderizar os dois.
  const todasMidias: MidiaPublica[] = useMemo(
    () =>
      item.media && item.media.length > 0
        ? item.media
        : gallery.map((url) => ({ tipo: 'imagem' as const, url, poster: null, alt: null, largura: null, altura: null, duracao: null })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.media, item.gallery, item.image]
  );

  // Promoção Moto: só as fotos de moto, com um botão para ver o resto. Se a cor
  // saiu da promoção (pedaço vendido) a página volta ao normal sozinha.
  const promo = usePromoMoto(promoMoto);
  const promoItem = promoMoto ? promo?.get(item.slug) : undefined;
  const [todasFotos, setTodasFotos] = useState(false);
  const midias = useMemo(() => {
    if (!promoItem || todasFotos) return todasMidias;
    const motos = todasMidias.filter((m) => m.url.includes('/assets/images/shop/motos/'));
    return motos.length ? motos : todasMidias;
  }, [promoItem, todasFotos, todasMidias]);
  useEffect(() => setActiveImage(0), [todasFotos]);

  // Trocar de produto volta para a primeira mídia.
  useEffect(() => {
    setActiveImage(0);
    setLightbox(false);
  }, [item.slug]);

  // Esc fecha a lupa; setas andam pela galeria.
  useEffect(() => {
    if (!lightbox) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') setActiveImage((i) => Math.min(i + 1, midias.length - 1));
      if (e.key === 'ArrowLeft') setActiveImage((i) => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [lightbox, midias.length]);

  const copyHex = async () => {
    if (!item.hex) return;
    try {
      await navigator.clipboard.writeText(item.hex.toUpperCase());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard bloqueado (contexto inseguro, permissão negada): silencioso —
      // o hex está visível na tela de qualquer forma.
    }
  };

  function renderMedia() {
    if (midias.length > 0) {
      const atual = midias[Math.min(activeImage, midias.length - 1)];
      return (
        <div className={styles.mediaBlock}>
          <div className={styles.mainImageWrap}>
            {atual.tipo === 'imagem' ? (
              <button
                type="button"
                className={styles.ampliar}
                onClick={() => setLightbox(true)}
                aria-label="Ampliar imagem"
              >
                <img
                  src={atual.url}
                  alt={atual.alt ?? item.name}
                  className={styles.mainImage}
                  fetchPriority="high"
                  {...(atual.largura && atual.altura ? { width: atual.largura, height: atual.altura } : {})}
                />
              </button>
            ) : atual.tipo === 'video' ? (
              /* Curto, mudo e em laço: é vitrine, não cinema. O usuário liga o
                 som se quiser. */
              <video
                key={atual.url}
                src={atual.url}
                poster={atual.poster ?? undefined}
                className={styles.mainImage}
                controls
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : (
              <iframe
                key={atual.url}
                src={atual.url}
                title={atual.alt ?? item.name}
                className={styles.mainImage}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
          {midias.length > 1 && (
            <div className={styles.thumbs}>
              {midias.map((m, i) => (
                <button
                  key={m.url}
                  type="button"
                  className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`}
                  onClick={() => setActiveImage(i)}
                  aria-label={`${m.tipo === 'imagem' ? 'Imagem' : 'Vídeo'} ${i + 1} de ${midias.length}`}
                >
                  <img src={m.tipo === 'imagem' ? m.url : m.poster ?? m.url} alt="" loading="lazy" />
                  {m.tipo !== 'imagem' && <span className={styles.thumbVideo}>▶</span>}
                </button>
              ))}
            </div>
          )}
          {promoItem && (
            <button type="button" className={styles.fotosToggle} onClick={() => setTodasFotos((v) => !v)}>
              {todasFotos ? 'Ver só as fotos de moto' : 'Ver todas as fotos do produto'}
            </button>
          )}
        </div>
      );
    }

    if (item.hex) {
      return (
        <div className={styles.mediaBlock}>
          <div className={styles.colorPanel} style={{ background: item.hex }}>
            <div className={styles.colorPanelInfo}>
              <span className={styles.colorPanelHex}>{item.hex.toUpperCase()}</span>
              <button type="button" className={styles.copyHex} onClick={copyHex}>
                {copied ? 'COPIADO' : 'COPIAR HEX'}
              </button>
            </div>
          </div>
          <p className={styles.colorNote}>
            Referência aproximada de cor. A amostra física é a única referência fiel — enviamos
            junto com o orçamento.
          </p>
        </div>
      );
    }

    // Sem foto e sem hex: linhas Avery e NZPPF. Bloco tipográfico em vez de um
    // quadrado cinza vazio.
    return (
      <div className={styles.mediaBlock}>
        <div className={styles.brandPanel}>
          <span className={styles.brandPanelBrand}>{item.brand}</span>
          <span className={styles.brandPanelLine}>{item.line}</span>
        </div>
      </div>
    );
  }

  function renderChips() {
    const chips: { key: string; label: string }[] = [];
    for (const sub of item.colorSubfamilies) {
      chips.push({ key: `s-${sub}`, label: SUBFAMILY_LABEL[sub] });
    }
    for (const fam of item.colorFamilies) {
      const label = COLOR_LABEL[fam];
      if (!chips.some((c) => c.label === label)) chips.push({ key: `c-${fam}`, label });
    }
    for (const f of item.finishes) chips.push({ key: `f-${f}`, label: FINISH_LABEL[f] });
    if (!chips.length) return null;

    return (
      <div className={styles.chips}>
        {chips.map((c) => (
          <span key={c.key} className={styles.chip}>
            {c.label}
          </span>
        ))}
        {item.colorConfidence === 'inferida' && (
          <span
            className={styles.chipEstimated}
            title="Família de cor estimada a partir da imagem oficial — o fabricante não publica valor de cor para esta linha."
          >
            cor estimada
          </span>
        )}
      </div>
    );
  }

  // A ficha saiu daqui para <FichaTecnica/>: deixou de ser uma lista só e
  // passou a ser quatro camadas (variante, rolo, sub-família e linha), com a
  // precedência resolvida em src/lib/shop/linhas.ts. A ficha sintética das
  // cores sem `specs` foi junto — continua existindo, agora como camada A.

  const descricao =
    item.description?.slice(0, 155) ||
    `${item.name}${item.code ? ` (${item.code})` : ''} — ${item.line ?? item.brand}. Distribuição e consultoria técnica NZ Group. Valores sob consulta.`;

  return (
    <div className={styles.page}>
      <SEO
        title={`${item.name}${item.code ? ` · ${item.code}` : ''} — ${item.line ?? item.brand}`}
        description={descricao}
        canonicalUrl={`/loja/${item.slug}`}
        type="product"
        schema={buildShopItemSchema(item)}
        imageUrl={item.image ? `${SITE_URL}${item.image}` : undefined}
        // A página com `?s=` mostra preço de uma seleção, com prazo e às vezes
        // com acréscimo. O canônico continua sendo /loja/<slug>, mas esta
        // variante não pode ser indexada.
        noindex={Boolean(selecao)}
      />

      <div className={`container ${styles.head}`}>
        <nav className={styles.breadcrumb} aria-label="Trilha de navegação">
          <Link to="/loja">LOJA</Link>
          <span className={styles.sep}>·</span>
          {/* Camiseta: a "casa" dela é a página da coleção, não a vertical PPF. */}
          {item.kind === 'vestuario' ? (
            <Link to="/colecao">COLEÇÃO NZPPF 2026</Link>
          ) : (
            <Link to={VERTICAL_PATH[item.vertical]}>{VERTICAL_LABEL[item.vertical]}</Link>
          )}
          <span className={styles.sep}>·</span>
          <span className={styles.current}>{item.name}</span>
        </nav>
      </div>

      <div className={`container ${styles.layout}`}>
        {renderMedia()}

        <div className={styles.info}>
          {/* Prévia do admin: o produto ainda não está no ar para ninguém mais. */}
          {item.agendadoPara && (
            <p className={styles.agendado} role="status">
              Agendado · entra no ar em{' '}
              {new Date(item.agendadoPara).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                day: '2-digit',
                month: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              })}
              . Só o admin vê esta página.
            </p>
          )}
          <span className={styles.lineLabel}>{item.line ?? item.brand}</span>
          <h1 className={styles.title}>{item.name}</h1>
          <div className={styles.codeLinha}>
            {/* Peça com tamanhos: o código é o do tamanho escolhido (SKU próprio). */}
            {(temTamanhos ? escolhida?.code : item.code) && (
              <span className={styles.code}>{temTamanhos ? escolhida?.code : item.code}</span>
            )}
            <button
              type="button"
              className={favorito ? styles.favoritoAtivo : styles.favorito}
              aria-pressed={favorito}
              onClick={() => alternarFavorito(paraLembrar)}
            >
              <span aria-hidden="true">{favorito ? '♥' : '♡'}</span>
              {favorito ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}
            </button>
          </div>

          {renderChips()}

          <DescricaoDoProduto item={item} className={styles.description} />

          {temTamanhos && (
            <SeletorTamanho variantes={variantes} escolhido={escolhida?.slug ?? null} onEscolher={escolherTamanho} />
          )}

          {item.kind !== 'linha' && (
            <div style={{ margin: '0.2rem 0 0.8rem' }}>
              <BotaoTutorial id="loja.produto" rotulo="Como comprar" />
            </div>
          )}
          {item.kind !== 'linha' && (
            <Preco
              slug={ativo.slug}
              variante="pagina"
              produto={{
                // No carrinho a linha precisa dizer o tamanho; a foto é a da vitrine.
                nome: escolhida?.variante ? `${item.name} · TAM. ${escolhida.variante}` : item.name,
                codigo: ativo.code,
                imagem: item.image,
                hex: item.hex,
              }}
              selecao={selecao}
              publico={promoItem ? { metro: promoItem.metro, metroCheio: promoItem.metroCheio } : undefined}
              precoPublico={item.precoPublico}
              bloqueioCompra={temTamanhos && !escolhida ? 'Escolha o tamanho' : undefined}
            />
          )}

          <div className={styles.ctaBlock}>
            {item.vertical === 'DECOR' ? (
              // NZDECOR: direto para a Daniele
              <a
                href={linkWhatsApp(DECOR, mensagemOrcamento(item))}
                target="_blank"
                rel="noopener noreferrer"
                className={podeComprar ? styles.ctaSecondary : styles.ctaPrimary}
              >
                {podeComprar ? 'Falar com um vendedor' : 'PEDIR ORÇAMENTO'}
              </a>
            ) : (
              <LinkVendas
                mensagem={mensagemOrcamento(item)}
                className={podeComprar ? styles.ctaSecondary : styles.ctaPrimary}
              >
                {podeComprar ? 'Falar com um vendedor' : 'PEDIR ORÇAMENTO'}
              </LinkVendas>
            )}
            <p className={styles.ctaNote}>
              {podeComprar
                ? 'Dúvida de aplicação, quantidade ou prazo? Chame no WhatsApp.'
                : 'Atendemos instaladores e revendas em todo o Brasil.'}
            </p>
          </div>

          {/* Mostruário em PDF com todas as fotos do anúncio, para apresentar a
              cor ao cliente (com ou sem o contato da NZ). Usa a galeria
              inteira, mesmo na Promoção Moto. */}
          {/* O mostruário é de cor de filme (PDF para apresentar a cor ao cliente):
              não se aplica a camiseta. */}
          {item.kind !== 'linha' && item.kind !== 'vestuario' && <BotaoMostruario item={item} midias={todasMidias} />}

          <Disponibilidade slug={ativo.slug} nome={item.name} decor={item.vertical === 'DECOR'} peca={item.kind === 'vestuario'} />

          <PrazoEntrega slug={item.sourceId} lineKey={item.lineKey} decor={item.vertical === 'DECOR'} />

          {/* Discreto e no fim: quem chega aqui já leu a página e viu o que
              está errado. Não pede login — quem mais enxerga foto trocada é o
              instalador no pátio, e exigir cadastro faria ninguém avisar. */}
          <button type="button" className={styles.informarProblema} onClick={() => setProblemaAberto(true)}>
            Informar um problema nesta página
          </button>

          {item.badges.length > 0 && (
            <ul className={styles.badges}>
              {item.badges.map((b) => (
                <li key={b} className={styles.badge}>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className={`container ${styles.body}`}>
        <FichaTecnica item={item} />

        {/* Depois da ficha e antes dos relacionados: quem chegou até aqui já
            decidiu que o produto interessa e agora quer saber de quem usou. */}
        <Avaliacoes slug={item.slug} />

        {related.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Relacionados</h2>
            <div className={styles.relatedGrid} ref={relacionadosRef}>
              {related.map((r) => (
                <ShopCard key={r.slug} item={r} limiteNome={limiteNome} selecao={selecao} />
              ))}
            </div>
          </section>
        )}

        <div className={styles.backWrap}>
          {/* Com origem conhecida, volta pelo histórico (POP): a Loja lê a
              posição salva e devolve o usuário ao mesmo card. Sem origem (link
              direto, busca), o href continua sendo o fallback. */}
          <Link
            to={backTo}
            className={styles.back}
            onClick={
              viaHistorico
                ? (e) => {
                    e.preventDefault();
                    navigate(-1);
                  }
                : undefined
            }
          >
            ← VOLTAR PARA A LOJA
          </Link>
        </div>
      </div>

      {/* Lupa: a foto do rolo tem detalhe de textura que o card não mostra. */}
      {lightbox && midias[activeImage]?.tipo === 'imagem' && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" onClick={() => setLightbox(false)}>
          <button type="button" className={styles.lightboxFechar} onClick={() => setLightbox(false)} aria-label="Fechar">
            ×
          </button>
          <img
            src={midias[activeImage].url}
            alt={midias[activeImage].alt ?? item.name}
            className={styles.lightboxImg}
            onClick={(e) => e.stopPropagation()}
          />
          {midias.length > 1 && (
            <div className={styles.lightboxNav} onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => setActiveImage((i) => Math.max(i - 1, 0))} disabled={activeImage === 0} aria-label="Anterior">
                ‹
              </button>
              <span>
                {activeImage + 1} / {midias.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveImage((i) => Math.min(i + 1, midias.length - 1))}
                disabled={activeImage >= midias.length - 1}
                aria-label="Próxima"
              >
                ›
              </button>
            </div>
          )}
        </div>
      )}

      {problemaAberto && (
        <InformarProblema slug={item.slug} nome={item.name} onFechar={() => setProblemaAberto(false)} />
      )}
    </div>
  );
}

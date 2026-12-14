// Bloco de disponibilidade da página de produto.
//
// O que aparece depende do PAPEL, e o papel é decidido no servidor
// (_lib/handlers/estoque.ts), nunca aqui. Este componente só desenha o que recebe —
// se ele tentasse decidir, bastaria abrir o DevTools para ver o dado do nível
// de cima.
//
// Some inteiro quando: o item não está mapeado para um SKU do ERP, o espelho
// ainda não tem esse SKU, ou a API está fora do ar (503 do devApiStub em
// `npm run dev`). Melhor não dizer nada do que dizer errado sobre estoque.

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { BolinhasDeEstoque, agruparPecas, dataCurta, listaVelha } from './EstoqueDots';
import type { EstoqueParceiro } from '../../lib/shop/precos';
import { LinkVendas } from '../../components/ContatoVendas/ContatoVendas';
import { DECOR, linkWhatsApp } from '../../lib/contatos';
import styles from './Disponibilidade.module.css';

type Nivel = 'pronta-entrega' | 'ultimas-unidades' | 'sob-encomenda';

interface Lpn {
  lpn: string;
  quant_ml: number;
  status_rolo: string;
  lote: string | null;
  coluna: string | null;
  prateleira: string | null;
  caixa: string | null;
  empresa_id: string | null;
}

interface Resposta {
  mapeado: boolean;
  semDados?: boolean;
  papel: 'anonimo' | 'client' | 'lojista' | 'reseller' | 'admin';
  disponibilidade?: Nivel;
  atualizadoEm?: string;
  saldo?: {
    metrosLineares: number;
    rolosFechados: number;
    rolosAbertos: number;
    larguraM: number | null;
    metragemPadrao: number | null;
    /** 'UN' = peça: `metrosLineares` é o número de peças. */
    unidade?: string;
  };
  lpns?: Lpn[] | { erro: string };
  estoqueMinimo?: number | null;
  /** Só admin: o mesmo rótulo da tabela de preço do ERP. */
  rotuloErp?: 'ESTOQUE' | 'DROP';
  erpSku?: string;
  /** Só admin: pedaços no estoque do parceiro (a bolinha vermelha). */
  parceiros?: EstoqueParceiro[];
  /**
   * Todos: pátio zerado, mas o parceiro tem ponta — "Disponível no
   * fracionado" no lugar de "Sob encomenda" (João, 14/12/2026).
   */
  fracionado?: boolean;
}

const ROTULO: Record<Nivel, string> = {
  'pronta-entrega': 'Pronta entrega · SP',
  'ultimas-unidades': 'Últimas unidades',
  'sob-encomenda': 'Sob encomenda',
};

/**
 * `peca`: camiseta da coleção (vendida por unidade). Sem estoque ela está em
 * PRÉ-VENDA — a compra é liberada e a peça é produzida (decisão do João,
 * 17/10/2026) —, e o saldo, quando aparece, é em unidades, não em metros/rolos.
 */
export default function Disponibilidade({
  slug,
  nome,
  decor = false,
  peca = false,
}: {
  slug: string;
  nome?: string;
  decor?: boolean;
  peca?: boolean;
}) {
  const [dados, setDados] = useState<Resposta | null>(null);
  // Seleção do admin nos botões "comprar de uma vez": N rolos fechados e/ou
  // pontas específicas. Vira o texto do pedido no WhatsApp até o carrinho
  // (Fase 7) existir.
  const [fechados, setFechados] = useState(0);
  const [pontas, setPontas] = useState<string[]>([]);

  useEffect(() => {
    let cancelado = false;

    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        const token = data.session?.access_token;

        const res = await fetch('/api/nz/estoque', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ slug }),
        });
        if (!res.ok) return;
        const json = (await res.json()) as Resposta;
        if (!cancelado) setDados(json);
      } catch {
        // API indisponível: o bloco não renderiza. Silencioso de propósito.
      }
    })();

    return () => {
      cancelado = true;
    };
  }, [slug]);

  const lpnsOk = Array.isArray(dados?.lpns) ? dados.lpns : [];
  const rolosFechados = lpnsOk.filter((l) => l.status_rolo === 'ROLO FECHADO');
  const rolosAbertos = lpnsOk.filter((l) => l.status_rolo === 'ROLO ABERTO');

  if (!dados?.mapeado || dados.semDados || !dados.disponibilidade) return null;

  const nivel = dados.disponibilidade;
  const metrosFechado = rolosFechados[0]?.quant_ml ?? dados.saldo?.metragemPadrao ?? 0;
  const pedidoTexto = (() => {
    const partes: string[] = [];
    if (fechados > 0) partes.push(`${fechados} rolo(s) fechado(s) de ${metrosFechado} m`);
    for (const lpn of pontas) {
      const l = rolosAbertos.find((r) => r.lpn === lpn);
      if (l) partes.push(`ponta ${l.lpn} (${formatarMetros(l.quant_ml)})`);
    }
    if (!partes.length) return null;
    return `Pedido interno — ${nome ?? slug}${dados.erpSku ? ` (${dados.erpSku})` : ''}: ${partes.join(' + ')}.`;
  })();

  return (
    <section className={styles.block} aria-labelledby="disp-titulo">
      <h2 id="disp-titulo" className={styles.title}>
        Disponibilidade
        {/* As mesmas bolinhas do card, para o vendedor não precisar reaprender o
            código de cores ao abrir o produto. Aqui os números já vieram do
            endpoint de estoque, que só os manda para lojista e admin. */}
        {dados.papel === 'admin' && dados.saldo && (
          <BolinhasDeEstoque
            estoque={{
              rolosFechados: dados.saldo.rolosFechados,
              rolosAbertos: dados.saldo.rolosAbertos,
              parceiros: dados.parceiros,
            }}
          />
        )}
      </h2>

      {!peca && nivel === 'sob-encomenda' && dados.fracionado ? (
        <span className={`${styles.badge} ${styles.fracionado}`} title="Vendido por metro">
          Disponível no fracionado
        </span>
      ) : (
        <span className={`${styles.badge} ${styles[nivel]}`}>
          {peca && nivel === 'sob-encomenda' ? 'Pré-venda' : peca && nivel === 'pronta-entrega' ? 'Pronta entrega' : ROTULO[nivel]}
        </span>
      )}
      {dados.rotuloErp && (
        <span
          className={`${styles.badge} ${dados.rotuloErp === 'ESTOQUE' ? styles['pronta-entrega'] : styles['sob-encomenda']}`}
          title="Mesmo rótulo da tabela de preço do NZERP"
        >
          ERP · {dados.rotuloErp}
        </span>
      )}

      {/* Nível lojista: números reais. Só chega aqui se o servidor mandou. */}
      {dados.saldo && peca && (
        <dl className={styles.saldo}>
          <div className={styles.saldoRow}>
            <dt>Disponível</dt>
            <dd>{dados.saldo.metrosLineares.toLocaleString('pt-BR', { maximumFractionDigits: 0 })} un.</dd>
          </div>
        </dl>
      )}
      {dados.saldo && !peca && (
        <dl className={styles.saldo}>
          <div className={styles.saldoRow}>
            <dt>Disponível</dt>
            <dd>{formatarMetros(dados.saldo.metrosLineares)}</dd>
          </div>
          <div className={styles.saldoRow}>
            <dt>Rolos fechados</dt>
            <dd>{dados.saldo.rolosFechados}</dd>
          </div>
          <div className={styles.saldoRow}>
            <dt>Rolos abertos</dt>
            <dd>{dados.saldo.rolosAbertos}</dd>
          </div>
          {dados.saldo.larguraM && (
            <div className={styles.saldoRow}>
              <dt>Largura</dt>
              <dd>{dados.saldo.larguraM} m</dd>
            </div>
          )}
        </dl>
      )}

      {/* Nível admin: pedaços no parceiro. Não é nosso estoque — por isso fica
          fora da tabela de saldo, com a data da lista à vista. */}
      {dados.parceiros?.map((p) => (
        <div key={p.nome} className={styles.parceiro}>
          <p className={styles.parceiroTitulo}>
            <span className={styles.parceiroPonto} aria-hidden="true" />
            No parceiro · {p.nome}
          </p>
          <ul className={styles.parceiroPecas}>
            {agruparPecas(p.pecas).map((texto) => (
              <li key={texto}>{texto}</li>
            ))}
          </ul>
          <p className={styles.parceiroNota}>
            Lista de {dataCurta(p.listaDe)}
            {listaVelha(p.listaDe) ? ' — antiga, confirme com o parceiro antes de vender.' : '. Confirme com o parceiro antes de fechar.'}
          </p>
        </div>
      ))}

      {/* Nível admin: botões por quantidade. Sem reserva — é o que está no
          pátio AGORA; quem fecha o pedido é o vendedor no ERP. */}
      {!peca && dados.papel === 'admin' && (rolosFechados.length > 0 || rolosAbertos.length > 0) && (
        <div className={styles.compra}>
          <p className={styles.compraTitulo}>Comprar de uma vez <span>disponível agora · sem reserva</span></p>
          {rolosFechados.length > 0 && (
            <div className={styles.compraLinha}>
              {Array.from({ length: rolosFechados.length }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`${styles.compraBtn} ${fechados === n ? styles.compraBtnAtivo : ''}`}
                  onClick={() => setFechados(fechados === n ? 0 : n)}
                >
                  {n} rolo{n > 1 ? 's' : ''} fechado{n > 1 ? 's' : ''}
                  <small>{formatarMetros(n * metrosFechado)}</small>
                </button>
              ))}
            </div>
          )}
          {rolosAbertos.length > 0 && (
            <div className={styles.compraLinha}>
              {rolosAbertos.map((l) => (
                <button
                  key={l.lpn}
                  type="button"
                  className={`${styles.compraBtn} ${pontas.includes(l.lpn) ? styles.compraBtnAtivo : ''}`}
                  onClick={() => setPontas(pontas.includes(l.lpn) ? pontas.filter((p) => p !== l.lpn) : [...pontas, l.lpn])}
                >
                  ponta {l.lpn}
                  <small>{formatarMetros(l.quant_ml)}</small>
                </button>
              ))}
            </div>
          )}
          {pedidoTexto && (
            decor ? (
              // NZDECOR: direto para a Daniele
              <a className={styles.compraCta} href={linkWhatsApp(DECOR, pedidoTexto)} target="_blank" rel="noopener noreferrer">
                Enviar pedido interno · WhatsApp
              </a>
            ) : (
              <LinkVendas className={styles.compraCta} mensagem={pedidoTexto}>
                Enviar pedido interno · WhatsApp
              </LinkVendas>
            )
          )}
        </div>
      )}

      {/* Nível admin: detalhe por rolo físico, lido ao vivo no ERP. */}
      {Array.isArray(dados.lpns) && dados.lpns.length > 0 && (
        <details className={styles.lpns}>
          <summary className={styles.lpnsSummary}>
            {dados.lpns.length} rolo(s) no pátio — detalhe interno
          </summary>
          <div className={styles.lpnsScroll}>
            <table className={styles.lpnsTable}>
              <thead>
                <tr>
                  <th>LPN</th>
                  <th>Metros</th>
                  <th>Status</th>
                  <th>Endereço</th>
                </tr>
              </thead>
              <tbody>
                {dados.lpns.map((l) => (
                  <tr key={l.lpn}>
                    <td>{l.lpn}</td>
                    <td>{formatarMetros(l.quant_ml)}</td>
                    <td>{l.status_rolo}</td>
                    <td>{[l.coluna, l.prateleira, l.caixa].filter(Boolean).join(' · ') || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}

      {dados.atualizadoEm && (
        <p className={styles.nota}>
          Estoque sincronizado do NZERP em {new Date(dados.atualizadoEm).toLocaleString('pt-BR')}.
          {dados.papel === 'anonimo' || dados.papel === 'client'
            ? ' Quantidades exatas para revendas cadastradas.'
            : ''}
        </p>
      )}
    </section>
  );
}

function formatarMetros(valor: number): string {
  return `${valor.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} m`;
}

// Controle central de itens da LOJA já revisados e placeholders branded por
// linha para todo o resto.
//
// Este módulo existe para não deixar item vazio na LOJA. Antes, itens da SH
// Wrapping sem foto customizada renderizavam swatch do hex; itens de Oracal,
// Etherna, Avery etc — coisas sem cor sólida — caíam num bloco tipográfico.
// Agora tem uma única foto genérica branded por linha, e um Set explícito das
// cores que já receberam foto customizada.
//
// A regra é simples:
//   - slug ∈ REVIEWED_SLUGS  → usa a foto customizada do mapa da linha
//   - slug ∉ REVIEWED_SLUGS  → cai no GENERIC_IMAGE_BY_LINE[lineKey]
//
// Assim as fotos que a gente gastou tempo aprovando ficam blindadas: mudanças
// no fallback nunca sobrescrevem uma revisada.

import type { LinhaErp } from './erp/mapa';
import { SH_COLORS_ASSETS } from '../data/shWrappingAssets';

/**
 * Placeholder branded por linha. Uma imagem 1600x1200 com o nome da linha em
 * fundo escuro NZ. Preenche todo item que ainda não tem foto customizada.
 */
export const GENERIC_IMAGE_BY_LINE: Record<LinhaErp, string> = {
  etherna: '/assets/images/shop/generic/etherna.webp',
  'sh-decor': '/assets/images/shop/generic/sh-decor.webp',
  imprimax: '/assets/images/shop/generic/imprimax.webp',
  m7: '/assets/images/shop/generic/m7.webp',
  mcx: '/assets/images/shop/generic/mcx.webp',
  nzwrap: '/assets/images/shop/generic/nzwrap.webp',
  'oracal-651': '/assets/images/shop/generic/oracal-651.webp',
  'oracal-670': '/assets/images/shop/generic/oracal-670.webp',
  'sh-wrapping': '/assets/images/shop/generic/sh-wrapping.webp',
  avery: '/assets/images/shop/generic/avery.webp',
  md80: '/assets/images/shop/generic/md80.webp',
  ppf: '/assets/images/shop/generic/ppf.webp',
  'speed-wrapping': '/assets/images/shop/generic/speed-wrapping.webp',
  'nzwrap-import': '/assets/images/shop/generic/nzwrap-import.webp',
  nar: '/assets/images/shop/generic/nar.webp',
  next: '/assets/images/shop/generic/next.webp',
  'avery-adpro': '/assets/images/shop/generic/avery-adpro.webp',
  'nz-farol': '/assets/images/shop/generic/nz-farol.webp',
  nzfilm: '/assets/images/nzfilm/prism.webp',
  // Coleção NZPPF 2026: os 5 clãs lado a lado (só aparece em peça sem foto).
  vestuario: '/assets/images/colecao-2026/fila-5-clas.webp',
  diversos: '/assets/images/shop/generic/diversos.webp',
};

/** Fallback dos fallbacks. Se a lineKey não bater em nenhuma acima. */
export const GENERIC_IMAGE_DEFAULT = '/assets/images/shop/generic/default.webp';

/**
 * Slugs já revisados — receberam fotos customizadas aprovadas.
 * Chave = slug "cru" (sem prefixo `sh-`). O dbSnapshot usa direto; o erp
 * checa via helper que retira o prefixo.
 *
 * ADICIONAR AQUI toda vez que uma cor for aprovada e ganhar foto.
 */
export const REVIEWED_SLUGS: ReadonlySet<string> = new Set([
  // SH Wrapping — Colors (rolo + 3 carros)
  'paprika-orange',
  'glossy-black',
  'pearl-white',
  'sao-paulo-yellow',
  'soulmoving-red',
  'crystal-white',
  'bentley-pink',
  'crystal-mamba-green',
  'pearl-metal-black',
  'khaki-green',
  'combat-green',
  'crystal-glacial-blue',
  'mercury-silver',
  'liquid-metal-somato-blue',
  'pearl-metal-white',
  'pearl-metal-space-grey',
  // SH Wrapping — Colors (só rolo, sem galeria ainda)
  'amg-grey',
  'amg-mountain-grey',
  'blue-charm-green',
  'candy-purple-gloss-aluminium',
  'crystal-champagne-gold',
  'crystal-silver',
  'crystal-yellow',
  'fantastic-green-grey',
  'fantastic-purple',
  'glossy-nado-ash',
  'matt-dark-purple',
  'pearl-metal-sakura-pink',
  'pearl-metal-tiffany',
  'space-blue-gloss-aluminium',
  // Oracal 670RA — Colors (24 cores, só rolo)
  'white-g',
  'yellow-g',
  'brimstone-yellow-g',
  'dark-red-g',
  'red-g',
  'light-red-g',
  'pastel-orange-g',
  'violet-m',
  'orange-red-g',
  'light-blue-g',
  'mint-g',
  'ice-blue-g',
  'dark-green-m',
  'yellow-green-g',
  'turquoise-g',
  'black-g',
  'black-m',
  'light-grey-g',
  'dark-grey-g',
  'dark-grey-m',
  'telegrey-g',
  'telegrey-m',
  'sky-blue-m',
  'deep-sea-blue-g',
  // Oracal 651 — 62 cores (só rolo). Slug do DB é `oracal-651-<color>`;
  // isReviewedSlug tira o prefixo `oracal-651-` e checa contra estas chaves raw.
  'transparent',
  'signal-yellow',
  'golden-yellow',
  'yellow',
  'light-yellow',
  'cream',
  'brimstone-yellow',
  'purple-red',
  'dark-red',
  'red',
  'light-red',
  'orange',
  'pastel-orange',
  'light-orange',
  'violet',
  'pink',
  'lilac',
  'lavender',
  'soft-pink',
  'orange-red',
  'king-blue',
  'dark-blue',
  'gentian-blue',
  'azure-blue',
  'turquoise',
  'mint',
  'ice-blue',
  'traffic-blue',
  'dark-green',
  'green',
  'light-green',
  'lime-tree-green',
  'yellow-green',
  'cobalt-blue',
  'turquoise-blue',
  'blue',
  'grass-green',
  'black',
  'grey',
  'light-grey',
  'dark-grey',
  'middle-grey',
  'telegrey',
  'brown',
  'light-brown',
  'beige',
  'nut-brown',
  'sky-blue',
  'brilliant-blue',
  'silver-grey',
  'gold',
  'copper',
  'gentian',
  'burgundy',
  'coral',
  'purple',
  'steel-blue',
  'deep-sea-blue',
  'forest-green',
  'imitation-gold',
  // 'white' e 'light-blue' já estão implicitamente cobertos porque o DB slug do
  // Oracal 651 white é `oracal-651-white` e do light-blue é `oracal-651-light-blue`.
  // Adicionamos abaixo, sabendo que não colidem com nenhum slug SH/Oracal 670:
  'white',
  'light-blue',
  // NZWrap Import (35): slug completo do DB, sem prefixo curto — o SKU no final
  // (nzwXX##) faz cada chave ser única. Foto está em NZWRAP_ROLL_IMAGES abaixo.
  'nzwrap-grey-diamond-glitter-nzwgd01',
  'nzwrap-brown-diamond-glitter-nzwgd02',
  'nzwrap-yellow-diamond-glitter-nzwgd03',
  'nzwrap-silver-diamond-glitter-nzwgd05',
  'nzwrap-orange-diamond-glitter-nzwgd06',
  'nzwrap-red-diamond-glitter-nzwgd07',
  'nzwrap-lemon-green-diamond-glitter-nzwgd16',
  'nzwrap-grey-blue-chameleon-candy-nzwcc01',
  'nzwrap-fantasy-blue-chameleon-candy-nzwcc08',
  'nzwrap-gold-chrome-gloss-nzwcg01',
  'nzwrap-silver-chrome-gloss-nzwcg02',
  'nzwrap-grey-chrome-gloss-nzwcg08',
  'nzwrap-titanium-grey-electro-metallic-nzwem06',
  'nzwrap-red-electro-metallic-nzwem12',
  'nzwrap-lake-blue-electro-metallic-nzwem24',
  'nzwrap-mint-green-matte-electro-nzwem17',
  'nzwrap-grass-gren-matte-electro-nzwem20',
  'nzwrap-mint-blue-matte-electro-nzwem23',
  'nzwrap-light-sky-blue-matte-electro-nzwem26',
  'nzwrap-orange-matte-electro-nzwem35',
  'nzwrap-navy-blue-matte-electro-nzwem36',
  'nzwrap-black-purple-matte-electro-nzwem43',
  'nzwrap-ghost-grey-super-gloss-candy-nzwgc01',
  'nzwrap-silver-super-gloss-candy-nzwgc02',
  'nzwrap-yellow-super-gloss-candy-nzwgc03',
  'nzwrap-black-gloss-electro-nzwge02',
  'nzwrap-ghost-grey-gloss-electro-nzwge05',
  'nzwrap-steel-grey-gloss-electro-nzwge06',
  'nzwrap-black-rose-gloss-electro-nzwge08',
  'nzwrap-red-gloss-electro-nzwge10',
  'nzwrap-red-gloss-electro-pet-nzwge10p',
  'nzwrap-dark-yellow-gloss-electro-nzwge17',
  'nzwrap-mint-green-gloss-electro-nzwge20',
  'nzwrap-lake-blue-gloss-electro-nzwge21',
  'nzwrap-medium-blue-gloss-electro-nzwge22',
  // NZ Farol (8): pelicula de farol NZPPF (1-4, 6-8) e NZWrap (5).
  'nz-nzppf-headlight-light-black-nzpj1',
  'nz-nzppf-headlight-dark-black-nzpj2',
  'nz-nzppf-headlight-eclipse-pro-nzpj3',
  'nz-nzppf-headlight-light-gray-nzpj4',
  'nz-nzwrap-pelicula-de-farol-nzpj5',
  'nz-nzppf-headlight-light-black-nzpj6',
  'nz-nzppf-headlight-dark-black-nzpj7',
  'nz-nzppf-headlight-light-gray-nzpj8',
  // NZ PPF (16): fotos existentes das paginas da linha, mapeadas em ERP_ROLL_IMAGES.
  'nz-nzppf-flow-clear-gloss-nzp01',
  'nz-nzppf-flow-clear-matte-nzp02',
  'nz-nzppf-flow-black-gloss-nzp03',
  'nz-nzppf-flow-black-matte-nzp04',
  'nz-nzppf-prime-clear-gloss-nzp05',
  'nz-nzppf-prime-clear-matte-nzp06',
  'nz-nzppf-prime-black-gloss-nzp07',
  'nz-nzppf-luxury-clear-gloss-nzp08',
  'nz-nzppf-luxury-clear-matte-nzp09',
  'nz-nzppf-luxury-black-gloss-nzp10',
  'nz-nzppf-core-clear-matte-nzp11',
  'nz-nzppf-core-clear-gloss-nzp12',
  'nz-nzppf-core-black-gloss-nzp13',
  'nz-nzppf-core-black-matte-nzp14',
  'nz-nzppf-windshield-nzp16',
  'nz-ppf-black-piano-de-uma-bobina-84565478',
  'nz-nzppf-prime-clear-gloss-1-82-nzp010',
  'nz-ppf-cortado-l200-ppfl200',
]);

/**
 * Fotos de rolo MetaCast MCX geradas por IA (Nano Banana 2, img2img a partir do
 * template METACAST MCX / METAMARK aprovado). Um webp 1600x1600 por slug — tubete
 * de papelão com paper label ORAFOL substituído por METAMARK "Premium Cast
 * Automotive Colour Wrap Films", logo METACAST MCX no canto superior esquerdo.
 *
 * Slug = mesmo `c.slug` da tabela MCX_COLORS (`mcx-51-miami-blue` etc.).
 * Convenção de arquivo: `public/assets/images/shop/metamark-mcx/{slug}.webp`.
 *
 * CORRIGIR A COR DE UMA CAPA — use `scripts/recolorir-capa.py`, não regere.
 *
 * As capas saíram com viés sistemático de cor contra o chip do catálogo: mais
 * escuras e dessaturadas, às vezes com o matiz deslocado. Medido até aqui —
 * Volcano Red 32 pontos de valor abaixo, Speed Green 24 e com matiz errado,
 * Miami Blue 23, Chalk Grey 16, Monza Yellow 12, Jet Black 10.
 *
 * Regerar para acertar a cor foi tentado várias vezes e não funciona: o modelo
 * reconstrói a composição, o paper label sai girado ou ilegível e a capa deixa
 * de seguir o padrão da linha. A composição já está aprovada — o que precisa
 * andar é só o filme, dentro do espaço de cor:
 *
 *     python3 scripts/recolorir-capa.py \
 *       --entrada public/assets/images/shop/metamark-mcx/{slug}.webp \
 *       --alvo '#548C46' --familia verde --no-lugar
 *
 * O `--alvo` é a LEITURA da amostra física (o hex canônico medido no leque),
 * que fica registrada no comentário do slug em MCX_EXTRA_PHOTOS — não o hex do
 * chip da brochure. O script mede a capa antes, calcula a gama que leva a
 * mediana ao alvo preservando o gradiente do cilindro, protege o label METAMARK
 * e mede de novo. Se ele avisar que o filme estourou, a correção pedida é
 * grande demais para aquela capa e aí sim ela precisa ser regerada.
 *
 * Aplicado em: mcx-63-speed-green (H 136→108, S 39→50, V 40→55).
 */
/**
 * Fotos de aplicação EXTRAS por cor MCX, geradas a partir da leitura de cor da
 * amostra física (hex canônico + acabamento medidos no leque) e conferidas
 * contra essa leitura antes de entrar aqui.
 *
 * Complementam — não substituem — o `photo` oficial da brochure que já vem em
 * MCX_COLORS. A ordem do array é a ordem na galeria do produto.
 *
 * `metamarkMcxColors.ts` é gerado por script e não aceita edição manual; por
 * isso o acréscimo mora aqui, como os demais overrides deste arquivo.
 *
 * Convenção: `public/assets/images/metamark/mcx/aplicacao/{slug}-{n}.jpg`.
 */
export const MCX_EXTRA_PHOTOS: Record<string, string[]> = {
  // MCX-96 Urban Steel — leitura #75797A · S 4,1% · V 48% · metálico fosco.
  // -2 (Daikoku) medido em #79797A / V 48%, dentro da tolerância da leitura.
  // -4 (Tatsumi) medido em #646364 / V 39%: nove pontos mais escuro que a
  // amostra, por conta do céu carregado e da sombra do viaduto. Mantido por
  // decisão comercial — é foto de ambiente, onde a variação de luz é esperada,
  // e o ângulo frontal não existia nas outras duas. O chip segue sendo a
  // referência de cor do produto.
  'mcx-96-urban-steel': [
    '/assets/images/metamark/mcx/aplicacao/mcx-96-urban-steel-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-96-urban-steel-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-96-urban-steel-4.jpg',
  ],
  // MCX-97 Carbon Steel — leitura #41413F · S 3,3% · V 26% · metálico fosco.
  // Audi RS6 Avant em cenário europeu, luz de dia nublado mas DIRECIONAL: cor
  // escura sob nublado pleno achata e o flake some. Medidos: -2 V32, -3 V28,
  // -4 V33, -5 V27. As de ambiente coberto (-3, -5) acertaram o valor; as de
  // céu aberto (-2, -4) clarearam ~6 pontos. Fica o registro para as próximas
  // cores escuras: privilegiar cenário com cobertura.
  'mcx-97-carbon-steel': [
    '/assets/images/metamark/mcx/aplicacao/mcx-97-carbon-steel-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-97-carbon-steel-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-97-carbon-steel-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-97-carbon-steel-5.jpg',
  ],
  // MCX-63 Speed Green — leitura #548C46 · H 108° · S 50% · V 55% · metálico
  // fosco perolizado. A primeira leitura saiu 10 pontos clara (#669B51, V 61) e
  // foi revista cruzando chip, brochure e a pintura que a cor reproduz: AMG
  // Green Hell Magno (Mercedes 376/6376). Daí o carro ser o AMG GT R.
  //
  // Cenário de céu ABERTO, ao contrário da MCX-97: cor média e saturada sob
  // cobertura perde valor e vira verde-garrafa. O primeiro teste em box de pit
  // devolveu H94 S33 V45 — 213 células de sombra contra 28 de corpo.
  //
  // Medidos: -2 (piloto, frontal 3/4) H122 S39 V50, -3 (traseira 3/4 baixa)
  // H119 S43 V43, -4 (perfil puro) H118 S39 V40, -5 (macro do flake) H126 S50
  // V51. O matiz encosta no atrator do modelo em ~120° em vez de 108°; o viés
  // é o mesmo nas quatro e some quando as fotos são vistas em conjunto com o
  // chip. Mantidas como estão, sem correção posterior.
  'mcx-63-speed-green': [
    '/assets/images/metamark/mcx/aplicacao/mcx-63-speed-green-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-63-speed-green-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-63-speed-green-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-63-speed-green-5.jpg',
  ],
  // MCX-12 Gotham Black — leitura #272729 · H 240° · S 5% · V 16% · SATIN
  // SOLID. Sem amostra física: a leitura veio do chip oficial (swatch chapado)
  // cruzado com a foto da brochure. O chip erra pouco na maioria (Urban Steel
  // +5,1 de valor, Speed Green +3,5) mas errou 20,8 no Carbon Steel, então a
  // tolerância declarada foi ±5.
  //
  // O acabamento é o ponto da cor, e é um dos dois únicos satin-solid da linha.
  // Granulação medida na brochure: Obsidian (gloss metálico) 5,1, Jet Black
  // (gloss sólido) 2,6, Gotham 2,2 — sólido sem flake nenhum. O satin aparece
  // como faixa LARGA e macia de luz, sem imagem espelhada e sem estouro: na
  // brochure o paralama abre até V 62 sem um pixel passar de 92% de luminância.
  //
  // BMW M5 F90 em deck de estacionamento de concreto, nublado claro direcional.
  // Céu aberto porque o satin precisa de céu para a faixa existir; o concreto
  // rebate e segura o valor nas saias.
  //
  // Medidos: -2 (frontal 3/4) H26 S11 V22, -3 (traseira 3/4) H172 S7 V20,
  // -4 (perfil) H242 S4 V21, -5 (detalhe) H273 S3 V13. A -2 saiu com rebote
  // quente do concreto e foi neutralizada por processamento local. Fica o
  // registro para as próximas neutras: mandar no prompt que o piso é cinza
  // frio, senão o modelo inventa um rebote dourado nas saias.
  'mcx-12-gotham-black': [
    '/assets/images/metamark/mcx/aplicacao/mcx-12-gotham-black-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-12-gotham-black-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-12-gotham-black-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-12-gotham-black-5.jpg',
  ],
  // MCX-54 Bavarian Blue — leitura #2B67A8 · H 211° · S 74% · V 66% · MATT
  // METALLIC. Âncora no chip; a foto da brochure é um M4 G82 em estúdio e serve
  // só para o acabamento. A cor reproduz o Frozen Portimão Blue da BMW, cor de
  // comunicação do G80 M3 e Individual no M4 — daí o carro.
  //
  // ERRO A NÃO REPETIR: a primeira leitura tirou da brochure uma "amplitude
  // tonal enorme" (V 37 no parachoque a 91 no capô) e mandou o capô 40 pontos
  // acima do flanco. Saiu capô lavado, lendo como outra cor. Aquela amplitude é
  // o softbox do estúdio, não o material — a mesma foto que eu tinha acabado de
  // desqualificar como referência de cor. Metálico fosco sob nublado abre o
  // capô 10 a 12 pontos acima do flanco, e o capô continua saturado.
  //
  // M4 Competition G82 em mirante de estrada costeira no Algarve, nublado claro
  // sem sol direto: cor média e saturada precisa de céu aberto, mas sol direto
  // em metálico fosco joga o painel iluminado para V 90.
  //
  // Medidos: -2 (frontal 3/4) H211 S70 V51, -3 (traseira 3/4) H213 S65 V63,
  // -4 (perfil) H206 S80 V56, -5 (macro do flake) H208 S62 V66. Matiz cravado
  // entre 206 e 213 contra 211 da leitura. O valor abaixo da leitura é a sombra
  // da cena puxando a mediana — mais apertado que a MCX-63 publicada, que ficou
  // de -3,9 a -18,8. Mantidas como estão: corrigir foto de cena mexeria no mar
  // e no céu, que têm o mesmo matiz. A capa é a referência de cor do produto.
  'mcx-54-bavarian-blue': [
    '/assets/images/metamark/mcx/aplicacao/mcx-54-bavarian-blue-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-54-bavarian-blue-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-54-bavarian-blue-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-54-bavarian-blue-5.jpg',
  ],
  // MCX-87 Plum Crazy — leitura #684D76 · H 280° · S 35% · V 46% · MATT
  // METALLIC. Âncora no chip, com uma incerteza declarada: a foto da brochure
  // (um AMG GT) lê entre 250 e 263°, uns 20° mais azulada que o chip. Sem
  // amostra física ficou o chip, que é a referência sancionada.
  //
  // O NOME ENGANA. Plum Crazy é a FC7 da Mopar, High Impact de 1970 — um roxo
  // vivo e chapado. O filme não é aquilo: mede 35% de saturação contra os 70+
  // da tinta. É um violeta acinzentado, mais perto de um "Frozen" moderno.
  // Quem pedir "o roxo do Challenger" não está pedindo esta cor.
  //
  // Dodge Challenger SRT em pista de arrancada, nublado claro e LUZ FRIA: sob
  // luz quente esse violeta embarra e vira marrom.
  //
  // DOIS DEFEITOS E O QUE RESOLVEU CADA UM:
  // 1. O parachoque dianteiro lia como outra cor. Diagnostiquei degradê de
  //    matiz e errei — filtrando as células com V>=35 e S>=15 a amplitude cai
  //    de 63° para 7°; os 63° eram ruído de região escura. O defeito real era
  //    salto de VALOR entre painéis vizinhos (37 a 40 pontos, contra o máximo
  //    de 33,7 nos conjuntos aprovados). Três tentativas de prompt não moveram
  //    isso. Quem resolveu foi a correção de saturação: com o violeta cheio,
  //    parachoque e para-lama voltam a ler como o mesmo material.
  // 2. A -5 saiu pálida demais (V 68 contra 46). Corrigir exigiria gama 2,0, e
  //    isso amplificou a compressão do JPEG — painel com bandas e blocos, com
  //    estouro zero. Foi regerada, não corrigida. Virou guarda no script.
  //
  // Medidos depois da correção de saturação: -2 H285 S31 V39, -3 H287 S34 V42,
  // -4 H282 S35 V41, -5 H283 S34 V28. Saturação dentro de ±4 da leitura. O
  // valor abaixo é sombra de cena; a -5 é macro com metade do painel na sombra,
  // e a parte iluminada dela está em V 61.
  'mcx-87-plum-crazy': [
    '/assets/images/metamark/mcx/aplicacao/mcx-87-plum-crazy-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-87-plum-crazy-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-87-plum-crazy-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-87-plum-crazy-5.jpg',
  ],
  // MCX-66 Army Olive — leitura #344137 · H 134° · S 20% · V 25,5% · SATIN
  // SOLID. Verde militar ESCURO e FRIO, com leve pendor azul. NÃO é oliva drab,
  // nem cáqui, nem verde amarronzado — a capa publicada até aqui estava em
  // H 90°, 44 graus quente, e era ela que estava errada.
  //
  // COMO ISSO FOI RESOLVIDO, porque vale para as outras cores:
  // O chip e a capa discordavam em 44°, o que não é viés, é outra família de
  // cor. Fui aos chips oficiais do site da Metamark e medi os 37. Dezoito têm
  // desvio de luminância ZERO: são preenchimentos chapados, valores de
  // especificação, não fotos do material. A Army Olive é um deles — logo o
  // #344137 não é foto que possa ter saído mal iluminada, é a cor que a
  // Metamark especificou. Os outros 19 são fotografias, e essas NÃO servem
  // como referência absoluta: o chip da Carbon Steel é foto e mede V 46,3
  // enquanto a amostra física daquela cor mede V 25,5. Vinte e um pontos.
  // Some-se que a própria Metamark chama esta cor de "matt military green" no
  // post oficial dela. Verde militar, não oliva.
  //
  // Land Rover Defender 110 em pátio de pedra, nublado direcional, sem mato
  // verde no quadro — verde sobre verde não deixa a cor ser lida. V 25,5 é o
  // mesmo valor da Carbon Steel, então vale a lição dela: cor escura sob
  // nublado chapado achata e o acabamento some.
  //
  // A CAPA FOI REGERADA, não corrigida: a rotação de 44° num verde de 20% de
  // saturação saía manchada em todas as tentativas. Depois de gerada ela ainda
  // veio 12 pontos clara, e aí a correção funcionou — mas só com --familia
  // neutro. Fica a regra: capa abaixo de ~15% de saturação se corrige por
  // valor, não por matiz, mesmo tendo cor.
  //
  // Medidos em recorte de lataria (a medida de quadro inteiro nesta cena está
  // contaminada por céu e musgo, que caem na mesma faixa de matiz):
  // -2 H130 V22, -3 H126 V22, -4 H110 V14 (painel em sombra), -5 H132 V30.
  'mcx-66-army-olive': [
    '/assets/images/metamark/mcx/aplicacao/mcx-66-army-olive-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-66-army-olive-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-66-army-olive-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-66-army-olive-5.jpg',
  ],
  // MCX-65 Carbon Green — leitura #758586 · H 185° · S 12,5% · V 52,5% · SATIN
  // METALLIC, o único da linha. Cinza-grafite com fundo verde, puxando de leve
  // para o ciano; o nome descreve bem, é mais grafite que verde.
  //
  // NÃO caçar tinta OEM para esta cor. As Inspire Colours™, que reproduzem
  // pintura de fábrica, são onze e estão marcadas no próprio dado: MCX-22, 26,
  // 35, 38, 51, 52, 60, 62, 63, 96 e 97. A MCX-65 é inspire:false, cor de casa.
  //
  // MÉTODO NOVO AQUI: num material de flake grosso a distribuição é bimodal e
  // mediana e média divergem. Teste de desfoque progressivo no chip para
  // simular distância de visão: as duas convergem em #758586, V 52,5 — esse é
  // o valor perceptual. E a decomposição, que é o que faz a cor se comportar:
  //   base entre os flakes  RGB (97,113,114)  S 14,8  V 44,7
  //   faíscas do flake      RGB (191,206,207) S  7,7  V 81,0
  // O flake é alumínio quase incolor sobre base esverdeada, por isso a cor
  // CLAREIA E DESSATURA sob luz — não é o pigmento mudando, é a faísca branca
  // cobrindo. Descrever os dois materiais separadamente no prompt foi o que
  // tirou a foto do menta-azulado.
  //
  // Satin confirmado por número: no chip, 1,34% dos pixels passam de 200 de
  // luminância e só 0,031% passam de 235. Nem as faíscas estouram.
  //
  // Porsche 911 992 em mirante de estrada de montanha, rocha cinza e luz
  // direcional. Cenário neutro de propósito: a 12% de saturação esta cor pega
  // cast de qualquer superfície colorida por perto.
  //
  // As quatro saíram com o mesmo viés de matiz, 18 a 34 graus para o azul, que
  // não cedeu a prompt. Corrigidas por aritmética, todas fechando em H 183,5.
  // Foi preciso a janela nova do recolorir-capa.py: sem ela a máscara pegava o
  // céu cinza-azulado junto e a rotação deixava o céu verde.
  'mcx-65-carbon-green': [
    '/assets/images/metamark/mcx/aplicacao/mcx-65-carbon-green-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-65-carbon-green-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-65-carbon-green-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-65-carbon-green-5.jpg',
  ],
  // MCX-73 Capri Bronze — leitura #4A3E32 · H 29° · S 32% · V 29% · MATT
  // METALLIC. Bronze escuro e quente, marrom com pendor laranja. Chip local e
  // chip oficial batem exato (#4A3E32 contra #4A3D32). A capa estava 13° mais
  // vermelha; a foto da brochure lê entre H 52 e 67 mas tem gradação evidente
  // (rodas azul-petróleo, farol ciano — teal-and-orange), então serve para
  // acabamento e carro, não para matiz.
  //
  // ERRO DE MEDIÇÃO A NÃO REPETIR, e é o achado mais útil deste lote.
  // Li granulação 2,9 no chip e concluí "flake fino e discreto". Estava errado:
  // o número dizia que AQUELA FOTO não tinha luz para mostrar o flake. Medindo
  // granulação RELATIVA (variação de alta frequência ÷ luminância média, que
  // compara cor clara com cor escura) nas duas fontes de cada cor:
  //
  //     cor                  chip (luz difusa)   capa (luz direcional)   razão
  //     MCX-97 Carbon Steel        8,4%                 8,9%              1,1
  //     MCX-65 Carbon Green        9,4%                11,1%              1,2
  //     MCX-73 Capri Bronze        3,2%                14,7%              4,6
  //
  // Flake só acende sob luz direcional, e quanto mais ESCURA a base menos a
  // foto de luz difusa revela. Esta é a base mais escura das quatro (V 25 no
  // chip) e por isso é a única em que as fontes divergem — e sua capa mostra
  // MAIS flake que a da Carbon Green, que eu tinha chamado de purpurina grossa.
  // REGRA: granulação se mede em superfície com luz direcional, nunca em chip
  // difuso de cor escura.
  //
  // O primeiro piloto pagou o erro: o prompt dizia que as partículas eram
  // minúsculas e NÃO deviam parecer purpurina, e a foto saiu com 4,5% de
  // granulação relativa, praticamente chapada. Reescrito afirmando o flake, foi
  // para 8,2% no flanco iluminado, com H 31 contra 29 da leitura.
  //
  // VW Golf R Mk8 — o carro da própria brochure desta cor — em pátio de serviço
  // de asfalto molhado e chapa cinza. Tijolo, madeira e ferrugem ficaram longe
  // de propósito: superfície quente perto de um bronze empurra o matiz, que é o
  // eixo em que esta cor não pode escorregar.
  'mcx-73-capri-bronze': [
    '/assets/images/metamark/mcx/aplicacao/mcx-73-capri-bronze-2.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-73-capri-bronze-3.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-73-capri-bronze-4.jpg',
    '/assets/images/metamark/mcx/aplicacao/mcx-73-capri-bronze-5.jpg',
  ],
};

export const MCX_ROLL_IMAGES: Record<string, string> = {
  'mcx-00-simply-white': '/assets/images/shop/metamark-mcx/mcx-00-simply-white.webp',
  'mcx-10-jet-black': '/assets/images/shop/metamark-mcx/mcx-10-jet-black.webp',
  'mcx-12-gotham-black': '/assets/images/shop/metamark-mcx/mcx-12-gotham-black.webp',
  'mcx-22-chalk-grey': '/assets/images/shop/metamark-mcx/mcx-22-chalk-grey.webp',
  'mcx-26-nardo-grey': '/assets/images/shop/metamark-mcx/mcx-26-nardo-grey.webp',
  'mcx-28-cafe-racer': '/assets/images/shop/metamark-mcx/mcx-28-cafe-racer.webp',
  'mcx-35-modena-yellow': '/assets/images/shop/metamark-mcx/mcx-35-modena-yellow.webp',
  'mcx-36-monza-yellow': '/assets/images/shop/metamark-mcx/mcx-36-monza-yellow.webp',
  'mcx-38-venturi-orange': '/assets/images/shop/metamark-mcx/mcx-38-venturi-orange.webp',
  'mcx-39-firefox': '/assets/images/shop/metamark-mcx/mcx-39-firefox.webp',
  'mcx-46-volcano-red': '/assets/images/shop/metamark-mcx/mcx-46-volcano-red.webp',
  'mcx-48-cooper-red': '/assets/images/shop/metamark-mcx/mcx-48-cooper-red.webp',
  'mcx-49-maranello-red': '/assets/images/shop/metamark-mcx/mcx-49-maranello-red.webp',
  'mcx-51-miami-blue': '/assets/images/shop/metamark-mcx/mcx-51-miami-blue.webp',
  'mcx-52-mexico-blue': '/assets/images/shop/metamark-mcx/mcx-52-mexico-blue.webp',
  'mcx-54-bavarian-blue': '/assets/images/shop/metamark-mcx/mcx-54-bavarian-blue.webp',
  'mcx-56-icon-blue': '/assets/images/shop/metamark-mcx/mcx-56-icon-blue.webp',
  'mcx-57-yacht-blue': '/assets/images/shop/metamark-mcx/mcx-57-yacht-blue.webp',
  'mcx-58-lapis-blue': '/assets/images/shop/metamark-mcx/mcx-58-lapis-blue.webp',
  'mcx-59-blue-abyss': '/assets/images/shop/metamark-mcx/mcx-59-blue-abyss.webp',
  'mcx-60-sub-lime': '/assets/images/shop/metamark-mcx/mcx-60-sub-lime.webp',
  'mcx-61-atomic-green': '/assets/images/shop/metamark-mcx/mcx-61-atomic-green.webp',
  'mcx-62-viper-green': '/assets/images/shop/metamark-mcx/mcx-62-viper-green.webp',
  'mcx-63-speed-green': '/assets/images/shop/metamark-mcx/mcx-63-speed-green.webp',
  'mcx-65-carbon-green': '/assets/images/shop/metamark-mcx/mcx-65-carbon-green.webp',
  'mcx-66-army-olive': '/assets/images/shop/metamark-mcx/mcx-66-army-olive.webp',
  'mcx-67-bullitt-green': '/assets/images/shop/metamark-mcx/mcx-67-bullitt-green.webp',
  'mcx-68-chimera-green': '/assets/images/shop/metamark-mcx/mcx-68-chimera-green.webp',
  'mcx-73-capri-bronze': '/assets/images/shop/metamark-mcx/mcx-73-capri-bronze.webp',
  'mcx-84-electric-storm': '/assets/images/shop/metamark-mcx/mcx-84-electric-storm.webp',
  'mcx-86-nightlife': '/assets/images/shop/metamark-mcx/mcx-86-nightlife.webp',
  'mcx-87-plum-crazy': '/assets/images/shop/metamark-mcx/mcx-87-plum-crazy.webp',
  'mcx-94-pure-iridium': '/assets/images/shop/metamark-mcx/mcx-94-pure-iridium.webp',
  'mcx-96-urban-steel': '/assets/images/shop/metamark-mcx/mcx-96-urban-steel.webp',
  'mcx-97-carbon-steel': '/assets/images/shop/metamark-mcx/mcx-97-carbon-steel.webp',
  'mcx-98-blizzard-stone': '/assets/images/shop/metamark-mcx/mcx-98-blizzard-stone.webp',
  'mcx-99-obsidian-black': '/assets/images/shop/metamark-mcx/mcx-99-obsidian-black.webp',
};

/**
 * Fotos de rolo Metamark 7 Series geradas por IA (Nano Banana 2, img2img a partir
 * do template METAMARK 7 SERIES aprovado). Um webp 1600x1600 por slug — tubete de
 * papelão com paper label METAMARK premium ("M7 · 7 SERIES · Cutting & Signage
 * Polymeric PVC Film · 70 micras · Polymeric PVC · 8 Year Durability") no interior
 * e logo METAMARK 7 SERIES no canto superior esquerdo.
 *
 * Slug = mesmo `c.slug` da tabela M7_COLORS (`m7-100-white-gloss` etc.) OU
 * slug do ERP (`metamark-7-almond-meta7172` etc.) para SKUs que existem so no
 * banco (variantes de largura, cores legado do Metamark 5 renomeadas para 7).
 *
 * 99 entradas: 92 cores oficiais + 7 SKUs adicionais do ERP.
 * Cobre 100% dos 93 itens Metamark 7 Series da loja (m7-XXX estatico + 7 slugs
 * de ERP; total > 93 porque alguns codigos aparecem em ambos caminhos).
 */
export const M7_ROLL_IMAGES: Record<string, string> = {
  'm7-100-white-gloss': '/assets/images/shop/metamark-7/m7-100-white-gloss.webp',
  'm7-101m-white-matt': '/assets/images/shop/metamark-7/m7-101m-white-matt.webp',
  'm7-102-grape': '/assets/images/shop/metamark-7/m7-102-grape.webp',
  'm7-103-clay': '/assets/images/shop/metamark-7/m7-103-clay.webp',
  'm7-104-azure-blue': '/assets/images/shop/metamark-7/m7-104-azure-blue.webp',
  'm7-105-clear': '/assets/images/shop/metamark-7/m7-105-clear.webp',
  'm7-107-fire-orange': '/assets/images/shop/metamark-7/m7-107-fire-orange.webp',
  'm7-108-imitation-gold': '/assets/images/shop/metamark-7/m7-108-imitation-gold.webp',
  'm7-109-chiltern-white': '/assets/images/shop/metamark-7/m7-109-chiltern-white.webp',
  'm7-110-black-gloss': '/assets/images/shop/metamark-7/m7-110-black-gloss.webp',
  'm7-111m-black-matt': '/assets/images/shop/metamark-7/m7-111m-black-matt.webp',
  'm7-112-tangerine': '/assets/images/shop/metamark-7/m7-112-tangerine.webp',
  'm7-113-burnt-orange': '/assets/images/shop/metamark-7/m7-113-burnt-orange.webp',
  'm7-114-maroon': '/assets/images/shop/metamark-7/m7-114-maroon.webp',
  'm7-115-cornflour': '/assets/images/shop/metamark-7/m7-115-cornflour.webp',
  'm7-116-admiral': '/assets/images/shop/metamark-7/m7-116-admiral.webp',
  'm7-117-oxford': '/assets/images/shop/metamark-7/m7-117-oxford.webp',
  'm7-118-reflex-blue': '/assets/images/shop/metamark-7/m7-118-reflex-blue.webp',
  'm7-119-prussian': '/assets/images/shop/metamark-7/m7-119-prussian.webp',
  'm7-120-pewter': '/assets/images/shop/metamark-7/m7-120-pewter.webp',
  'm7-121-light-grey': '/assets/images/shop/metamark-7/m7-121-light-grey.webp',
  'm7-122-pale-grey': '/assets/images/shop/metamark-7/m7-122-pale-grey.webp',
  'm7-123-medium-grey': '/assets/images/shop/metamark-7/m7-123-medium-grey.webp',
  'm7-124-dark-grey': '/assets/images/shop/metamark-7/m7-124-dark-grey.webp',
  'm7-125-nimbus-grey': '/assets/images/shop/metamark-7/m7-125-nimbus-grey.webp',
  'm7-126-storm-grey': '/assets/images/shop/metamark-7/m7-126-storm-grey.webp',
  'm7-127-ash-grey': '/assets/images/shop/metamark-7/m7-127-ash-grey.webp',
  'm7-128-shadow': '/assets/images/shop/metamark-7/m7-128-shadow.webp',
  'm7-129-ochre': '/assets/images/shop/metamark-7/m7-129-ochre.webp',
  'm7-130-lemon': '/assets/images/shop/metamark-7/m7-130-lemon.webp',
  'm7-131-sunflower': '/assets/images/shop/metamark-7/m7-131-sunflower.webp',
  'm7-132-medium-yellow': '/assets/images/shop/metamark-7/m7-132-medium-yellow.webp',
  'm7-134-marigold': '/assets/images/shop/metamark-7/m7-134-marigold.webp',
  'm7-135-apricot': '/assets/images/shop/metamark-7/m7-135-apricot.webp',
  'm7-136-bright-yellow': '/assets/images/shop/metamark-7/m7-136-bright-yellow.webp',
  'm7-138-saffron': '/assets/images/shop/metamark-7/m7-138-saffron.webp',
  'm7-139-pumpkin': '/assets/images/shop/metamark-7/m7-139-pumpkin.webp',
  'm7-140-poppy': '/assets/images/shop/metamark-7/m7-140-poppy.webp',
  'm7-141-flame-red': '/assets/images/shop/metamark-7/m7-141-flame-red.webp',
  'm7-142-tomato': '/assets/images/shop/metamark-7/m7-142-tomato.webp',
  'm7-143-cherry': '/assets/images/shop/metamark-7/m7-143-cherry.webp',
  'm7-144-medium-red': '/assets/images/shop/metamark-7/m7-144-medium-red.webp',
  'm7-145-burgundy': '/assets/images/shop/metamark-7/m7-145-burgundy.webp',
  'm7-146-ruby': '/assets/images/shop/metamark-7/m7-146-ruby.webp',
  'm7-147-rose': '/assets/images/shop/metamark-7/m7-147-rose.webp',
  'm7-148-deep-red': '/assets/images/shop/metamark-7/m7-148-deep-red.webp',
  'm7-149-crimson': '/assets/images/shop/metamark-7/m7-149-crimson.webp',
  'm7-150-pale-blue': '/assets/images/shop/metamark-7/m7-150-pale-blue.webp',
  'm7-151-olympic': '/assets/images/shop/metamark-7/m7-151-olympic.webp',
  'm7-152-ocean': '/assets/images/shop/metamark-7/m7-152-ocean.webp',
  'm7-154-mid-blue': '/assets/images/shop/metamark-7/m7-154-mid-blue.webp',
  'm7-155-ultramarine': '/assets/images/shop/metamark-7/m7-155-ultramarine.webp',
  'm7-156-navy': '/assets/images/shop/metamark-7/m7-156-navy.webp',
  'm7-157-midnight': '/assets/images/shop/metamark-7/m7-157-midnight.webp',
  'm7-158-bright-blue': '/assets/images/shop/metamark-7/m7-158-bright-blue.webp',
  'm7-159-sky-blue': '/assets/images/shop/metamark-7/m7-159-sky-blue.webp',
  'm7-160-lime': '/assets/images/shop/metamark-7/m7-160-lime.webp',
  'm7-161-grass': '/assets/images/shop/metamark-7/m7-161-grass.webp',
  'm7-162-emerald': '/assets/images/shop/metamark-7/m7-162-emerald.webp',
  'm7-163-mid-green': '/assets/images/shop/metamark-7/m7-163-mid-green.webp',
  'm7-164-forest': '/assets/images/shop/metamark-7/m7-164-forest.webp',
  'm7-165-teal': '/assets/images/shop/metamark-7/m7-165-teal.webp',
  'm7-166-turquoise': '/assets/images/shop/metamark-7/m7-166-turquoise.webp',
  'm7-167-poseidon': '/assets/images/shop/metamark-7/m7-167-poseidon.webp',
  'm7-168-deep-lagoon': '/assets/images/shop/metamark-7/m7-168-deep-lagoon.webp',
  'm7-169-hunter': '/assets/images/shop/metamark-7/m7-169-hunter.webp',
  'm7-170-powder-blue': '/assets/images/shop/metamark-7/m7-170-powder-blue.webp',
  'm7-171-brown': '/assets/images/shop/metamark-7/m7-171-brown.webp',
  'm7-174-burnt-sienna': '/assets/images/shop/metamark-7/m7-174-burnt-sienna.webp',
  'm7-175-shortbread': '/assets/images/shop/metamark-7/m7-175-shortbread.webp',
  'm7-176-ivory': '/assets/images/shop/metamark-7/m7-176-ivory.webp',
  'm7-178-viking': '/assets/images/shop/metamark-7/m7-178-viking.webp',
  'm7-179-peach-blossom': '/assets/images/shop/metamark-7/m7-179-peach-blossom.webp',
  'm7-180-lilac': '/assets/images/shop/metamark-7/m7-180-lilac.webp',
  'm7-181-pink': '/assets/images/shop/metamark-7/m7-181-pink.webp',
  'm7-182-magenta': '/assets/images/shop/metamark-7/m7-182-magenta.webp',
  'm7-183-violet': '/assets/images/shop/metamark-7/m7-183-violet.webp',
  'm7-185-dark-navy': '/assets/images/shop/metamark-7/m7-185-dark-navy.webp',
  'm7-186-lavender': '/assets/images/shop/metamark-7/m7-186-lavender.webp',
  'm7-187-dark-violet': '/assets/images/shop/metamark-7/m7-187-dark-violet.webp',
  'm7-188-aquamarine': '/assets/images/shop/metamark-7/m7-188-aquamarine.webp',
  'm7-189-jungle-green': '/assets/images/shop/metamark-7/m7-189-jungle-green.webp',
  'm7-190-silver': '/assets/images/shop/metamark-7/m7-190-silver.webp',
  'm7-191-gold': '/assets/images/shop/metamark-7/m7-191-gold.webp',
  'm7-192-charcoal': '/assets/images/shop/metamark-7/m7-192-charcoal.webp',
  'm7-193m-gunmetal': '/assets/images/shop/metamark-7/m7-193m-gunmetal.webp',
  'm7-194-steel': '/assets/images/shop/metamark-7/m7-194-steel.webp',
  'm7-195-aluminium': '/assets/images/shop/metamark-7/m7-195-aluminium.webp',
  'm7-196-graphite': '/assets/images/shop/metamark-7/m7-196-graphite.webp',
  'm7-197-grasshopper': '/assets/images/shop/metamark-7/m7-197-grasshopper.webp',
  'm7-198-nature': '/assets/images/shop/metamark-7/m7-198-nature.webp',
  'm7-199-apple': '/assets/images/shop/metamark-7/m7-199-apple.webp',
  // SKUs adicionais do ERP (7 ALMOND, EGGSHELL, MARINA, MAUVE, MELON, NATURE,
  // TRAFFIC) — codigos META7137/172/173/177/184/153A/198A que nao estao no
  // color chart oficial das 92 cores, mas existem no cadastro do banco.
  // Slug formato ERP: `metamark-7-<nome>-<sku>`.
  'metamark-7-almond-meta7172': '/assets/images/shop/metamark-7/metamark-7-almond-meta7172.webp',
  'metamark-7-eggshell-meta7177': '/assets/images/shop/metamark-7/metamark-7-eggshell-meta7177.webp',
  'metamark-7-marina-meta7153a': '/assets/images/shop/metamark-7/metamark-7-marina-meta7153a.webp',
  'metamark-7-mauve-meta7184': '/assets/images/shop/metamark-7/metamark-7-mauve-meta7184.webp',
  'metamark-7-melon-meta7137': '/assets/images/shop/metamark-7/metamark-7-melon-meta7137.webp',
  'metamark-7-nature-meta7198a': '/assets/images/shop/metamark-7/metamark-7-nature-meta7198a.webp',
  'metamark-7-traffic-meta7173': '/assets/images/shop/metamark-7/metamark-7-traffic-meta7173.webp',
};

/**
 * Fotos de rolo Speed Wrapping geradas por IA (Nano Banana 2, img2img a partir
 * do template Speed Wrapping aprovado). Um webp 1200x1200 por slug — tubete PET
 * liso preto polido, logo SPEED WRAPPING oficial (vermelho+branco) no canto
 * superior esquerdo, fundo branco.
 *
 * Slug = mesmo `slug` do banco (produtos.slug), sempre no formato
 * `speed-wrapping-<linha>-<num>-<nome>-spw<linha><num>`.
 *
 * ATENÇÃO — duas coisas erradas no lote original de capas, corrigidas a partir
 * da ESG-030:
 *
 * 1. O TUBETE DA SPEED WRAPPING É BRANCO. As capas do primeiro lote saíram com
 *    tubete preto, que não existe no produto. Capa nova tem que trazer tubo de
 *    papelão branco, com espessura de parede visível e o furo em sombra suave.
 * 2. A cor de algumas capas seguiu o NOME CADASTRADO em vez da amostra. A
 *    ESG-030 está cadastrada como "black gem red" e saiu quase preta (V 10,6),
 *    quando a amostra física lê #98144E (V 60) — um magenta luminoso. O nome do
 *    cadastro não é fonte de cor.
 *
 * A marca NÃO é pedida ao modelo: capa gerada sai sem logo, e o logotipo oficial
 * entra por composição em `scripts/publicar-cor.mjs`, a partir do recorte com
 * alfa em `scripts/data/marca-speed-wrapping.png`. Pedir o logotipo na geração
 * devolve letra torta e nome errado.
 *
 * O PADRÃO COMPLETO DA CAPA — diagramação, ponta cortada, tubete, marca, cor,
 * prompt pronto e sequência de publicação — está em
 * `docs/CAPAS_SPEED_WRAPPING.md`. Fechado na ESG-030; vale para toda cor nova.
 *
 * Metadata por linha SW (material/liner/textura) fica em
 * `src/lib/data/speedWrappingLines.ts` — usar de referência quando gerar novas
 * linhas.
 *
 * Linha ESG (Super Gloss PET) — 37 cores. Material: PVC polimérico dupla camada,
 * liner PET transparente, superfície resinada lisa (sem casca de laranja), ultra
 * gloss mirror wet-look. Cores da 001 a 037.
 *
 * Linha EMA (Super Matte) — 17 cores. Material: PVC polimérico, acabamento
 * fosco velvet non-reflective simples (matte puro, sem wet-look, sem
 * reflexos especulares). Cores 001 a 017.
 *
 * Linha EGL (Chrome Gloss) — 12 cores. Material: PVC polimérico com paper
 * liner (kraft), superfície com textura casca de laranja (orange peel), tint
 * candy gloss translúcido brilhante (NÃO é chrome espelhado, apesar do nome
 * da linha; é candy paint look). Cores 001 a 012.
 *
 * Linha EGB (Gloss Básico) — 7 cores. Material: PVC polimérico entry-level
 * com paper liner (kraft), textura casca de laranja, cor sólida opaca
 * brilhante (solid gloss simples, sem candy translúcido, sem wet-look premium,
 * sem chrome). Versão econômica do ESG. Cores 001 a 007.
 *
 * Linha EMR (Chrome Mirror) — 11 cores. Material: PVC polimérico com paper
 * liner (kraft) e superfície de chrome espelhado real (mirror-polished), lisa
 * (sem orange peel, o mirror precisa de superfície suave). Cores 001-011 =
 * silver + 10 tints (red, blue, purple, orange, gold, rose, tiffany, bronze,
 * black, green). Esse é o chrome de verdade (diferente do EGL que apesar do
 * nome "Chrome Gloss" é candy translúcido).
 */
export const SW_ROLL_IMAGES: Record<string, string> = {
  // ESG — Super Gloss (37 cores)
  'speed-wrapping-esg-001-super-gloss-piano-black-pet-spwesg001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-001-super-gloss-piano-black-pet-spwesg001.webp',
  'speed-wrapping-esg-002-super-gloss-piano-white-pet-spwesg002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-002-super-gloss-piano-white-pet-spwesg002.webp',
  'speed-wrapping-esg-003-super-gloss-porsche-rouge-red-pet-spwesg003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-003-super-gloss-porsche-rouge-red-pet-spwesg003.webp',
  'speed-wrapping-esg-004-super-gloss-ferrari-red-pet-spwesg004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-004-super-gloss-ferrari-red-pet-spwesg004.webp',
  'speed-wrapping-esg-005-super-gloss-viper-green-pet-spwesg005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-005-super-gloss-viper-green-pet-spwesg005.webp',
  'speed-wrapping-esg-006-super-gloss-apple-green-pet-spwesg006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-006-super-gloss-apple-green-pet-spwesg006.webp',
  'speed-wrapping-esg-007-super-gloss-acid-green-pet-spwesg007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-007-super-gloss-acid-green-pet-spwesg007.webp',
  'speed-wrapping-esg-008-super-gloss-light-lime-green-pet-spwesg008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-008-super-gloss-light-lime-green-pet-spwesg008.webp',
  // ESG 009 tem typo no cadastro do banco ("saspphire") — preservamos o slug
  // exatamente como está pra que o lookup bata; renomear no banco seria trabalho
  // de correção do cadastro, não da foto.
  'speed-wrapping-esg-009-super-gloss-saspphire-pet-spwesg009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-009-super-gloss-saspphire-pet-spwesg009.webp',
  'speed-wrapping-esg-010-super-gloss-denim-blue-pet-spwesg010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-010-super-gloss-denim-blue-pet-spwesg010.webp',
  'speed-wrapping-esg-011-super-gloss-miami-blue-pet-spwesg011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-011-super-gloss-miami-blue-pet-spwesg011.webp',
  'speed-wrapping-esg-012-super-gloss-ice-cream-blue-pet-spwesg012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-012-super-gloss-ice-cream-blue-pet-spwesg012.webp',
  'speed-wrapping-esg-013-super-gloss-sky-blue-pet-spwesg013':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-013-super-gloss-sky-blue-pet-spwesg013.webp',
  'speed-wrapping-esg-014-super-gloss-tiffany-pet-spwesg014':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-014-super-gloss-tiffany-pet-spwesg014.webp',
  'speed-wrapping-esg-015-super-gloss-shark-blue-pet-spwesg015':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-015-super-gloss-shark-blue-pet-spwesg015.webp',
  'speed-wrapping-esg-016-super-gloss-sunflower-yellow-pet-spwesg016':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-016-super-gloss-sunflower-yellow-pet-spwesg016.webp',
  'speed-wrapping-esg-017-super-gloss-maize-yellow-pet-spwesg017':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-017-super-gloss-maize-yellow-pet-spwesg017.webp',
  'speed-wrapping-esg-018-super-gloss-lemon-yellow-pet-spwesg018':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-018-super-gloss-lemon-yellow-pet-spwesg018.webp',
  'speed-wrapping-esg-019-super-gloss-bright-orange-pet-spwesg019':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-019-super-gloss-bright-orange-pet-spwesg019.webp',
  'speed-wrapping-esg-020-super-gloss-mclaren-orange-pet-spwesg020':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-020-super-gloss-mclaren-orange-pet-spwesg020.webp',
  'speed-wrapping-esg-021-super-gloss-beetroot-red-pet-spwesg021':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-021-super-gloss-beetroot-red-pet-spwesg021.webp',
  'speed-wrapping-esg-022-super-gloss-coral-orange-pet-spwesg022':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-022-super-gloss-coral-orange-pet-spwesg022.webp',
  'speed-wrapping-esg-023-super-gloss-peach-pink-pet-spwesg023':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-023-super-gloss-peach-pink-pet-spwesg023.webp',
  'speed-wrapping-esg-024-super-gloss-rouge-pink-pet-spwesg024':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-024-super-gloss-rouge-pink-pet-spwesg024.webp',
  'speed-wrapping-esg-025-super-gloss-lavender-pet-spwesg025':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-025-super-gloss-lavender-pet-spwesg025.webp',
  'speed-wrapping-esg-026-super-gloss-mist-blue-pet-spwesg026':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-026-super-gloss-mist-blue-pet-spwesg026.webp',
  'speed-wrapping-esg-027-super-gloss-nardo-grey-pet-spwesg027':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-027-super-gloss-nardo-grey-pet-spwesg027.webp',
  'speed-wrapping-esg-028-super-gloss-brooklyn-grey-pet-spwesg028':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-028-super-gloss-brooklyn-grey-pet-spwesg028.webp',
  'speed-wrapping-esg-029-super-gloss-volcano-grey-pet-spwesg029':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-029-super-gloss-volcano-grey-pet-spwesg029.webp',
  // ESG 030-032 e 034 nao tem sufixo "pet" no nome cadastrado.
  'speed-wrapping-esg-030-super-gloss-black-gem-red-spwesg030':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-030-super-gloss-black-gem-red-spwesg030.webp',
  'speed-wrapping-esg-031-super-gloss-plum-magenta-spwesg031':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-031-super-gloss-plum-magenta-spwesg031.webp',
  'speed-wrapping-esg-032-super-gloss-morganite-gem-red-spwesg032':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-032-super-gloss-morganite-gem-red-spwesg032.webp',
  // ESG 033 tem typo no banco ("prosche" em vez de "porsche") — preservamos.
  'speed-wrapping-esg-033-super-gloss-prosche-spwesg033':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-033-super-gloss-prosche-spwesg033.webp',
  'speed-wrapping-esg-034-super-gloss-piano-china-blue-spwesg034':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-034-super-gloss-piano-china-blue-spwesg034.webp',
  'speed-wrapping-esg-035-super-gloss-racing-green-pet-spwesg035':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-035-super-gloss-racing-green-pet-spwesg035.webp',
  'speed-wrapping-esg-036-super-gloss-armor-green-pet-spwesg036':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-036-super-gloss-armor-green-pet-spwesg036.webp',
  'speed-wrapping-esg-037-super-gloss-khaki-grey-pet-spwesg037':
    '/assets/images/shop/speed-wrapping/speed-wrapping-esg-037-super-gloss-khaki-grey-pet-spwesg037.webp',
  // EMA — Super Matte (17 cores) — sem sufixo -pet (paper liner)
  'speed-wrapping-ema-001-matt-white-spwema001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-001-matt-white-spwema001.webp',
  'speed-wrapping-ema-002-matt-black-spwema002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-002-matt-black-spwema002.webp',
  'speed-wrapping-ema-003-matt-orange-spwema003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-003-matt-orange-spwema003.webp',
  // ema-004 (Matt Yellow) fora: o arquivo gerado veio corrompido — nao tem
  // assinatura RIFF/WEBP e nenhum decodificador abre. Com a entrada aqui, o
  // card mostraria imagem quebrada; sem ela, cai no placeholder da linha.
  // Regerar a foto e reativar esta chave.
  'speed-wrapping-ema-005-matt-lemon-green-spwema005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-005-matt-lemon-green-spwema005.webp',
  'speed-wrapping-ema-006-matt-apple-green-spwema006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-006-matt-apple-green-spwema006.webp',
  'speed-wrapping-ema-007-matt-army-green-spwema007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-007-matt-army-green-spwema007.webp',
  'speed-wrapping-ema-008-matt-tiffany-spwema008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-008-matt-tiffany-spwema008.webp',
  'speed-wrapping-ema-009-matt-purple-spwema009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-009-matt-purple-spwema009.webp',
  'speed-wrapping-ema-010-matt-light-blue-spwema010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-010-matt-light-blue-spwema010.webp',
  'speed-wrapping-ema-011-matt-medium-blue-spwema011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-011-matt-medium-blue-spwema011.webp',
  'speed-wrapping-ema-012-matt-pearl-blue-spwema012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-012-matt-pearl-blue-spwema012.webp',
  'speed-wrapping-ema-013-matt-pink-spwema013':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-013-matt-pink-spwema013.webp',
  'speed-wrapping-ema-014-matt-rose-red-spwema014':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-014-matt-rose-red-spwema014.webp',
  'speed-wrapping-ema-015-matt-red-spwema015':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-015-matt-red-spwema015.webp',
  'speed-wrapping-ema-016-matt-gray-spwema016':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-016-matt-gray-spwema016.webp',
  'speed-wrapping-ema-017-matt-cement-gray-spwema017':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-017-matt-cement-gray-spwema017.webp',
  // EGL — Chrome Gloss (12 cores) — paper liner + orange peel + candy gloss
  'speed-wrapping-egl-001-chrome-gloss-silver-spwegl001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-001-chrome-gloss-silver-spwegl001.webp',
  'speed-wrapping-egl-002-chrome-gloss-grey-spwegl002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-002-chrome-gloss-grey-spwegl002.webp',
  'speed-wrapping-egl-003-chrome-gloss-red-spwegl003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-003-chrome-gloss-red-spwegl003.webp',
  'speed-wrapping-egl-004-chrome-gloss-rose-red-spwegl004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-004-chrome-gloss-rose-red-spwegl004.webp',
  'speed-wrapping-egl-005-chrome-gloss-pink-spwegl005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-005-chrome-gloss-pink-spwegl005.webp',
  'speed-wrapping-egl-006-chrome-gloss-purple-spwegl006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-006-chrome-gloss-purple-spwegl006.webp',
  'speed-wrapping-egl-007-chrome-gloss-orange-spwegl007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-007-chrome-gloss-orange-spwegl007.webp',
  'speed-wrapping-egl-008-chrome-gloss-gold-spwegl008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-008-chrome-gloss-gold-spwegl008.webp',
  'speed-wrapping-egl-009-chrome-gloss-green-spwegl009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-009-chrome-gloss-green-spwegl009.webp',
  'speed-wrapping-egl-010-chrome-gloss-tiffany-spwegl010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-010-chrome-gloss-tiffany-spwegl010.webp',
  'speed-wrapping-egl-011-chrome-gloss-blue-spwegl011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-011-chrome-gloss-blue-spwegl011.webp',
  'speed-wrapping-egl-012-chrome-gloss-light-blue-spwegl012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egl-012-chrome-gloss-light-blue-spwegl012.webp',
  // EGB — Gloss Basico (7 cores) — paper liner + orange peel + solid gloss opaco
  'speed-wrapping-egb-001-gloss-black-spwegb001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-001-gloss-black-spwegb001.webp',
  'speed-wrapping-egb-002-gloss-white-spwegb002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-002-gloss-white-spwegb002.webp',
  'speed-wrapping-egb-003-gloss-red-spwegb003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-003-gloss-red-spwegb003.webp',
  'speed-wrapping-egb-004-gloss-orange-spwegb004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-004-gloss-orange-spwegb004.webp',
  'speed-wrapping-egb-005-gloss-maize-yellow-spwegb005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-005-gloss-maize-yellow-spwegb005.webp',
  'speed-wrapping-egb-006-gloss-green-spwegb006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-006-gloss-green-spwegb006.webp',
  'speed-wrapping-egb-007-gloss-blue-spwegb007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egb-007-gloss-blue-spwegb007.webp',
  // EMR — Chrome Mirror (11 cores) — paper liner + smooth chrome mirror
  'speed-wrapping-emr-001-chrome-mirror-silver-spwemr001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-001-chrome-mirror-silver-spwemr001.webp',
  'speed-wrapping-emr-002-chrome-mirror-red-spwemr002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-002-chrome-mirror-red-spwemr002.webp',
  'speed-wrapping-emr-003-chrome-mirror-blue-spwemr003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-003-chrome-mirror-blue-spwemr003.webp',
  'speed-wrapping-emr-004-chrome-mirror-purple-spwemr004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-004-chrome-mirror-purple-spwemr004.webp',
  'speed-wrapping-emr-005-chrome-mirror-orange-spwemr005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-005-chrome-mirror-orange-spwemr005.webp',
  'speed-wrapping-emr-006-chrome-mirror-gold-spwemr006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-006-chrome-mirror-gold-spwemr006.webp',
  'speed-wrapping-emr-007-chrome-mirror-rose-spwemr007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-007-chrome-mirror-rose-spwemr007.webp',
  'speed-wrapping-emr-008-chrome-mirror-tiffany-spwemr008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-008-chrome-mirror-tiffany-spwemr008.webp',
  'speed-wrapping-emr-009-chrome-mirror-bronze-spwemr009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-009-chrome-mirror-bronze-spwemr009.webp',
  'speed-wrapping-emr-010-chrome-mirror-black-spwemr010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-010-chrome-mirror-black-spwemr010.webp',
  'speed-wrapping-emr-011-chrome-mirror-green-spwemr011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emr-011-chrome-mirror-green-spwemr011.webp',
  // ECH — Chrome Matte (11 cores) — paper liner + chrome com acabamento matte
  // (pigmento metalico mas superficie difusa, sem espelho, similar a metal escovado)
  'speed-wrapping-ech-001-chrome-matte-gold-spwech001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-001-chrome-matte-gold-spwech001.webp',
  'speed-wrapping-ech-002-chrome-matte-orange-spwech002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-002-chrome-matte-orange-spwech002.webp',
  'speed-wrapping-ech-003-chrome-matte-red-spwech003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-003-chrome-matte-red-spwech003.webp',
  'speed-wrapping-ech-004-chrome-matte-rose-red-spwech004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-004-chrome-matte-rose-red-spwech004.webp',
  'speed-wrapping-ech-005-chrome-matte-brown-spwech005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-005-chrome-matte-brown-spwech005.webp',
  'speed-wrapping-ech-006-chrome-matte-tiffany-spwech006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-006-chrome-matte-tiffany-spwech006.webp',
  'speed-wrapping-ech-007-chrome-matte-blue-spwech007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-007-chrome-matte-blue-spwech007.webp',
  'speed-wrapping-ech-008-chrome-matte-light-blue-spwech008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-008-chrome-matte-light-blue-spwech008.webp',
  'speed-wrapping-ech-009-chrome-matte-green-spwech009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-009-chrome-matte-green-spwech009.webp',
  'speed-wrapping-ech-010-chrome-matte-purple-spwech010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-010-chrome-matte-purple-spwech010.webp',
  'speed-wrapping-ech-011-chrome-matte-black-spwech011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ech-011-chrome-matte-black-spwech011.webp',
  // EOX — Oxide (4 cores) — PET liner + matte solid com carater oxidado/patinado
  // A CHAVE termina em `spwerw006`, nao `spweox001`: e o slug real do produto no
  // banco (o codigo do cadastro saiu de outra linha). O ARQUIVO segue com o nome
  // da geracao — chave e nome de arquivo nao precisam coincidir, e a chave e que
  // tem de bater com produtos.slug, senao a cor cai no placeholder.
  'speed-wrapping-eox-001-oxide-chrome-silver-pet-spwerw006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-eox-001-oxide-chrome-silver-pet-spweox001.webp',
  'speed-wrapping-eox-002-oxide-red-pet-spweox002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-eox-002-oxide-red-pet-spweox002.webp',
  'speed-wrapping-eox-003-oxide-ghost-venom-green-spweox003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-eox-003-oxide-ghost-venom-green-spweox003.webp',
  'speed-wrapping-eox-004-oxide-dusk-purple-spweox004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-eox-004-oxide-dusk-purple-spweox004.webp',
  // EDG — Metallic (23 cores) — PET liner + pigmento metalico solido gloss wet-look
  'speed-wrapping-edg-001-metallic-agate-grey-pet-spwedg001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-001-metallic-agate-grey-pet-spwedg001.webp',
  'speed-wrapping-edg-002-metallic-soul-red-pet-spwedg002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-002-metallic-soul-red-pet-spwedg002.webp',
  'speed-wrapping-edg-003-metallic-mountain-green-pet-spwedg003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-003-metallic-mountain-green-pet-spwedg003.webp',
  'speed-wrapping-edg-004-metallic-isle-of-man-green-pet-spwedg004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-004-metallic-isle-of-man-green-pet-spwedg004.webp',
  'speed-wrapping-edg-005-metallic-indigo-blue-flip-purple-green-spwedg005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-005-metallic-indigo-blue-flip-purple-green-spwedg005.webp',
  'speed-wrapping-edg-006-metallic-porshe-urban-green-pet-spwedg006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-006-metallic-porshe-urban-green-pet-spwedg006.webp',
  'speed-wrapping-edg-007-metallic-ice-crystal-blue-pet-spwedg007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-007-metallic-ice-crystal-blue-pet-spwedg007.webp',
  'speed-wrapping-edg-008-metallic-lamborghini-blue-blast-purple-spwedg008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-008-metallic-lamborghini-blue-blast-purple-spwedg008.webp',
  'speed-wrapping-edg-009-metallic-violet-pet-spwedg009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-009-metallic-violet-pet-spwedg009.webp',
  'speed-wrapping-edg-010-metallic-gentian-blue-pet-spwedg010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-010-metallic-gentian-blue-pet-spwedg010.webp',
  'speed-wrapping-edg-011-metallic-grey-pet-spwedg011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-011-metallic-grey-pet-spwedg011.webp',
  'speed-wrapping-edg-012-metallic-brown-grey-pet-spwedg012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-012-metallic-brown-grey-pet-spwedg012.webp',
  'speed-wrapping-edg-013-metallic-byron-bay-blue-pet-spwedg013':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-013-metallic-byron-bay-blue-pet-spwedg013.webp',
  'speed-wrapping-edg-014-metallic-champane-pet-spwedg014':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-014-metallic-champane-pet-spwedg014.webp',
  'speed-wrapping-edg-015-metallic-passion-pink-pet-spwedg015':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-015-metallic-passion-pink-pet-spwedg015.webp',
  'speed-wrapping-edg-016-metal-space-silver-pet-spwedg016':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-016-metal-space-silver-pet-spwedg016.webp',
  'speed-wrapping-edg-017-metal-midnigth-plurple-spwedg017':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-017-metal-midnigth-plurple-spwedg017.webp',
  'speed-wrapping-edg-018-metal-agate-green-spwedg018':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-018-metal-agate-green-spwedg018.webp',
  'speed-wrapping-edg-019-metal-austin-gold-pet-spwedg019':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-019-metal-austin-gold-pet-spwedg019.webp',
  'speed-wrapping-edg-020-metal-ruby-red-pet-spwedg020':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-020-metal-ruby-red-pet-spwedg020.webp',
  'speed-wrapping-edg-021-metal-blue-berry-pet-spwedg021':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-021-metal-blue-berry-pet-spwedg021.webp',
  'speed-wrapping-edg-025-mettalic-paint-mettalic-solar-gold-pet-spwedg025':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-025-mettalic-paint-mettalic-solar-gold-pet-spwedg025.webp',
  'speed-wrapping-edg-027-metallic-paint-metallic-midnight-pluple-pet-spwedg027':
    '/assets/images/shop/speed-wrapping/speed-wrapping-edg-027-metallic-paint-metallic-midnight-pluple-pet-spwedg027.webp',

  // EMG — Satin Metallic Glossy (17)
  // EMT — Satin Metallic Matte (25)
  // ECG — Candy Gold (7)
  // EHM — Chrome Metallic (12)
  // ELS — Laser Chrome (7)
  // ECC — Chameleon Chrome (11)
  // EFG — Magic Flip / Crystal / Matte (15)
  // EGH — Phantom Shadow (5)
  // EGF — Carbon Fiber (9)
  // ERW — Rainbow (6)
  // EBP — Body Protect (3)

  // ---- EMG (17) ----
  'speed-wrapping-emg-001-satin-metallic-glossy-white-pet-spwemg001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-001-satin-metallic-glossy-white-pet-spwemg001.webp',
  'speed-wrapping-emg-002-satin-metallic-glossy-black-pet-spwemg002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-002-satin-metallic-glossy-black-pet-spwemg002.webp',
  'speed-wrapping-emg-003-satin-metallic-glossy-coal-grey-pet-spwemg003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-003-satin-metallic-glossy-coal-grey-pet-spwemg003.webp',
  'speed-wrapping-emg-004-satin-metallic-glossy-grey-pet-spwemg004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-004-satin-metallic-glossy-grey-pet-spwemg004.webp',
  'speed-wrapping-emg-005-satin-metallic-glossy-fire-red-pet-spwemg005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-005-satin-metallic-glossy-fire-red-pet-spwemg005.webp',
  'speed-wrapping-emg-006-satin-metallic-glossy-orange-pet-spwemg006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-006-satin-metallic-glossy-orange-pet-spwemg006.webp',
  'speed-wrapping-emg-007-satin-metallic-glossy-maple-leaf-yellow-spwemg007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-007-satin-metallic-glossy-maple-leaf-yellow-spwemg007.webp',
  'speed-wrapping-emg-008-satin-metallic-glossy-champagne-pet-spwemg008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-008-satin-metallic-glossy-champagne-pet-spwemg008.webp',
  'speed-wrapping-emg-009-satin-metallic-glossy-roes-pink-pet-spwemg009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-009-satin-metallic-glossy-roes-pink-pet-spwemg009.webp',
  'speed-wrapping-emg-010-satin-metallic-glossy-grape-purple-pet-spwemg010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-010-satin-metallic-glossy-grape-purple-pet-spwemg010.webp',
  'speed-wrapping-emg-011-satin-metallic-glossy-royal-green-pet-spwemg011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-011-satin-metallic-glossy-royal-green-pet-spwemg011.webp',
  'speed-wrapping-emg-012-satin-metallic-glossy-emerald-pet-spwemg012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-012-satin-metallic-glossy-emerald-pet-spwemg012.webp',
  'speed-wrapping-emg-013-satin-metallic-glossy-blueberry-pet-spwemg013':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-013-satin-metallic-glossy-blueberry-pet-spwemg013.webp',
  'speed-wrapping-emg-014-satin-metallic-glossy-sapphire-pet-spwemg014':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-014-satin-metallic-glossy-sapphire-pet-spwemg014.webp',
  'speed-wrapping-emg-015-satin-metallic-glossy-magic-blue-pet-spwemg015':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-015-satin-metallic-glossy-magic-blue-pet-spwemg015.webp',
  'speed-wrapping-emg-016-satin-metallic-glossy-seablue-pet-spwemg016':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-016-satin-metallic-glossy-seablue-pet-spwemg016.webp',
  'speed-wrapping-emg-017-satin-metallic-glossy-mistblue-pet-spwemg017':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emg-017-satin-metallic-glossy-mistblue-pet-spwemg017.webp',
  // ---- EMT (25) ----
  'speed-wrapping-emt-001-satin-metallic-matt-white-spwemt001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-001-satin-metallic-matt-white-spwemt001.webp',
  'speed-wrapping-emt-002-satin-metallic-matt-black-spwemt002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-002-satin-metallic-matt-black-spwemt002.webp',
  'speed-wrapping-emt-003-satin-metallic-matt-carbon-grey-spwemt003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-003-satin-metallic-matt-carbon-grey-spwemt003.webp',
  'speed-wrapping-emt-004-satin-metallic-matt-titanium-grey-spwemt004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-004-satin-metallic-matt-titanium-grey-spwemt004.webp',
  'speed-wrapping-emt-005-satin-metallic-matt-coal-grey-spwemt005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-005-satin-metallic-matt-coal-grey-spwemt005.webp',
  'speed-wrapping-emt-006-satin-metallic-matt-grey-spwemt006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-006-satin-metallic-matt-grey-spwemt006.webp',
  'speed-wrapping-emt-007-satin-metallic-matt-fire-red-spwemt007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-007-satin-metallic-matt-fire-red-spwemt007.webp',
  'speed-wrapping-emt-008-satin-metallic-matt-orange-spwemt008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-008-satin-metallic-matt-orange-spwemt008.webp',
  'speed-wrapping-emt-009-satin-metallic-matt-maple-leaf-yellow-spwemt009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-009-satin-metallic-matt-maple-leaf-yellow-spwemt009.webp',
  'speed-wrapping-emt-010-satin-metallic-matt-rose-gold-spwemt010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-010-satin-metallic-matt-rose-gold-spwemt010.webp',
  'speed-wrapping-emt-011-satin-metallic-matt-grape-purple-spwemt011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-011-satin-metallic-matt-grape-purple-spwemt011.webp',
  'speed-wrapping-emt-012-satin-metallic-matt-royal-green-spwemt012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-012-satin-metallic-matt-royal-green-spwemt012.webp',
  'speed-wrapping-emt-013-satin-metallic-matt-emerald-spwemt013':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-013-satin-metallic-matt-emerald-spwemt013.webp',
  'speed-wrapping-emt-014-satin-metallic-matt-new-grass-green-spwemt014':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-014-satin-metallic-matt-new-grass-green-spwemt014.webp',
  'speed-wrapping-emt-015-satin-metallic-matt-lime-spwemt015':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-015-satin-metallic-matt-lime-spwemt015.webp',
  'speed-wrapping-emt-016-satin-metallic-matt-lake-green-spwemt016':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-016-satin-metallic-matt-lake-green-spwemt016.webp',
  'speed-wrapping-emt-017-satin-metallic-matt-sea-blue-spwemt017':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-017-satin-metallic-matt-sea-blue-spwemt017.webp',
  'speed-wrapping-emt-018-satin-metallic-matt-lake-blue-spwemt018':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-018-satin-metallic-matt-lake-blue-spwemt018.webp',
  'speed-wrapping-emt-019-satin-metallic-matt-sky-blue-spwemt019':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-019-satin-metallic-matt-sky-blue-spwemt019.webp',
  'speed-wrapping-emt-020-satin-metallic-matt-mist-blue-spwemt020':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-020-satin-metallic-matt-mist-blue-spwemt020.webp',
  'speed-wrapping-emt-021-satin-metallic-matt-matt-gunsmoke-grey-spwemt021':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-021-satin-metallic-matt-matt-gunsmoke-grey-spwemt021.webp',
  'speed-wrapping-emt-022-satin-metallic-matt-titanium-metal-grey-spwemt022':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-022-satin-metallic-matt-titanium-metal-grey-spwemt022.webp',
  'speed-wrapping-emt-023-satin-metallic-matt-sakura-pink-spwemt023':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-023-satin-metallic-matt-sakura-pink-spwemt023.webp',
  'speed-wrapping-emt-025-satin-metallic-matt-deep-blue-spwemt025':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-025-satin-metallic-matt-deep-blue-spwemt025.webp',
  'speed-wrapping-emt-026-satin-ceramic-black-pet-spwemt026':
    '/assets/images/shop/speed-wrapping/speed-wrapping-emt-026-satin-ceramic-black-pet-spwemt026.webp',
  // ---- ECG (7) ----
  'speed-wrapping-ecg-001-candy-gold-green-pet-spwecg001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-001-candy-gold-green-pet-spwecg001.webp',
  'speed-wrapping-ecg-002-candy-gold-violet-pet-spwecg002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-002-candy-gold-violet-pet-spwecg002.webp',
  'speed-wrapping-ecg-003-candy-gold-lemon-yellow-pet-spwecg003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-003-candy-gold-lemon-yellow-pet-spwecg003.webp',
  'speed-wrapping-ecg-004-candy-gold-sky-blue-pet-spwecg004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-004-candy-gold-sky-blue-pet-spwecg004.webp',
  'speed-wrapping-ecg-005-candy-gold-racing-orange-pet-spwecg005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-005-candy-gold-racing-orange-pet-spwecg005.webp',
  'speed-wrapping-ecg-006-candy-gold-pink-purple-pet-spwecg006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-006-candy-gold-pink-purple-pet-spwecg006.webp',
  'speed-wrapping-ecg-007-candy-gold-blue-chameleon-pet-spwecg007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecg-007-candy-gold-blue-chameleon-pet-spwecg007.webp',
  // ---- EHM (12) ----
  'speed-wrapping-ehm-001-chrome-metallic-gold-pet-spwehm001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-001-chrome-metallic-gold-pet-spwehm001.webp',
  'speed-wrapping-ehm-002-chrome-metallic-rose-red-pet-spwehm002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-002-chrome-metallic-rose-red-pet-spwehm002.webp',
  'speed-wrapping-ehm-003-chrome-metallic-red-pet-spwehm003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-003-chrome-metallic-red-pet-spwehm003.webp',
  'speed-wrapping-ehm-004-chrome-metallic-orange-pet-spwehm004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-004-chrome-metallic-orange-pet-spwehm004.webp',
  'speed-wrapping-ehm-005-chrome-metallic-light-blue-pet-spwehm005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-005-chrome-metallic-light-blue-pet-spwehm005.webp',
  'speed-wrapping-ehm-006-chrome-metallic-king-blue-pet-spwehm006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-006-chrome-metallic-king-blue-pet-spwehm006.webp',
  'speed-wrapping-ehm-007-chrome-metallic-green-pet-spwehm007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-007-chrome-metallic-green-pet-spwehm007.webp',
  'speed-wrapping-ehm-008-chrome-metallic-purple-pet-spwehm008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-008-chrome-metallic-purple-pet-spwehm008.webp',
  'speed-wrapping-ehm-009-chrome-metallic-romani-red-pet-spwehm009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-009-chrome-metallic-romani-red-pet-spwehm009.webp',
  'speed-wrapping-ehm-010-chrome-metallic-dark-gold-pet-spwehm010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-010-chrome-metallic-dark-gold-pet-spwehm010.webp',
  'speed-wrapping-ehm-011-chrome-metallic-grey-pet-spwehm011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-011-chrome-metallic-grey-pet-spwehm011.webp',
  'speed-wrapping-ehm-012-chrome-metallic-silver-pet-spwehm012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ehm-012-chrome-metallic-silver-pet-spwehm012.webp',
  // ---- ELS (7) ----
  'speed-wrapping-els-001-laser-chrome-black-pet-spwels001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-001-laser-chrome-black-pet-spwels001.webp',
  'speed-wrapping-els-002-laser-chrome-silver-pet-spwels002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-002-laser-chrome-silver-pet-spwels002.webp',
  'speed-wrapping-els-003-laser-chrome-blue-pet-spwels003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-003-laser-chrome-blue-pet-spwels003.webp',
  'speed-wrapping-els-004-laser-chrome-gold-pet-spwels004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-004-laser-chrome-gold-pet-spwels004.webp',
  'speed-wrapping-els-005-laser-chrome-purple-pet-spwels005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-005-laser-chrome-purple-pet-spwels005.webp',
  'speed-wrapping-els-006-laser-chrome-red-pet-spwels006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-006-laser-chrome-red-pet-spwels006.webp',
  'speed-wrapping-els-007-laser-chrome-green-pet-spwels007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-els-007-laser-chrome-green-pet-spwels007.webp',
  // ---- ECC (11) ----
  'speed-wrapping-ecc-001-chameleon-chrome-silver-spwecc001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-001-chameleon-chrome-silver-spwecc001.webp',
  'speed-wrapping-ecc-002-chameleon-chrome-green-spwecc002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-002-chameleon-chrome-green-spwecc002.webp',
  'speed-wrapping-ecc-003-chameleon-chrome-blue-spwecc003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-003-chameleon-chrome-blue-spwecc003.webp',
  'speed-wrapping-ecc-004-chameleon-chrome-sapphire-blue-spwecc004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-004-chameleon-chrome-sapphire-blue-spwecc004.webp',
  'speed-wrapping-ecc-005-chameleon-blue-purple-pet-spwecc005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-005-chameleon-blue-purple-pet-spwecc005.webp',
  'speed-wrapping-ecc-006-chameleon-purple-red-pet-spwecc006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-006-chameleon-purple-red-pet-spwecc006.webp',
  'speed-wrapping-ecc-007-chameleon-purple-blue-pet-spwecc007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-007-chameleon-purple-blue-pet-spwecc007.webp',
  'speed-wrapping-ecc-008-chameleon-green-gold-pet-spwecc008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-008-chameleon-green-gold-pet-spwecc008.webp',
  'speed-wrapping-ecc-009-chameleon-green-purple-pet-spwecc009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-009-chameleon-green-purple-pet-spwecc009.webp',
  'speed-wrapping-ecc-010-chameleon-galaxy-pet-spwecc010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-010-chameleon-galaxy-pet-spwecc010.webp',
  'speed-wrapping-ecc-011-chameleon-fancy-galatic-sparkling-pet-spwecc011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ecc-011-chameleon-fancy-galatic-sparkling-pet-spwecc011.webp',
  // ---- EFG (15) ----
  'speed-wrapping-efg-001-magic-flip-grey-green-pet-spwefg001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-001-magic-flip-grey-green-pet-spwefg001.webp',
  'speed-wrapping-efg-002-magic-flip-grey-purple-pet-spwefg002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-002-magic-flip-grey-purple-pet-spwefg002.webp',
  'speed-wrapping-efg-003-magic-flip-volcano-grey-pet-spwefg003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-003-magic-flip-volcano-grey-pet-spwefg003.webp',
  'speed-wrapping-efg-004-magic-flip-grey-blue-pet-spwefg004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-004-magic-flip-grey-blue-pet-spwefg004.webp',
  'speed-wrapping-efg-005-magic-crystal-white-green-pet-spwefg005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-005-magic-crystal-white-green-pet-spwefg005.webp',
  'speed-wrapping-efg-006-magic-crystal-white-gold-pet-spwefg006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-006-magic-crystal-white-gold-pet-spwefg006.webp',
  'speed-wrapping-efg-007-magic-crystal-white-red-pet-spwefg007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-007-magic-crystal-white-red-pet-spwefg007.webp',
  'speed-wrapping-efg-008-magic-crystal-white-blue-pet-spwefg008':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-008-magic-crystal-white-blue-pet-spwefg008.webp',
  'speed-wrapping-efg-009-magic-racing-tiffany-pet-spwefg009':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-009-magic-racing-tiffany-pet-spwefg009.webp',
  'speed-wrapping-efg-010-magic-flip-glacial-frost-blue-pet-spwefg010':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-010-magic-flip-glacial-frost-blue-pet-spwefg010.webp',
  'speed-wrapping-efg-011-magic-blue-white-gold-pet-spwefg011':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-011-magic-blue-white-gold-pet-spwefg011.webp',
  'speed-wrapping-efg-012-magic-blue-white-green-pet-spwefg012':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-012-magic-blue-white-green-pet-spwefg012.webp',
  'speed-wrapping-efg-013-magic-matte-grey-blue-pet-spwefg013':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-013-magic-matte-grey-blue-pet-spwefg013.webp',
  'speed-wrapping-efg-014-magic-matte-grey-red-pet-spwefg014':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-014-magic-matte-grey-red-pet-spwefg014.webp',
  'speed-wrapping-efg-015-magic-matte-grey-purple-pet-spwefg015':
    '/assets/images/shop/speed-wrapping/speed-wrapping-efg-015-magic-matte-grey-purple-pet-spwefg015.webp',
  // ---- EGH (5) ----
  'speed-wrapping-egh-001-phontom-shadow-black-purple-spwegh001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egh-001-phontom-shadow-black-purple-spwegh001.webp',
  'speed-wrapping-egh-002-phontom-shadow-jazz-blue-spwegh002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egh-002-phontom-shadow-jazz-blue-spwegh002.webp',
  'speed-wrapping-egh-003-phontom-shadow-olive-green-spwegh003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egh-003-phontom-shadow-olive-green-spwegh003.webp',
  'speed-wrapping-egh-004-phontom-shadow-black-blue-spwegh004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egh-004-phontom-shadow-black-blue-spwegh004.webp',
  'speed-wrapping-egh-005-phontom-shadow-black-gold-spwegh005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egh-005-phontom-shadow-black-gold-spwegh005.webp',
  // ---- EGF (9) ----
  'speed-wrapping-egf-001-gloss-carbon-red-pet-spwegf001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-001-gloss-carbon-red-pet-spwegf001.webp',
  'speed-wrapping-egf-002-gloss-carbon-black-pet-spwegf002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-002-gloss-carbon-black-pet-spwegf002.webp',
  'speed-wrapping-egf-003-matte-carbon-red-pet-spwegf003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-003-matte-carbon-red-pet-spwegf003.webp',
  'speed-wrapping-egf-004-matte-carbon-black-pet-spwegf004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-004-matte-carbon-black-pet-spwegf004.webp',
  'speed-wrapping-egf-006-carbon-gloss-5d-spwegf006':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-006-carbon-gloss-5d-spwegf006.webp',
  'speed-wrapping-egf-007-frosted-black-pet-spwegf007':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-007-frosted-black-pet-spwegf007.webp',
  'speed-wrapping-egf-017-shadow-black-spwegf017':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-017-shadow-black-spwegf017.webp',
  'speed-wrapping-egf-018-forged-carbon-spwegf018':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-018-forged-carbon-spwegf018.webp',
  // ---- ERW (5) ----
  'speed-wrapping-erw-001-rainbow-grey-pet-spwerw001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-erw-001-rainbow-grey-pet-spwerw001.webp',
  'speed-wrapping-erw-002-rainbow-silver-pet-spwerw002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-erw-002-rainbow-silver-pet-spwerw002.webp',
  'speed-wrapping-erw-003-rainbow-white-pet-spwerw003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-erw-003-rainbow-white-pet-spwerw003.webp',
  'speed-wrapping-erw-004-rainbow-matte-grey-spwerw004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-erw-004-rainbow-matte-grey-spwerw004.webp',
  'speed-wrapping-erw-005-rainbow-matte-silver-spwerw005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-erw-005-rainbow-matte-silver-spwerw005.webp',
  // ---- EBP (3) ----
  'speed-wrapping-ebp-001-gloss-black-sunroof-12c-spwebp001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ebp-001-gloss-black-sunroof-12c-spwebp001.webp',
  'speed-wrapping-ebp-002-gloss-black-sunroof-18c-spwebp002':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ebp-002-gloss-black-sunroof-18c-spwebp002.webp',
  'speed-wrapping-ebp-003-matte-black-pet-spwebp003':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ebp-003-matte-black-pet-spwebp003.webp',

  // ---- Extras (EMA-004 regerado, EBP-SW PPF Black) ----
  'speed-wrapping-ema-004-matt-yellow-spwema004':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ema-004-matt-yellow-spwema004.webp',
  'speed-wrapping-ppf-black-58892722':
    '/assets/images/shop/speed-wrapping/speed-wrapping-ppf-black-58892722.webp',
  // EGF-005 (Carbon Gloss 3D) fica de fora até a foto existir: a geração
  // voltou 403 no CDN. Sem entrada aqui o card cai no placeholder da linha,
  // que é melhor do que apontar para um arquivo que não subiu.

  // Fechamento da Speed Wrapping: EGF-005 (a URL do lote anterior expirou com
  // 403) e TC4001, que nao pertence a nenhuma das 19 familias de cor — e o
  // adesivo holografico para impressao.
  'speed-wrapping-egf-005-carbon-gloss-3d-spwegf005':
    '/assets/images/shop/speed-wrapping/speed-wrapping-egf-005-carbon-gloss-3d-spwegf005.webp',
  'speed-wrapping-tc4001-holographic-printing-adhesive-spwtc4001':
    '/assets/images/shop/speed-wrapping/speed-wrapping-tc4001-holographic-printing-adhesive-spwtc4001.webp',
};

/**
 * Fotos de rolo por slug, de todas as linhas que já têm. O adapter do ERP — que
 * é o caminho de produção — consulta por aqui, e não mapa a mapa: foi assim que
 * a MetaCast MCX ficou semanas com a foto só em dev, porque o mapa vivia
 * exclusivamente no adapter estático. Linha nova entra nesta lista e vale nos
 * dois caminhos de uma vez.
 */
/**
 * Fotos de rolo com slug do ERP, fora das familias acima.
 *
 * Oracal 6510 — as 7 fluorescentes. Linha propria no cadastro, mas o arquivo
 * mora junto do 651 porque e a mesma familia de material.
 *
 * Oracal 670 light blue — o cadastro tem DOIS produtos para a mesma cor: o
 * slug curto (`oracal-670-light-blue-g`, ja no mapa do dbSnapshot) e este,
 * longo, vindo do ERP. Aponta para o MESMO arquivo de propósito: e a mesma
 * foto do mesmo rolo, e sem esta entrada o duplicado cai no placeholder.
 */
export const ERP_ROLL_IMAGES: Record<string, string> = {
  'oracal-6510-vinil-oracal-6510-029-yellow-fluorescent-ora6510029f':
    '/assets/images/shop/oracal-651/fluor-029-yellow.webp',
  'oracal-6510-vinil-oracal-6510-037-orange-fluorescent-ora6510037f':
    '/assets/images/shop/oracal-651/fluor-037-orange.webp',
  'oracal-6510-vinil-oracal-6510-038-red-orange-fluorescent-ora6510038f':
    '/assets/images/shop/oracal-651/fluor-038-red-orange.webp',
  'oracal-6510-vinil-oracal-6510-039-red-fluorescent-ora6510039f':
    '/assets/images/shop/oracal-651/fluor-039-red.webp',
  'oracal-6510-vinil-oracal-6510-046-pink-fluorescent-ora6510046f':
    '/assets/images/shop/oracal-651/fluor-046-pink.webp',
  'oracal-6510-vinil-oracal-6510-069-green-fluorescent-ora6510069f':
    '/assets/images/shop/oracal-651/fluor-069-green.webp',
  'oracal-6510-vinil-oracal-6510-357-orange-red-fluorescent-ora6510357f':
    '/assets/images/shop/oracal-651/fluor-357-orange-red.webp',
  'oracal-670-vinil-oracal-670-light-blue-g-053g-ora670053':
    '/assets/images/shop/oracal-670ra/light-blue-g.webp',
  // SH Decor: as outras 50 texturas vem preenchidas em `produtos.imagem` no
  // banco; so esta faltava. Entra aqui em vez de no banco para o arquivo e a
  // referencia viajarem no mesmo commit.
  'sh-decor-ip-415-pedra-carrara-brilho-shdip-415':
    '/assets/images/decor/sh/carrara-brilho/texture.jpg',
  // Etherna: as outras 137 texturas vem do banco em `produtos.imagem`; estas 8
  // vinham nulas. Mesma razao da SH Decor — arquivo e referencia no mesmo commit.
  'etherna-calacatta-black-preto-eth001':
    '/assets/images/decor/etherna/calacatta-black-preto/texture.jpg',
  'etherna-calacatta-brilho-gold-eth002':
    '/assets/images/decor/etherna/calacatta-brilho-gold/texture.jpg',
  'etherna-calacatta-brilho-silver-eth003':
    '/assets/images/decor/etherna/calacatta-brilho-silver/texture.jpg',
  'etherna-texturizado-cinza-claro-eth036':
    '/assets/images/decor/etherna/texturizado-cinza-claro/texture.jpg',
  'etherna-linem-gelo-eth057':
    '/assets/images/decor/etherna/linem-gelo/texture.jpg',
  'etherna-travertino-premium-fosco-bege-eth058':
    '/assets/images/decor/etherna/travertino-premium-fosco-bege/texture.jpg',
  'etherna-madeira-cerejeira-marrom-eth109':
    '/assets/images/decor/etherna/madeira-cerejeira-marrom/texture.jpg',
  'etherna-concreto-cinza-claro-eth158':
    '/assets/images/decor/etherna/concreto-cinza-claro/texture.jpg',
  // SH Wrapping tecnicos (9): PPF em TPH e TPU, tres cores fora do color
  // chart e o leque de amostras. Nao sao cores da linha, entao ficam aqui e
  // nao no SH_WRAPPING_IMAGES_ERP, que e indexado pelo slug curto `sh-<cor>`.
  // Clear Gloss aparece duas vezes de proposito: TPH e TPU sao materiais
  // diferentes com a MESMA aparencia de filme transparente brilhante.
  'sh-wrapping-nzwrap-dark-gray-amg-nzw08':
    '/assets/images/shop/sh-wrapping/dark-gray-amg.webp',
  'sh-wrapping-leque-redondo-de-cores-shcat01':
    '/assets/images/shop/sh-wrapping/leque-redondo.webp',
  'sh-wrapping-ps-103-glossy-black-with-coating-protecao-de-pu-shps-103':
    '/assets/images/shop/sh-wrapping/glossy-black-ps103.webp',
  'sh-wrapping-sm-115-deep-blue-gloss-metallic-shsm-115':
    '/assets/images/shop/sh-wrapping/deep-blue-metallic.webp',
  'sh-wrapping-tph-black-gloss-sh-wrapping-shtphsh-ph165bg':
    '/assets/images/shop/sh-wrapping/ppf-black-gloss.webp',
  'sh-wrapping-tph-black-matte-sh-wrapping-shtphsh-ph165bm':
    '/assets/images/shop/sh-wrapping/ppf-black-matte.webp',
  'sh-wrapping-tph-clear-gloss-sh-wrapping-shtphsh-ph165g':
    '/assets/images/shop/sh-wrapping/ppf-clear-gloss.webp',
  'sh-wrapping-tph-clear-matte-sh-wrapping-shtphsh-ph165m':
    '/assets/images/shop/sh-wrapping/ppf-clear-matte.webp',
  'sh-wrapping-tpu-clear-gloss-sh-wrapping-shtpush-pu180g':
    '/assets/images/shop/sh-wrapping/ppf-clear-gloss.webp',
  // SHNext PPF (2): mesmo filme, marca propria — reusa as duas imagens de
  // Clear acima em vez de duplicar arquivo identico.
  'next-tpu-shnext-ppf-clear-matte-007886':
    '/assets/images/shop/sh-wrapping/ppf-clear-matte.webp',
  'next-tpu-shnext-ppf-clear-gloss-0078861':
    '/assets/images/shop/sh-wrapping/ppf-clear-gloss.webp',
  // Avery AD Pro (9): pelicula de janela — New Generation, Neo Metallic e
  // Nano Ceramic Studio, cada uma nos seus percentuais de transmissao.
  'avery-ad-pro-new-generation-05-adfilm01':
    '/assets/images/shop/avery-adpro/adfilm01-new-generation-05.webp',
  'avery-ad-pro-new-generation-15-adfilm02':
    '/assets/images/shop/avery-adpro/adfilm02-new-generation-15.webp',
  'avery-ad-pro-new-generation-35-adfilm03':
    '/assets/images/shop/avery-adpro/adfilm03-new-generation-35.webp',
  'avery-ad-pro-new-generation-75-adfilm04':
    '/assets/images/shop/avery-adpro/adfilm04-new-generation-75.webp',
  'avery-ad-pro-neo-metallic-05-adfilm05':
    '/assets/images/shop/avery-adpro/adfilm05-neo-metallic-05.webp',
  'avery-ad-pro-neo-metallic-15-adfilm06':
    '/assets/images/shop/avery-adpro/adfilm06-neo-metallic-15.webp',
  'avery-ad-pro-nano-ceramic-studio-05-adfilm07':
    '/assets/images/shop/avery-adpro/adfilm07-nano-ceramic-studio-05.webp',
  'avery-ad-pro-nano-ceramic-studio-35-adfilm08':
    '/assets/images/shop/avery-adpro/adfilm08-nano-ceramic-studio-35.webp',
  'avery-ad-pro-nano-ceramic-studio-70-adfilm09':
    '/assets/images/shop/avery-adpro/adfilm09-nano-ceramic-studio-70.webp',
  // NZWrap Import (35): glitter diamante, chameleon candy, chrome gloss,
  // electro metallic/matte/gloss e super gloss candy. O nome do arquivo e o
  // proprio slug, entao chave e caminho nunca divergem nesta linha.
  'nzwrap-black-gloss-electro-nzwge02':
    '/assets/images/shop/nzwrap-import/nzwrap-black-gloss-electro-nzwge02.webp',
  'nzwrap-black-purple-matte-electro-nzwem43':
    '/assets/images/shop/nzwrap-import/nzwrap-black-purple-matte-electro-nzwem43.webp',
  'nzwrap-black-rose-gloss-electro-nzwge08':
    '/assets/images/shop/nzwrap-import/nzwrap-black-rose-gloss-electro-nzwge08.webp',
  'nzwrap-brown-diamond-glitter-nzwgd02':
    '/assets/images/shop/nzwrap-import/nzwrap-brown-diamond-glitter-nzwgd02.webp',
  'nzwrap-dark-yellow-gloss-electro-nzwge17':
    '/assets/images/shop/nzwrap-import/nzwrap-dark-yellow-gloss-electro-nzwge17.webp',
  'nzwrap-fantasy-blue-chameleon-candy-nzwcc08':
    '/assets/images/shop/nzwrap-import/nzwrap-fantasy-blue-chameleon-candy-nzwcc08.webp',
  'nzwrap-ghost-grey-gloss-electro-nzwge05':
    '/assets/images/shop/nzwrap-import/nzwrap-ghost-grey-gloss-electro-nzwge05.webp',
  'nzwrap-ghost-grey-super-gloss-candy-nzwgc01':
    '/assets/images/shop/nzwrap-import/nzwrap-ghost-grey-super-gloss-candy-nzwgc01.webp',
  'nzwrap-gold-chrome-gloss-nzwcg01':
    '/assets/images/shop/nzwrap-import/nzwrap-gold-chrome-gloss-nzwcg01.webp',
  'nzwrap-grass-gren-matte-electro-nzwem20':
    '/assets/images/shop/nzwrap-import/nzwrap-grass-gren-matte-electro-nzwem20.webp',
  'nzwrap-grey-blue-chameleon-candy-nzwcc01':
    '/assets/images/shop/nzwrap-import/nzwrap-grey-blue-chameleon-candy-nzwcc01.webp',
  'nzwrap-grey-chrome-gloss-nzwcg08':
    '/assets/images/shop/nzwrap-import/nzwrap-grey-chrome-gloss-nzwcg08.webp',
  'nzwrap-lake-blue-electro-metallic-nzwem24':
    '/assets/images/shop/nzwrap-import/nzwrap-lake-blue-electro-metallic-nzwem24.webp',
  'nzwrap-lake-blue-gloss-electro-nzwge21':
    '/assets/images/shop/nzwrap-import/nzwrap-lake-blue-gloss-electro-nzwge21.webp',
  'nzwrap-lemon-green-diamond-glitter-nzwgd16':
    '/assets/images/shop/nzwrap-import/nzwrap-lemon-green-diamond-glitter-nzwgd16.webp',
  'nzwrap-light-sky-blue-matte-electro-nzwem26':
    '/assets/images/shop/nzwrap-import/nzwrap-light-sky-blue-matte-electro-nzwem26.webp',
  'nzwrap-medium-blue-gloss-electro-nzwge22':
    '/assets/images/shop/nzwrap-import/nzwrap-medium-blue-gloss-electro-nzwge22.webp',
  'nzwrap-mint-blue-matte-electro-nzwem23':
    '/assets/images/shop/nzwrap-import/nzwrap-mint-blue-matte-electro-nzwem23.webp',
  'nzwrap-mint-green-gloss-electro-nzwge20':
    '/assets/images/shop/nzwrap-import/nzwrap-mint-green-gloss-electro-nzwge20.webp',
  'nzwrap-mint-green-matte-electro-nzwem17':
    '/assets/images/shop/nzwrap-import/nzwrap-mint-green-matte-electro-nzwem17.webp',
  'nzwrap-navy-blue-matte-electro-nzwem36':
    '/assets/images/shop/nzwrap-import/nzwrap-navy-blue-matte-electro-nzwem36.webp',
  'nzwrap-orange-diamond-glitter-nzwgd06':
    '/assets/images/shop/nzwrap-import/nzwrap-orange-diamond-glitter-nzwgd06.webp',
  'nzwrap-orange-matte-electro-nzwem35':
    '/assets/images/shop/nzwrap-import/nzwrap-orange-matte-electro-nzwem35.webp',
  'nzwrap-red-diamond-glitter-nzwgd07':
    '/assets/images/shop/nzwrap-import/nzwrap-red-diamond-glitter-nzwgd07.webp',
  'nzwrap-red-electro-metallic-nzwem12':
    '/assets/images/shop/nzwrap-import/nzwrap-red-electro-metallic-nzwem12.webp',
  'nzwrap-red-gloss-electro-nzwge10':
    '/assets/images/shop/nzwrap-import/nzwrap-red-gloss-electro-nzwge10.webp',
  'nzwrap-red-gloss-electro-pet-nzwge10p':
    '/assets/images/shop/nzwrap-import/nzwrap-red-gloss-electro-pet-nzwge10p.webp',
  'nzwrap-silver-chrome-gloss-nzwcg02':
    '/assets/images/shop/nzwrap-import/nzwrap-silver-chrome-gloss-nzwcg02.webp',
  'nzwrap-silver-diamond-glitter-nzwgd05':
    '/assets/images/shop/nzwrap-import/nzwrap-silver-diamond-glitter-nzwgd05.webp',
  'nzwrap-silver-super-gloss-candy-nzwgc02':
    '/assets/images/shop/nzwrap-import/nzwrap-silver-super-gloss-candy-nzwgc02.webp',
  'nzwrap-steel-grey-gloss-electro-nzwge06':
    '/assets/images/shop/nzwrap-import/nzwrap-steel-grey-gloss-electro-nzwge06.webp',
  'nzwrap-titanium-grey-electro-metallic-nzwem06':
    '/assets/images/shop/nzwrap-import/nzwrap-titanium-grey-electro-metallic-nzwem06.webp',
  'nzwrap-yellow-diamond-glitter-nzwgd03':
    '/assets/images/shop/nzwrap-import/nzwrap-yellow-diamond-glitter-nzwgd03.webp',
  'nzwrap-yellow-super-gloss-candy-nzwgc03':
    '/assets/images/shop/nzwrap-import/nzwrap-yellow-super-gloss-candy-nzwgc03.webp',
  // nzwrap-grey-diamond-glitter-nzwgd01 fora: a URL da geracao voltou 403 (era
  // a mais antiga do lote) e o arquivo nunca chegou. Com a chave aqui o card
  // mostraria imagem quebrada; sem ela, cai no placeholder. Regerar e reativar.
  // NZ Farol (8): pelicula de farol NZPPF + NZWrap. NZPJ6/7/8 sao as mesmas
  // cores dos NZPJ1/2/4 em outra medida, entao apontam pro mesmo arquivo.
  'nz-nzppf-headlight-light-black-nzpj1':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-light-black-nzpj1.webp',
  'nz-nzppf-headlight-dark-black-nzpj2':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-dark-black-nzpj2.webp',
  'nz-nzppf-headlight-eclipse-pro-nzpj3':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-eclipse-pro-nzpj3.webp',
  'nz-nzppf-headlight-light-gray-nzpj4':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-light-gray-nzpj4.webp',
  'nz-nzwrap-pelicula-de-farol-nzpj5':
    '/assets/images/shop/nz-farol/nz-nzwrap-pelicula-de-farol-nzpj5.webp',
  'nz-nzppf-headlight-light-black-nzpj6':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-light-black-nzpj1.webp',
  'nz-nzppf-headlight-dark-black-nzpj7':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-dark-black-nzpj2.webp',
  'nz-nzppf-headlight-light-gray-nzpj8':
    '/assets/images/shop/nz-farol/nz-nzppf-headlight-light-gray-nzpj4.webp',
  // NZ PPF (16): fotos ja existem em /assets/images/ como assets das paginas
  // da linha (flow_*, core_*, nzppf_prime_*, luxury_*). Flow e Core tem foto
  // por variante (clear/black × gloss/matte). Prime usa 3 heros da linha
  // (brilho/matte/black). Luxury reusa assets do hero da linha. Windshield e
  // Piano reusam seus heros correspondentes.
  'nz-nzppf-flow-clear-gloss-nzp01': '/assets/images/ppf/galeria/flow/nzppf-flow-clear-gloss-1-carro.jpg',
  'nz-nzppf-flow-clear-matte-nzp02': '/assets/images/ppf/galeria/flow/nzppf-flow-clear-matte-1-carro.jpg',
  'nz-nzppf-flow-black-gloss-nzp03': '/assets/images/ppf/galeria/flow/nzppf-flow-black-gloss-1-carro.jpg',
  'nz-nzppf-flow-black-matte-nzp04': '/assets/images/ppf/galeria/flow/nzppf-flow-black-matte-1-carro.jpg',
  'nz-nzppf-prime-clear-gloss-nzp05': '/assets/images/ppf/galeria/prime/nzppf-prime-clear-gloss-1-carro.jpg',
  'nz-nzppf-prime-clear-matte-nzp06': '/assets/images/ppf/galeria/prime/nzppf-prime-clear-matte-1-carro.jpg',
  'nz-nzppf-prime-black-gloss-nzp07': '/assets/images/ppf/galeria/prime/nzppf-prime-black-gloss-1-carro.jpg',
  'nz-nzppf-luxury-clear-gloss-nzp08': '/assets/images/ppf/galeria/luxury/nzppf-luxury-clear-gloss-1-carro.jpg',
  'nz-nzppf-luxury-clear-matte-nzp09': '/assets/images/ppf/galeria/luxury/nzppf-luxury-clear-matte-1-carro.jpg',
  'nz-nzppf-luxury-black-gloss-nzp10': '/assets/images/ppf/galeria/luxury/nzppf-luxury-black-gloss-1-carro.jpg',
  'nz-nzppf-core-clear-matte-nzp11': '/assets/images/ppf/galeria/core/nzppf-core-clear-matte-1-carro.jpg',
  'nz-nzppf-core-clear-gloss-nzp12': '/assets/images/ppf/galeria/core/nzppf-core-clear-gloss-1-carro.jpg',
  'nz-nzppf-core-black-gloss-nzp13': '/assets/images/ppf/galeria/core/nzppf-core-black-gloss-1-carro.jpg',
  'nz-nzppf-core-black-matte-nzp14': '/assets/images/ppf/galeria/core/nzppf-core-black-matte-1-carro.jpg',
  'nz-nzppf-windshield-nzp16': '/assets/images/nzppf_windshield_hero.png',
  'nz-ppf-black-piano-de-uma-bobina-84565478': '/assets/images/nzppf_black.png',
  // NZP010 e' o mesmo filme do NZP05 em 1,82 m — reusa o hero brilhante da Prime.
  'nz-nzppf-prime-clear-gloss-1-82-nzp010': '/assets/images/ppf/galeria/prime/nzppf-prime-clear-gloss-1-carro.jpg',
  // Kit cortado pra L200: picape brilhante da Core, unica foto de picape gloss.
  'nz-ppf-cortado-l200-ppfl200': '/assets/images/core_clear_gloss.png',
};

const ROLL_IMAGE_MAPS: ReadonlyArray<Record<string, string>> = [
  MCX_ROLL_IMAGES,
  M7_ROLL_IMAGES,
  SW_ROLL_IMAGES,
  ERP_ROLL_IMAGES,
];

/** Foto de rolo para o slug, se alguma linha tiver. */
export function rollImageFor(slug: string): string | undefined {
  for (const mapa of ROLL_IMAGE_MAPS) {
    const url = mapa[slug];
    if (url) return url;
  }
  return undefined;
}

/**
 * Fotos de veículo das cores SH Wrapping — as mesmas que a página
 * /wrap/sh-wrapping já mostrava e que a loja ignorava. Ordem fixa (SUV, sedan,
 * superesportivo, noite) para a galeria não embaralhar entre visitas.
 *
 * Aceita o slug cru (`paprika-orange`) ou o prefixado do ERP
 * (`sh-paprika-orange`), como `isReviewedSlug`.
 */
export function shVehiclePhotosFor(slug: string): string[] {
  const cru = slug.startsWith('sh-') ? slug.slice(3) : slug;
  const g = (SH_COLORS_ASSETS[slug] ?? SH_COLORS_ASSETS[cru])?.gallery;
  if (!g) return [];
  return [g.suv, g.sedan, g.supercar, g.night].filter((u): u is string => Boolean(u));
}

/** Retorna o placeholder correto pra lineKey (ou o default). */
export function genericImageForLine(lineKey: string | null | undefined): string {
  if (!lineKey) return GENERIC_IMAGE_DEFAULT;
  return GENERIC_IMAGE_BY_LINE[lineKey as LinhaErp] ?? GENERIC_IMAGE_DEFAULT;
}

/**
 * Slug revisado? Aceita raw (`paprika-orange`) ou prefixado (`sh-paprika-orange`,
 * `oracal-670-black-g`, etc). O adapter ERP e o `shopSlug()` do bundle estático
 * usam prefixo por linha, então a gente aceita os dois formatos.
 */
export function isReviewedSlug(slug: string): boolean {
  if (REVIEWED_SLUGS.has(slug)) return true;
  const PREFIXES = ['sh-', 'oracal-670-', 'oracal-651-'];
  for (const p of PREFIXES) {
    if (slug.startsWith(p) && REVIEWED_SLUGS.has(slug.slice(p.length))) return true;
  }
  return false;
}

// Meta tags por rota estática, espelhando os <SEO> definidos nas páginas React.
// Usado por api/render.ts para injetar title/description/OG no HTML servido —
// é o que crawlers sem JS (WhatsApp, Facebook, LinkedIn, Bing) enxergam.
// Se mudar um title numa página, atualize aqui também.

import { AVERY_NO_SITE, NZWRAP_PREMIUM_NO_SITE } from './lojaOcultos.js';

export interface RouteMeta {
  title: string;
  description: string;
  noindex?: boolean;
  /** URL absoluta da imagem de compartilhamento (og:image). Sem ela, vale a padrão. */
  image?: string;
}

export const routeMeta: Record<string, RouteMeta> = {
  '/': {
    title: 'O Melhor Envelopamento PPF e Adesivo Premium do Brasil',
    description: `A NZ Distribuidora oferece o portfólio definitivo em envelopamento: PPF, vinil automotivo premium, comunicação visual ${AVERY_NO_SITE ? 'Avery Dennison' : 'Metamark e Oracal'} e vinil decorativo SH Decor, Etherna Decor e Imprimax DecorMax.`,
  },
  '/loja': {
    title: 'Loja — Catálogo Completo NZ',
    description: 'Todo o portfólio NZ num só lugar: cores de envelopamento, padrões decorativos, vinil de comunicação visual e linhas PPF. Filtre por cor, acabamento e marca.',
  },
  '/ppf': {
    title: 'Envelopamento PPF Premium | Catálogo Completo',
    description: 'As melhores linhas de Envelopamento PPF do Brasil. Proteção veicular com regeneração térmica, hidrofobia e até 12 anos de garantia.',
  },
  '/ppf/luxury-gloss': {
    title: 'NZPPF Luxury Gloss — PPF 190μ com 12 Anos de Garantia',
    description: 'PPF TPU alifático com nano-revestimento japonês: +32% de brilho, regeneração térmica e autolimpeza. 190μ e 12 anos de garantia. Para instaladores exigentes.',
  },
  '/ppf/prime-gloss': {
    title: 'NZPPF Prime Gloss — PPF 190μ com 10 Anos de Garantia',
    description: 'PPF de TPU 100% virgem com revestimento nano-dúplex, regeneração térmica e repelência. 190μ e 10 anos de garantia para proteção de pintura premium.',
  },
  '/ppf/flow-gloss': {
    title: 'NZPPF Flow Gloss — Nova Formulação com 7 Anos de Garantia',
    description: 'Nova formulação G2: TPU técnico de 2ª geração com top coat nano-hidrofóbico, agora em 185μ. Mais corpo, mais proteção e 7 anos de garantia — a linha intermediária de performance da NZPPF.',
  },
  '/ppf/core-gloss': {
    title: 'NZPPF Core Gloss — PPF 175μ com 4 Anos de Garantia',
    description: 'PPF híbrido projetado para máxima rentabilidade do instalador. 175μ, 4 anos de garantia e o melhor custo-benefício da linha NZPPF.',
  },
  '/ppf/headlight': {
    title: 'NZ PPF Headlight — Película para Faróis com 10 Anos de Garantia',
    description: 'PPF para faróis com estabilização UV em 3 tonalidades. Personalize o farol sem comprometer a luminosidade. 10 anos de garantia NZPPF.',
  },
  '/ppf/windshield': {
    title: 'NZ PPF Windshield — Película de Proteção para Parabrisa 190μ',
    description: 'PPF de parabrisa com absorção de impacto, compatível com sensores e ADAS. 190μ e 2 anos de garantia. Proteção invisível para o vidro do seu carro.',
  },
  '/wrap/motos': {
    title: 'Ação Envelopamento de Moto — Cores com Condição Especial',
    description: 'Ação envelopamento de moto da NZ: cores com condição especial, material importado e 3 anos de garantia. Speed Wrapping, Oracal 670RA, SH e Metamark MCX.',
  },
  '/wrap': {
    title: 'Adesivo Automotivo Premium | Catálogo de Envelopamento',
    description: NZWRAP_PREMIUM_NO_SITE
      ? 'Encontre o melhor adesivo automotivo e vinil para envelopamento na NZ Distribuidora. Marcas líderes como Oracal e NZWrap com centenas de cores.'
      : 'Encontre o melhor adesivo automotivo e vinil para envelopamento na NZ Distribuidora. Marcas líderes como Oracal, SH Colors e Metamark com centenas de cores.',
  },
  '/wrap/nzwrap-premium': {
    title: 'NZWRAP Premium — Envelopamento PVC Alto Brilho',
    description: 'Linha proprietária NZWRAP Premium: PVC alto brilho com curadoria exclusiva de cores, 3 anos de garantia e suporte direto da NZ Distribuidora.',
  },
  '/wrap/sh-colors': {
    title: 'SH Wrapping Colors — Vinil de Envelopamento 180μ',
    description: 'PVC multidirecional anti-bolhas 180μ nas versões Gloss, Matte, Color Shift e Metallic. Catálogo completo SH Wrapping Colors na NZ Distribuidora.',
  },
  '/wrap/oracal-970ra': {
    title: 'ORACAL 970RA — Vinil Premium de Envelopamento',
    description: 'ORACAL 970RA com tecnologia RapidAir anti-bolhas: o vinil alemão premium para envelopamento automotivo completo. Distribuição oficial NZ.',
  },
  '/sign/oracal-651': {
    title: 'ORACAL 651 — Vinil para Recortes e Sinalização',
    description: 'ORACAL 651 com mais de 62 cores: vinil intermediário para recortes, sinalização e detalhes, 63μ e 6 anos de durabilidade. Pronta entrega NZ.',
  },
  '/wrap/oracal-670ra': {
    title: 'ORACAL 670RA — Vinil de Envelopamento RapidAir',
    description: 'ORACAL 670RA: evolução do 651 para envelopamento completo com tecnologia RapidAir anti-bolhas, 70μ em rolo de 1,52m. Distribuição oficial NZ.',
  },
  '/wrap/metamark-mcx': {
    title: 'MetaCast MCX — Envelopamento Cast Premium Metamark',
    description: 'MetaCast® MCX da Metamark: filme cast premium 100μ com adesivo MetaGlide®, 37 cores e garantia MetaSure™ de até 12 anos. Distribuição autorizada NZ.',
  },
  '/sign/metamark-7-series': {
    title: 'Metamark 7 Series — Vinil de Recorte 70μ com 92 Cores',
    description: 'Metamark 7 Series: vinil polimérico calandrado 70μ com adesivo Apex, reação ao fogo Classe B e 92 cores com Pantone® e CMYK publicados. Larguras de 380 a 1.600 mm.',
  },
  '/sign': {
    title: AVERY_NO_SITE ? 'NZSIGN — Comunicação Visual Avery Dennison' : 'NZSIGN — Metamark e Oracal 651',
    description: AVERY_NO_SITE
      ? 'Distribuição Avery Dennison para comunicação visual no Brasil. Vinis calandrados MPI, sobrelaminados DOL, ETCHMARK, refletivos e filmes para vidros.'
      : 'Distribuição Metamark MD-80 (impressão digital branca brilho e fosco, adesivo cinza blockout), vinil de recorte Metamark 7 Series e Oracal 651 em 62 cores. Vinis para comunicação visual profissional no Brasil, com garantia de fábrica.',
  },
  '/film': {
    title: 'NZFILM — Película Automotiva Nano Cerâmica e Carbono',
    description: 'NZFILM é a película para vidros da NZ: Prism Ceramic, nano cerâmica, e Carbon Sense, carbono. Tonalidades G5, G20 e G35, em rolo ou por metro.',
    image: 'https://www.nzgroup.com.br/assets/images/nzfilm/og-nzfilm.jpg',
  },
  '/decor': {
    title: 'NZDECOR — Envelopamento Decorativo Técnico | NZ Group',
    description: 'Vinil decorativo profissional: antibacteriano, antifúngico, resistente a chamas. SH Decor + Etherna Decor + Imprimax DecorMax + consultoria técnica.',
  },
  '/decor/sh': {
    title: 'Catálogo SH Decor — Vinil Decorativo | NZDECOR',
    description: 'Todos os padrões SH Decor: madeira, pedra, cimento, couro, tecido, sólido, piso e tijolo. Vinil autoadesivo atóxico, lavável, Bubble Free. Orçamento via NZDecor.',
  },
  '/decor/etherna': {
    title: 'Catálogo Etherna Decor — Vinil Adesivo Decorativo | NZDECOR',
    description: 'Todos os padrões Etherna Decor: madeiras, marmorizados, fórmicas, pedras, metais, tecidos e geométricos. Indústria nacional, Sistema Shield®, entrega rápida. Orçamento via NZDecor.',
  },
  '/decor/imprimax': {
    title: 'Catálogo Imprimax DecorMax — Vinil Adesivo Decorativo | NZDECOR',
    description: 'Todos os padrões Imprimax DecorMax: madeiras, mármores, pedras, fórmicas, tecidos, couros e piso vinílico. Indústria nacional, antimofo e antibacteriano, rolo 1,22 × 25 m. Distribuição NZDecor.',
  },
  '/sobre': {
    title: 'Sobre a NZ Group — Distribuidora de PPF e Envelopamento',
    description: 'Conheça a NZ Group: operação completa de distribuição com inteligência comercial, logística nacional e compromisso real com o crescimento dos parceiros.',
  },
  '/encontre-aplicador': {
    title: 'Encontre um Aplicador Credenciado de PPF e Envelopamento',
    description: 'A NZ encaminha um especialista que negocia com a rede credenciada por você. Mais de 500 aplicadores certificados no Brasil. Contato em até 2h úteis.',
  },
  '/blog': {
    title: 'Blog - Tudo sobre PPF e Envelopamento Premium',
    description: 'Fique por dentro das novidades, tutoriais de aplicação e vantagens do Envelopamento PPF e Vinil Automotivo com o Blog da NZ Distribuidora.',
  },
  '/registro-garantia': {
    title: 'Registro de Garantia NZPPF — Certificado Digital',
    description: 'Registre a garantia da sua película NZPPF: certificado com hash único e assinatura digital vinculada a placa e chassi. Proteção Elite validada em tempo real.',
  },
  '/validar-garantia': {
    title: 'Validar Certificado de Garantia NZPPF',
    description: 'Valide a autenticidade do seu certificado de garantia NZPPF em tempo real usando o código do certificado.',
  },
  '/contato': {
    title: 'Fale Conosco — Atendimento a Lojistas e Aplicadores',
    description: 'Fale com a NZ Distribuidora: WhatsApp comercial, e-mail e atendimento de segunda a sexta, 08h às 18h. Consultoria técnica para lojistas e aplicadores de PPF e envelopamento.',
  },
  '/privacidade': {
    title: 'Política de Privacidade',
    description: 'Como a NZ Distribuidora coleta, utiliza e protege os dados pessoais informados no site, em conformidade com a LGPD.',
  },
  '/termos': {
    title: 'Termos de Uso',
    description: 'Condições de uso do site da NZ Distribuidora: conteúdo, garantias, registro de produtos e responsabilidades.',
  },
  // Campanha: Coleção NZPPF 2026 · Os Clãs (lançamento 29/10/2026, 18h). Espelha o
  // SEO de src/pages/Colecao/colecaoConfig.ts (SEO_TITULO / SEO_DESCRICAO).
  '/colecao': {
    title: 'Coleção NZPPF 2026 · Os Clãs',
    description: 'Cinco camisetas pretas, cinco clãs. Conheça a Coleção NZPPF 2026, leia a lenda de cada estampa e entre na lista do lançamento: quinta, 29/10, às 18h.',
    image: 'https://www.nzgroup.com.br/assets/images/colecao-2026/fila-5-clas.webp',
  },
  // Campanha de evento: página de QR Code do estande, não deve ser indexada
  // (o brinde é para quem está no festival), mas precisa de OG para compartilhamento.
  '/interlagos': {
    title: 'Festival Interlagos 2026 — Brinde exclusivo NZ Group',
    description: 'A NZ Group está no Festival Interlagos, de 27 a 30 de agosto. Responda em menos de 1 minuto e desbloqueie um brinde exclusivo, enviado no seu endereço.',
    noindex: true,
  },
  // Rotas internas: servem o app normalmente, mas sinalizam noindex.
  '/admin': { title: 'Painel Administrativo', description: 'Área interna NZ.', noindex: true },
  '/login': { title: 'Login', description: 'Acesso ao painel NZ.', noindex: true },
  '/checkout': { title: 'Checkout', description: 'Pagamento do pedido na loja NZ.', noindex: true },
  '/painel': { title: 'Minha conta', description: 'Painel do cliente NZ.', noindex: true },
  '/carrinho': { title: 'Carrinho', description: 'Carrinho da loja NZ.', noindex: true },
  '/cadastro': { title: 'Cadastro', description: 'Cadastro no painel NZ.', noindex: true },
  '/recuperar-senha': { title: 'Recuperar senha', description: 'Redefinição de senha da conta NZ.', noindex: true },
  '/nova-senha': { title: 'Definir senha', description: 'Definição de senha da conta NZ.', noindex: true },
  '/ppf-promo': { title: 'NZPPF', description: 'Links NZPPF.', noindex: true },
  '/nzgroup-promo': { title: 'NZ Group', description: 'Links NZ Group.', noindex: true },
};

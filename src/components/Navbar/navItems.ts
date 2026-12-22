// Estrutura do menu MOBILE.
//
// Existe separado de propósito. O menu do desktop é uma fileira de logotipos
// com dropdowns posicionados — cada item tem tratamento visual próprio (alturas
// diferentes por marca, logo branco da Metamark, recorte da NZSIGN). Reaproveitar
// aquele markup dentro de um overlay foi exatamente o que deixou o menu do
// celular desconfigurado: logos de 80px empilhados, dropdowns virando duas
// colunas e a lista estourando a altura da tela.
//
// Aqui é o oposto: uma lista de texto, uma coluna, hierarquia por indentação.

import { AVERY_NO_SITE } from '../../lib/avery';
import { NZWRAP_PREMIUM_NO_SITE } from '../../lib/nzwrapPremium';

export interface NavItem {
  label: string;
  to: string;
  /** Sub-itens sempre visíveis — o menu é lista, não acordeão. */
  children?: { label: string; to: string; hint?: string }[];
  /** Casar a rota exata em vez de por prefixo (Home). */
  exact?: boolean;
}

/**
 * `contagens` vem de fora porque os catálogos decor são carregados no Navbar
 * e não vale importá-los aqui só para contar.
 */
export function buildNavItems(contagens: { shDecor: number; etherna: number; imprimax: number }): NavItem[] {
  return [
    { label: 'Home', to: '/', exact: true },
    { label: 'NZPPF', to: '/ppf' },
    {
      label: 'NZWRAP',
      to: '/wrap',
      children: [
        ...(NZWRAP_PREMIUM_NO_SITE ? [{ label: 'NZWrap Premium', to: '/wrap/nzwrap-premium' }] : []),
        { label: 'SH Wrapping', to: '/wrap/sh-colors' },
        { label: 'MetaCast MCX', to: '/wrap/metamark-mcx' },
        { label: 'Oracal 970RA', to: '/wrap/oracal-970ra' },
        { label: 'Oracal 670RA', to: '/wrap/oracal-670ra' },
        { label: 'Ação envelopamento de moto', to: '/wrap/motos' },
      ],
    },
    {
      label: 'NZSIGN',
      to: '/sign',
      children: [
        { label: AVERY_NO_SITE ? 'Metamark MD-80 · Avery Dennison' : 'Metamark MD-80', to: '/sign' },
        { label: 'Metamark 7 Series', to: '/sign/metamark-7-series' },
        { label: 'Oracal 651', to: '/sign/oracal-651' },
      ],
    },
    {
      label: 'NZDECOR',
      to: '/decor',
      children: [
        { label: 'SH Decor', to: '/decor/sh', hint: `${contagens.shDecor} padrões` },
        { label: 'Etherna', to: '/decor/etherna', hint: `${contagens.etherna} padrões` },
        { label: 'Imprimax DecorMax', to: '/decor/imprimax', hint: `${contagens.imprimax} padrões` },
      ],
    },
    {
      label: 'NZFILM',
      to: '/film',
      children: [
        { label: 'Prism Ceramic', to: '/film#prism' },
        { label: 'Carbon Sense', to: '/film#carbon' },
      ],
    },
    { label: 'Coleção NZPPF 2026', to: '/colecao' },
    { label: 'Empresa', to: '/sobre' },
    { label: 'Blog', to: '/blog' },
    { label: 'Encontre um aplicador', to: '/encontre-aplicador' },
    { label: 'Registro de garantia', to: '/registro-garantia' },
  ];
}

/**
 * Glifos de marca (SVG) dos providers de afiliado -- FONTE ÚNICA DE VERDADE
 * dos paths crus, consumida pelos DOIS sistemas de botão de afiliado do
 * projeto (ver topo de `remark-affiliate-card.mjs` pro porquê de não dar pra
 * compartilhar um componente `.astro` entre os dois):
 *
 * - `affiliateIconHast(provider)` -- nó hast pronto, usado pelo plugin
 *   remark (`remark-affiliate-card.mjs`), que já trabalha em hast cru.
 * - `affiliateIconHtml(provider)` -- a MESMA árvore serializada como string
 *   HTML, usado via `set:html` em `AffiliateButton.astro` (Astro não aceita
 *   nó hast direto no template).
 *
 * Fontes dos glifos (confirmadas, não inventadas):
 * - amazon: `@fortawesome/free-brands-svg-icons` (`faAmazon`) -- glifo
 *   "smile arrow" oficial, monocromático (kind 'flat', herda `currentColor`
 *   da cor de texto do botão).
 * - booking: pacote `simple-icons` (`bookingdotcom.svg`) -- glifo oficial,
 *   monocromático (kind 'flat').
 * - mercadolivre: favicon de PRODUÇÃO do próprio mercadolivre.com.br (CDN
 *   `http2.mlstatic.com`), multicolorido (navy/amarelo/branco fixos da
 *   marca -- kind 'badge', NÃO usa currentColor).
 * - kayak: a KAYAK não publica um glifo vetorial isolado (o logo deles é só
 *   wordmark, sem ícone solto nos repositórios de marca usuais). O
 *   app-icon/favicon REAL deles (confirmado baixando
 *   kayak.com/apple-touch-icon.png) é um "K" branco bold num quadrado
 *   arredondado laranja -- reconstruído aqui como `rect` + `path` (reprodução
 *   fiel do app-icon oficial, não um logo novo inventado). Vetorizado como
 *   path (não `<text>`) de propósito -- evita qualquer dúvida sobre como o
 *   serializer hast trata atributos de fonte (`font-family` etc).
 * - instagram: pacote `simple-icons` (`instagram.svg`, baixado direto de
 *   `cdn.jsdelivr.net/npm/simple-icons@latest/icons/instagram.svg` pra
 *   garantir o path exato, não digitado de memória) -- glifo oficial da
 *   câmera estilizada, monocromático (kind 'flat', herda `currentColor` da
 *   cor de texto do botão, igual amazon/booking). Cor de FUNDO do botão NÃO
 *   usa o gradiente oficial da marca (amarelo→laranja→rosa→roxo→azul) --
 *   ver comentário de contraste em `tokens.css` junto de `--instagram-pink`
 *   pro porquê (gradiente completo falha AA feio na faixa amarela).
 *
 * `kind`:
 * - 'flat' -- 1 path monocromático, pinta com a cor de texto do botão
 *   (injeta `fill: currentColor` automaticamente nos paths de topo).
 * - 'badge' -- mini-selo com paleta própria fixa da marca (não herda cor).
 */

const ICONS = {
  amazon: {
    kind: 'flat',
    viewBox: '0 0 448 512',
    shapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M257.7 162.7c-48.7 1.8-169.5 15.5-169.5 117.5 0 109.5 138.3 114 183.5 43.2 6.5 10.2 35.4 37.5 45.3 46.8l56.8-56s-32.3-25.3-32.3-52.8l0-147.1C341.5 89 317 32 229.2 32 141.2 32 94.5 87 94.5 136.3l73.5 6.8c16.3-49.5 54.2-49.5 54.2-49.5 40.7-.1 35.5 29.8 35.5 69.1zm0 86.8c0 80-84.2 68-84.2 17.2 0-47.2 50.5-56.7 84.2-57.8l0 40.6zM393.7 413c-7.7 10-70 67-174.5 67S34.7 408.5 10.2 379c-6.8-7.7 1-11.3 5.5-8.3 73.3 44.5 187.8 117.8 372.5 30.3 7.5-3.7 13.3 2 5.5 12zm39.8 2.2c-6.5 15.8-16 26.8-21.2 31-5.5 4.5-9.5 2.7-6.5-3.8s19.3-46.5 12.7-55c-6.5-8.3-37-4.3-48-3.2-10.8 1-13 2-14-.3-2.3-5.7 21.7-15.5 37.5-17.5 15.7-1.8 41-.8 46 5.7 3.7 5.1 0 27.1-6.5 43.1z',
        },
      },
    ],
  },
  booking: {
    kind: 'flat',
    viewBox: '0 0 24 24',
    shapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M8.575 6.563h2.658c2.108 0 3.473 1.15 3.473 2.898 0 1.15-.575 1.82-.91 2.108l-.287.263.335.192c.815.479 1.318 1.389 1.318 2.395 0 1.988-1.51 3.257-3.857 3.257H7.449V7.713c0-.623.503-1.126 1.126-1.15zm1.7 1.868c-.479.024-.694.264-.694.79v1.893h1.676c.958 0 1.294-.743 1.294-1.365 0-.815-.503-1.318-1.318-1.318zm-.096 4.36c-.407.071-.598.31-.598.79v2.251h1.868c.934 0 1.509-.55 1.509-1.533 0-.934-.599-1.509-1.51-1.509zm7.737 2.394c.743 0 1.341.599 1.341 1.342a1.34 1.34 0 0 1-1.341 1.341 1.355 1.355 0 0 1-1.341-1.341c0-.743.598-1.342 1.34-1.342z',
        },
      },
    ],
  },
  mercadolivre: {
    kind: 'badge',
    viewBox: '0 0 16.933 16.933',
    shapes: [
      {
        tag: 'g',
        attrs: { transform: 'scale(.13168)' },
        children: [
          {
            tag: 'g',
            attrs: { transform: 'translate(-37.295 20.094)scale(1.57694)' },
            children: [
              { tag: 'path', attrs: { fill: '#2d3277', d: 'M105.19 26.67C105.19 12 86.94 0 64.42 0S23.65 12 23.65 26.67v1.56c0 15.59 16 28.21 40.77 28.21 25 0 40.78-12.62 40.78-28.21z' } },
              { tag: 'path', attrs: { fill: '#ffd100', d: 'M103.63 26.65c0 13.85-17.55 25.08-39.2 25.08S25.22 40.5 25.22 26.65 42.77 1.57 64.43 1.57s39.2 11.23 39.2 25.08' } },
              { tag: 'path', attrs: { fill: '#fff', d: 'M51.41 18.74s-.41.45-.16.77c.62.79 2.53 1.24 4.46.81 1.15-.26 2.63-1.43 4.06-2.56a15.9 15.9 0 0 1 4.62-3 5.23 5.23 0 0 1 3.38-.09 10.1 10.1 0 0 1 3.07 1.79c2.69 2 13.47 11.43 15.34 13.06A93 93 0 0 1 103.41 24c-.78-4.83-3.72-9.25-8.18-12.87-6.22 2.61-13.81 4-21.23.34a20.8 20.8 0 0 0-8-1.82c-5.89.14-8.44 2.69-11.14 5.39z' } },
              { tag: 'path', attrs: { fill: '#fff', d: 'M85.74 30.59c-.13-.11-12.68-11.09-15.53-13.23a6.86 6.86 0 0 0-3.52-1.67 4.6 4.6 0 0 0-1.68.16 15.2 15.2 0 0 0-4.59 2.73c-1.59 1.27-3.09 2.46-4.48 2.77a7.24 7.24 0 0 1-4.94-.74 2.2 2.2 0 0 1-.82-.9 1.53 1.53 0 0 1 .42-1.64l3.47-3.75 1.22-1.2a23 23 0 0 0-3.16.71 13.5 13.5 0 0 1-3.68.69 35 35 0 0 1-3.76-.59 55.3 55.3 0 0 1-10-3.61c-4.93 3.67-8.22 8.25-9.17 13.3.71.19 1.85.53 2.33.64 11.14 2.47 14.61 5 15.24 5.56a3.69 3.69 0 0 1 5.79.34 4.25 4.25 0 0 1 2.66-.93 4.8 4.8 0 0 1 1.59.28 3.6 3.6 0 0 1 2.24 2 3.7 3.7 0 0 1 1.55-.33 4.7 4.7 0 0 1 1.86.41A4 4 0 0 1 61 36h.44a4.42 4.42 0 0 1 4.42 4.42 4.3 4.3 0 0 1-.53 2.09 7.1 7.1 0 0 0 3.84 1 2.43 2.43 0 0 0 1.79-.79c.11-.15.23-.34.12-.47l-3.17-3.45s-.52-.49-.35-.68.5.08.72.27c1.61 1.34 3.56 3.36 3.56 3.36s.16.27.88.4a3.22 3.22 0 0 0 2.49-.58 4 4 0 0 0 .55-.55 1.66 1.66 0 0 0-.13-2.02L72 34.85s-.53-.49-.35-.68.5.09.73.28c1.16 1 2.81 2.62 4.38 4.16a3 3 0 0 0 3.52-.12 2.53 2.53 0 0 0 1.31-2.3 2.65 2.65 0 0 0-.78-1.54l-5-5s-.53-.45-.35-.68.5.08.73.27c1.59 1.34 5.92 5.31 5.92 5.31a3.06 3.06 0 0 0 3.4-.07 2.3 2.3 0 0 0 1.12-1.8 2.69 2.69 0 0 0-.89-2.09' } },
              { tag: 'path', attrs: { fill: '#2d3277', d: 'M61.41 37a11.6 11.6 0 0 0-1.74.38c-.06 0 0-.35.12-.53s1.1-3.26-1.4-4.33a2.94 2.94 0 0 0-3.48.52c-.1.11-.15.1-.16 0a2.75 2.75 0 0 0-1.94-2.56A3.76 3.76 0 0 0 48.56 32a2.72 2.72 0 1 0-.81 2.32.11.11 0 0 1 0 .09A3.58 3.58 0 0 0 50 38.49a2.66 2.66 0 0 0 2.64-.4c.21-.16.25-.09.22.11-.1.63 0 2 1.92 2.76a2.47 2.47 0 0 0 2.86-.53c.24-.23.31-.19.32.15A3.44 3.44 0 1 0 61.41 37' } },
              { tag: 'path', attrs: { fill: '#fff', d: 'M86.22 29.28c-3.86-3.38-12.8-11.15-15.22-13a10.8 10.8 0 0 0-3.16-1.84 5.2 5.2 0 0 0-1.55-.24 6.5 6.5 0 0 0-2 .33 16 16 0 0 0-4.64 2.93l-.07.06c-1.41 1.12-2.86 2.27-4 2.52a6.5 6.5 0 0 1-1.46.16 3.74 3.74 0 0 1-2.75-.88c-.07-.09 0-.23.13-.43l3.5-3.66c2.66-2.66 5.18-5.18 11-5.31h.29a20.6 20.6 0 0 1 7.62 1.81 23.7 23.7 0 0 0 10.38 2.49 27.2 27.2 0 0 0 11.4-2.73c-.45-.38-.91-.74-1.38-1.09a25.15 25.15 0 0 1-10 2.27 22 22 0 0 1-9.71-2.34 21.9 21.9 0 0 0-8.3-2H66a14.38 14.38 0 0 0-9.45 3.35 19.2 19.2 0 0 0-4.72.86 13 13 0 0 1-3.32.64h-1.27a65.5 65.5 0 0 1-12-3.31c-.48.34-1 .7-1.41 1.06 5 2 11 3.62 13 3.74.53 0 1.1.1 1.66.1a13.8 13.8 0 0 0 3.75-.7c.73-.2 1.52-.42 2.36-.58-.22.22-.45.44-.67.67l-3.5 3.74a1.73 1.73 0 0 0-.43 1.91 2.44 2.44 0 0 0 .91 1 7.23 7.23 0 0 0 3.67.93 6.7 6.7 0 0 0 1.42-.15c1.45-.32 3-1.53 4.58-2.81a15.3 15.3 0 0 1 4.5-2.7 5.5 5.5 0 0 1 1.26-.17h.32a6.8 6.8 0 0 1 3.41 1.63c2.83 2.13 15.39 13.11 15.51 13.22a2.44 2.44 0 0 1 .76 1.85 2 2 0 0 1-1 1.6 3 3 0 0 1-1.64.51 2.7 2.7 0 0 1-1.46-.42s-4.35-4-5.93-5.31a1.3 1.3 0 0 0-.74-.39.4.4 0 0 0-.33.15c-.25.31 0 .73.35 1l5 5.06a2.27 2.27 0 0 1 .69 1.36 2.3 2.3 0 0 1-1.19 2.08 3.23 3.23 0 0 1-1.78.59 2.5 2.5 0 0 1-1.43-.44l-.72-.71c-1.32-1.29-2.68-2.63-3.68-3.46a1.28 1.28 0 0 0-.75-.39.4.4 0 0 0-.31.13c-.12.13-.2.35.09.73a1.6 1.6 0 0 0 .25.28l3.67 4.12a1.42 1.42 0 0 1 .08 1.76l-.13.17a3 3 0 0 1-.34.32 2.9 2.9 0 0 1-1.79.57 2.6 2.6 0 0 1-.5 0 1.35 1.35 0 0 1-.72-.3c-.2-.21-2-2.1-3.57-3.37a1.3 1.3 0 0 0-.72-.38.45.45 0 0 0-.33.14c-.3.34.15.83.35 1l3.12 3.45a.7.7 0 0 1-.11.21c-.12.16-.5.54-1.63.68a3 3 0 0 1-.42 0 7.2 7.2 0 0 1-3.06-.9 4.56 4.56 0 0 0 .45-2 4.68 4.68 0 0 0-4.67-4.67h-.16a4.15 4.15 0 0 0-2.37-4.38 4.8 4.8 0 0 0-2-.43 4 4 0 0 0-1.43.25 4 4 0 0 0-2.29-1.94 5.2 5.2 0 0 0-1.65-.28 4.4 4.4 0 0 0-2.61.84 3.91 3.91 0 0 0-5.85-.33c-1-.75-4.84-3.2-15.18-5.55-.5-.11-1.65-.44-2.35-.65a16 16 0 0 0-.27 1.7l2.29.54c10.56 2.34 14 4.78 14.63 5.24a4.2 4.2 0 0 0-.3 1.52 4 4 0 0 0 4 4 4.4 4.4 0 0 0 .72-.06 4.63 4.63 0 0 0 3 3.45 3.8 3.8 0 0 0 2.31.16 4.1 4.1 0 0 0 2.45 2.29 4.2 4.2 0 0 0 1.56.32 3.6 3.6 0 0 0 1.21-.21 4.66 4.66 0 0 0 7.65 1.48 8.8 8.8 0 0 0 4 1.17 6 6 0 0 0 .6 0 3.62 3.62 0 0 0 2.6-1.4 2 2 0 0 0 .16-.27 4.5 4.5 0 0 0 1.27.2 4.23 4.23 0 0 0 2.57-.92 3.5 3.5 0 0 0 1.51-2.19 4 4 0 0 0 .86.09 4.76 4.76 0 0 0 2.63-.86 3.77 3.77 0 0 0 1.88-3.37 5 5 0 0 0 .87.09 4.5 4.5 0 0 0 2.45-.76 3.58 3.58 0 0 0 1.71-2.78 3.76 3.76 0 0 0-.54-2.24 100 100 0 0 1 16.29-5.1c0-.57-.13-1.14-.23-1.69a93.4 93.4 0 0 0-17.21 5.57M61.41 43.62a3.17 3.17 0 0 1-3.19-3c0-.15 0-.54-.35-.54a.64.64 0 0 0-.39.2 2.2 2.2 0 0 1-1.56.71 2.7 2.7 0 0 1-1-.22c-1.82-.74-1.85-2-1.78-2.49a.45.45 0 0 0-.06-.38l-.11-.1h-.12a.53.53 0 0 0-.31.12 2.67 2.67 0 0 1-1.55.55 2.4 2.4 0 0 1-.86-.16A3.34 3.34 0 0 1 48 34.39a.35.35 0 0 0-.1-.32l-.17-.14-.16.16a2.49 2.49 0 1 1 .75-2.09l.08.67.37-.57a3.65 3.65 0 0 1 2.89-1.58 3.4 3.4 0 0 1 1.08.17A2.51 2.51 0 0 1 54.51 33c0 .32.25.34.3.34a.43.43 0 0 0 .29-.15 2.5 2.5 0 0 1 1.83-.77 3.4 3.4 0 0 1 1.37.31c2.34 1 1.28 4 1.27 4-.21.49-.21.71 0 .83l.09.05h.07a2 2 0 0 0 .45-.12 4 4 0 0 1 1.25-.28 3.24 3.24 0 0 1 3.2 3.2 3.2 3.2 0 0 1-3.22 3.21' } },
            ],
          },
        ],
      },
    ],
  },
  kayak: {
    kind: 'badge',
    viewBox: '0 0 24 24',
    shapes: [
      { tag: 'rect', attrs: { width: '24', height: '24', rx: '5', fill: '#ff690f' } },
      {
        tag: 'path',
        attrs: {
          fill: '#ffffff',
          // "K" bold reto (3 sub-paths: tronco + braço superior + braço
          // inferior) -- reprodução do app-icon/favicon real do KAYAK, não
          // um `<text>` (evita qualquer ambiguidade de atributo de fonte no
          // serializer hast, ver doc no topo do arquivo).
          d: 'M4,3 L8,3 L8,21 L4,21 Z M7.22,11.46 L19.72,0.96 L22.28,4.04 L9.78,14.54 Z M9.79,9.47 L22.29,19.97 L19.71,23.03 L7.21,12.53 Z',
        },
      },
    ],
  },
  instagram: {
    kind: 'flat',
    viewBox: '0 0 24 24',
    shapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
        },
      },
    ],
  },
};

export const AFFILIATE_ICON_PROVIDERS = Object.freeze(Object.keys(ICONS));

function withFlatFill(shape, kind) {
  if (kind !== 'flat' || shape.tag !== 'path' || shape.attrs.fill) return shape;
  return { ...shape, attrs: { ...shape.attrs, fill: 'currentColor' } };
}

function shapeToHast(shape, kind) {
  const s = withFlatFill(shape, kind);
  return {
    type: 'element',
    tagName: s.tag,
    properties: { ...s.attrs },
    children: (s.children ?? []).map((child) => shapeToHast(child, kind)),
  };
}

/** Nó hast pronto (usado por `remark-affiliate-card.mjs`), ou `null` se o
 *  provider não tiver glifo cadastrado. */
export function affiliateIconHast(provider) {
  const meta = ICONS[provider];
  if (!meta) return null;
  return {
    type: 'element',
    tagName: 'svg',
    properties: {
      viewBox: meta.viewBox,
      className: ['affiliate-icon', `affiliate-icon--${meta.kind}`],
      ariaHidden: 'true',
      focusable: 'false',
    },
    children: meta.shapes.map((shape) => shapeToHast(shape, meta.kind)),
  };
}

function escapeAttr(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function shapeToHtml(shape, kind) {
  const s = withFlatFill(shape, kind);
  const attrStr = Object.entries(s.attrs)
    .map(([key, value]) => ` ${key}="${escapeAttr(value)}"`)
    .join('');
  const inner = (s.children ?? []).map((child) => shapeToHtml(child, kind)).join('');
  return `<${s.tag}${attrStr}>${inner}</${s.tag}>`;
}

/** String HTML (mesma árvore de `affiliateIconHast`), usada via `set:html`
 *  em `AffiliateButton.astro` -- Astro não aceita nó hast direto no
 *  template. Retorna string vazia se o provider não tiver glifo cadastrado. */
export function affiliateIconHtml(provider) {
  const meta = ICONS[provider];
  if (!meta) return '';
  const inner = meta.shapes.map((shape) => shapeToHtml(shape, meta.kind)).join('');
  return `<svg viewBox="${meta.viewBox}" class="affiliate-icon affiliate-icon--${meta.kind}" aria-hidden="true" focusable="false">${inner}</svg>`;
}

/**
 * Mapa fixo de links rastreados (slug -> destino real). Usado por
 * `functions/ir/[slug].ts` pra decidir pra onde redirecionar -- o destino
 * NUNCA vem de query string do visitante (evitaria abrir um open-redirect:
 * alguém montando `/ir/x?to=https://site-malicioso.com` e usando o domínio
 * do Guia de Urubici como disfarce). Só slugs cadastrados aqui existem.
 *
 * `label` é só pra exibição no painel de cliques (`/admin`), não afeta o
 * redirect. Ao fechar uma nova parceria/destaque, adiciona uma entrada aqui
 * e troca o botão correspondente no `.md` do artigo pra apontar pra
 * `/ir/<slug>`.
 */
export interface ClickLink {
  label: string;
  url: string;
}

export const CLICK_LINKS: Record<string, ClickLink> = {
  'montes-cardapio': {
    label: 'Restaurante Montês — Cardápio',
    url: 'https://www.instagram.com/montesrestaurante/',
  },
  'montes-mapa': {
    label: 'Restaurante Montês — Mapa',
    url: 'https://www.google.com/maps/search/?api=1&query=Restaurante+Montes+Rua+Policarpo+de+Souza+Costa+1+Urubici+SC',
  },
  'casa-negra-cardapio': {
    label: 'Casa Negra Trutaria — Cardápio',
    url: 'https://www.casanegratrutaria.com.br/',
  },
  'casa-negra-mapa': {
    label: 'Casa Negra Trutaria — Mapa',
    url: 'https://www.google.com/maps/search/?api=1&query=Casa+Negra+Trutaria+Av+Adolfo+Konder+351+Urubici+SC',
  },
};

export function resolveClickLink(slug: string): ClickLink | null {
  return CLICK_LINKS[slug] ?? null;
}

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

  // Onde Ficar -- diferente do Onde Comer: TODAS as pousadas ganham botão
  // (site/Instagram + Mapa), não só as parceiras confirmadas. Decisão do
  // usuário em 2026-12-02: aqui o contador serve pra levantar dado de
  // interesse em TODAS antes de negociar destaque com qualquer uma, em vez
  // de só provar tráfego de quem já é parceiro. Ver nota em
  // project_modelo_monetizacao_site.md (memória).
  'urubici-park-hotel-site': {
    label: 'Urubici Park Hotel — Instagram',
    url: 'https://www.instagram.com/urubiciparkhotel/',
  },
  'urubici-park-hotel-mapa': {
    label: 'Urubici Park Hotel — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Urubici+Park+Hotel+Av+Adolfo+Konder+2278+Urubici+SC',
  },
  'flor-de-tuna-site': {
    label: 'Pousada Flor de Tuna — Instagram',
    url: 'https://www.instagram.com/pousadaflordetuna/',
  },
  'flor-de-tuna-mapa': {
    label: 'Pousada Flor de Tuna — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Pousada+Flor+de+Tuna+Av+Adolfo+Konder+2038+Urubici+SC',
  },
  'serra-bela-site': {
    label: 'Serra Bela Hospedaria Rural — Instagram',
    url: 'https://www.instagram.com/serrabela',
  },
  'serra-bela-mapa': {
    label: 'Serra Bela Hospedaria Rural — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Serra+Bela+Hospedaria+Rural+SC-370+km+79.7+Urubici+SC',
  },
  'lago-da-colina-site': {
    label: 'Pousada Lago da Colina — Site',
    url: 'http://www.lagodacolina.com.br/',
  },
  'lago-da-colina-mapa': {
    label: 'Pousada Lago da Colina — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Pousada+Lago+da+Colina+Estrada+da+Jararaca+Vacas+Gordas+Urubici+SC',
  },
  'jardim-do-buda-site': {
    label: 'Pousada Jardim do Buda — Instagram',
    url: 'https://www.instagram.com/jardimdobudasuitesechales/',
  },
  'jardim-do-buda-mapa': {
    label: 'Pousada Jardim do Buda — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Pousada+Jardim+do+Buda+Estrada+Geral+Rio+Capoeiras+Urubici+SC',
  },
  'estalagem-corvo-branco-site': {
    label: 'Estalagem Corvo Branco — Instagram',
    url: 'https://www.instagram.com/estalagemcorvobranco/',
  },
  'estalagem-corvo-branco-mapa': {
    label: 'Estalagem Corvo Branco — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Estalagem+Corvo+Branco+Estrada+Geral+Santa+Tereza+Urubici+SC',
  },
  'eco-invernador-site': {
    label: 'Eco Pousada Invernador — Site',
    url: 'https://ecopousadainvernador.com.br/',
  },
  'eco-invernador-mapa': {
    label: 'Eco Pousada Invernador — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Eco+Pousada+Invernador+Rua+Geral+do+Invernador+Aguas+Brancas+Urubici+SC',
  },
  'la-mansarda-site': {
    label: 'La Mansarda Hotel — Instagram',
    url: 'https://www.instagram.com/la_mansarda_hotel/',
  },
  'la-mansarda-mapa': {
    label: 'La Mansarda Hotel — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=La+Mansarda+Hotel+SC-110+km+363+Serra+do+Panelao+Urubici+SC',
  },
  'fogo-eterno-site': {
    label: 'Fogo Eterno — Pousada de Altitude — Instagram',
    url: 'https://www.instagram.com/fogoeternopousada/',
  },
  'fogo-eterno-mapa': {
    label: 'Fogo Eterno — Pousada de Altitude — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Fogo+Eterno+Pousada+de+Altitude+SC-110+km+392+Vacas+Gordas+Urubici+SC',
  },
  'pedra-preta-site': {
    label: 'Pousada Pedra Preta — Instagram',
    url: 'https://www.instagram.com/pousadapedrapretaurubici/',
  },
  'pedra-preta-mapa': {
    label: 'Pousada Pedra Preta — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Pousada+Pedra+Preta+SC-110+km+393+Vacas+Gordas+Urubici+SC',
  },
  'zion-bubble-site': {
    label: 'Zion Bubble Glamping — Instagram',
    url: 'https://www.instagram.com/zionbubble/',
  },
  'zion-bubble-mapa': {
    label: 'Zion Bubble Glamping — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Zion+Bubble+Glamping+SC-110+km+393+Urubici+SC',
  },
  'terras-do-sul-site': {
    label: 'Terras do Sul Hostel e Camping — Instagram',
    url: 'https://www.instagram.com/refugioterrasdosul/',
  },
  'terras-do-sul-mapa': {
    label: 'Terras do Sul Hostel e Camping — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Terras+do+Sul+Hostel+Camping+Estrada+Geral+Rio+do+Bispo+Urubici+SC',
  },
  'vo-vicente-site': {
    label: 'Vô Vicente — Instagram',
    url: 'https://www.instagram.com/restaurantevovicente/?hl=pt-br',
  },
  'vo-vicente-mapa': {
    label: 'Vô Vicente — Localização',
    url: 'https://maps.app.goo.gl/1dx6smNJ7vTTZncF8',
  },

  // Chalés A-Frame -- benta-rosa não tem "-site" porque o botão 1 vai
  // direto pro Booking.com (fora do /ir/, pra não quebrar o LinkSwap da
  // Stay22 -- ver nota em click-links.ts acima sobre Amazon/Kayak/Booking).
  'hope-valley-site': {
    label: 'Hope Valley Chalés — Instagram',
    url: 'https://www.instagram.com/hopevalleyurubici/',
  },
  'hope-valley-mapa': {
    label: 'Hope Valley Chalés — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Hope+Valley+Chales+Santa+Tereza+Estrada+do+Corvo+Branco+Urubici+SC',
  },
  'benta-rosa-mapa': {
    label: 'Benta Rosa Chalés de Luxo — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Benta+Rosa+Chales+de+Luxo+Estrada+Geral+do+Morro+da+Igreja+Vacariano+Urubici+SC',
  },
  'avencal-afr-site': {
    label: 'Cabanas do Avencal — Instagram',
    url: 'https://www.instagram.com/cabanasdoavencal/',
  },
  'avencal-afr-mapa': {
    label: 'Cabanas do Avencal — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Cabanas+do+Avencal+Estrada+Geral+Rio+Capoeiras+Urubici+SC',
  },
  'montanha-site': {
    label: 'Cabana da Montanha — Instagram',
    url: 'https://www.instagram.com/cabanadamontanha_urubici/',
  },
  'montanha-mapa': {
    label: 'Cabana da Montanha — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Cabana+da+Montanha+Mundo+Novo+Urubici+SC',
  },
  'luar-serra-site': {
    label: 'Chalé Luar da Serra — Site Oficial',
    url: 'https://www.vempraserra.com.br/',
  },
  'luar-serra-mapa': {
    label: 'Chalé Luar da Serra — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Chale+Luar+da+Serra+Rua+Jose+Rabelo+Flores+Aguas+Brancas+Urubici+SC',
  },

  // Glamping -- velha-montanha e orion não têm "-site" porque o botão 1 vai
  // direto pro Booking.com (fora do /ir/, mesma regra Stay22 do Benta Rosa).
  'vale-corujas-site': {
    label: 'Vale das Corujas — Site Oficial',
    url: 'https://valedascorujas.com.br/',
  },
  'vale-corujas-mapa': {
    label: 'Vale das Corujas — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Vale+das+Corujas+Urubici+SC',
  },
  'velha-montanha-mapa': {
    label: 'Refúgio Velha Montanha — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Refugio+Velha+Montanha+Mundo+Novo+Urubici+SC',
  },
  'le-refuge-site': {
    label: 'Le Refuge Urubici — Site Oficial',
    url: 'https://www.lerefugeurubici.com.br/',
  },
  'le-refuge-mapa': {
    label: 'Le Refuge Urubici — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Le+Refuge+Urubici+Estrada+Geral+dos+Bitus+6+Morro+da+Igreja+Urubici+SC',
  },
  'orion-mapa': {
    label: 'Orion Glamping — Localização',
    url: 'https://www.google.com/maps/search/?api=1&query=Orion+Glamping+Estrada+Geral+Santa+Tereza+Lote+6+Morro+da+Igreja+Urubici+SC',
  },
};

export function resolveClickLink(slug: string): ClickLink | null {
  return CLICK_LINKS[slug] ?? null;
}

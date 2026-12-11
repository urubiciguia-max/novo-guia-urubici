/**
 * Slugs reservados pelas 4 hub pages de categoria (guia-pratico.astro,
 * o-que-fazer.astro, onde-comer-urubici.astro, onde-ficar.astro).
 *
 * Por decisao de produto, cada silo pode ter exatamente 1 post publicado e,
 * quando isso acontece, a URL do silo passa a renderizar o artigo INTEIRO
 * direto (ver src/components/PostArticle.astro) -- SEM precisar de uma
 * segunda rota pro post. Isso significa que um post nunca deve usar um
 * desses 4 slugs como `legacySlug`/nome de arquivo em src/content/posts/,
 * senao colide com a rota estatica do hub.
 *
 * `src/pages/[...slug].astro` (catch-all de post individual) IMPORTA esta
 * lista e EXCLUI esses slugs do `getStaticPaths()` -- e a causa raiz do bug
 * original: o Astro prioriza rota estatica sobre `[...slug]` SEM avisar
 * nada quando os slugs colidem, so sobrescreve o arquivo no disco em
 * silencio (confirmado rodando `npm run build` e inspecionando `dist/`).
 *
 * Lista fica so AQUI (fonte unica) -- se adicionar um 5o hub de categoria
 * no futuro, atualiza este array e nada mais precisa mudar em
 * `[...slug].astro`.
 */
export const RESERVED_HUB_SLUGS = [
  'o-que-fazer',
  'guia-pratico',
  'onde-comer-urubici',
  'onde-ficar',
] as const;

/**
 * Slugs de ARQUIVO de conteudo (src/content/posts/<slug>.md) cujo post e
 * renderizado por uma hub page, mas cujo nome de arquivo NAO é igual ao
 * slug da rota do hub em `RESERVED_HUB_SLUGS`.
 *
 * Caso real: `onde-ficar-urubici.md` (legacySlug `onde-ficar`, a URL
 * original do WP) e o unico post do silo "Onde Ficar" -- quem renderiza ele
 * e `src/pages/onde-ficar.astro` (que filtra por TAG, nao por slug de
 * arquivo). Como o nome do arquivo e `onde-ficar-urubici` (diferente de
 * `onde-ficar`), ele NAO caia no filtro de `RESERVED_HUB_SLUGS` -- e
 * `[...slug].astro` gerava uma SEGUNDA rota em `/onde-ficar-urubici` com o
 * MESMO conteudo de `/onde-ficar`, cada uma se autodeclarando
 * `<link rel="canonical">` de si mesma (conteudo duplicado real pro Google).
 *
 * Por isso esses slugs de ARQUIVO entram aqui, numa lista separada de
 * `RESERVED_HUB_SLUGS` (que sao slugs de ROTA) -- pra nao misturar os dois
 * contratos. `src/pages/[...slug].astro` exclui ambas as listas do
 * `getStaticPaths()`.
 *
 * NAO renomeia o arquivo pra `onde-ficar.md` de proposito: isso quebraria a
 * convencao de `legacySlug` == nome do arquivo usada no resto do projeto.
 */
export const LEGACY_HUB_POST_SLUGS = ['onde-ficar-urubici'] as const;

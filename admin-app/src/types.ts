/**
 * Tipos da collection `posts`, espelhando `src/content/config.ts` (fonte de
 * verdade do schema -- ler lá antes de mudar aqui).
 *
 * Duas diferenças deliberadas em relação ao schema do Astro, documentadas
 * em `.agents/notes/jurandir.md`:
 *
 * 1. `cover`: no Astro usa o helper `image()` (pipeline de build, não existe
 *    fora do Astro). Aqui é só a string do caminho relativo gravado no
 *    frontmatter (ex: "./foto.jpg") -- a SPA não processa a imagem, só grava
 *    o path.
 * 2. `pubDate` / `updatedDate`: no Astro é `z.coerce.date()` (vira `Date` em
 *    build-time). Aqui ficam como `string` ("YYYY-MM-DD", o formato que o
 *    Decap já grava e que `date_format` em config.yml usa) -- o client lê e
 *    escreve texto YAML, nunca deveria carregar um `Date` nativo, porque ao
 *    serializar de volta isso reformata a data (ganha hora/timezone) e gera
 *    diff desnecessário no commit. A validação de formato é feita em
 *    `schema.ts` com um regex, não com coerção de tipo.
 */

export const CATEGORIES = ['Geral', 'Guia Prático', 'O Que Fazer', 'Onde Comer', 'Onde Ficar'] as const;
export type Category = (typeof CATEGORIES)[number];

export const AFFILIATE_PROVIDERS = ['amazon', 'booking', 'rentcars', 'mercadolivre', 'outro', 'kayak'] as const;
export type AffiliateProvider = (typeof AFFILIATE_PROVIDERS)[number];

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AffiliateLink {
  label: string;
  url: string;
  provider: AffiliateProvider;
}

/** Shape completo do frontmatter de um post -- usado em create/update. */
export interface PostFrontmatter {
  title: string;
  /** Opcional -- quando ausente, `title` alimenta <title>/og/twitter também. Ver schema.ts. */
  seoTitle?: string;
  description: string;
  /** "YYYY-MM-DD" */
  pubDate: string;
  /** "YYYY-MM-DD", opcional */
  updatedDate?: string;
  tags: string[];
  /** Caminho relativo gravado no frontmatter, ex: "./foto.jpg". */
  cover?: string;
  coverAlt?: string;
  /** Crédito/legenda da foto, ex: "Foto: João Silva/Unsplash". */
  coverCredit?: string;
  draft: boolean;
  author: string;
  category: Category;
  faq?: FaqItem[];
  /** Texto da caixa verde de CTA no final do artigo, acima do FAQ. Vazio/ausente cai pro texto padrão (ver `CtaComentarios.astro`). */
  ctaComentarios?: string;
  affiliates?: AffiliateLink[];
  relatedSlugs?: string[];
  legacySlug: string;
}

/**
 * Projeção leve de um post pra Dashboard (stats) e tabela de Artigos --
 * é o que `listPosts()` devolve. Não inclui `body` nem `faq`/`affiliates`
 * (a tabela/dashboard não precisa, e carregar tudo só pra listar seria
 * desperdício de payload).
 */
export interface PostListItem {
  /** Nome do arquivo sem `.md` -- é o `legacySlug`, por convenção do projeto. */
  slug: string;
  title: string;
  category: Category | null;
  author: string | null;
  pubDate: string | null;
  updatedDate?: string | null;
  draft: boolean;
  legacySlug: string | null;
  /** SHA do blob no git -- mesmo valor que `getPost`/update/delete esperam. */
  sha: string;
  /**
   * `false` quando o frontmatter do arquivo não passou na validação Zod
   * (arquivo escrito à mão, migração antiga, bug). A listagem NUNCA quebra
   * por causa de um post malformado -- ele aparece com `valid: false` e
   * `validationErrors`, pra UI avisar o editor em vez de derrubar o
   * dashboard inteiro. Ver decisão em `.agents/notes/jurandir.md`.
   */
  valid: boolean;
  validationErrors?: string[];
}

/** Retorno de `getPost()` -- post completo pronto pra edição. */
export interface PostRecord {
  slug: string;
  frontmatter: PostFrontmatter;
  body: string;
  /** SHA do blob -- obrigatório em `updatePost`/`deletePost` (otimistic lock). */
  sha: string;
  /** `false` quando o frontmatter não bateu com o schema -- post ainda é editável, mas a UI deve avisar antes de salvar. */
  valid: boolean;
  validationErrors?: string[];
}

export interface WriteResult {
  /** Novo SHA do blob, pra guardar e usar no próximo update. */
  sha: string;
  /** SHA do commit criado. */
  commitSha: string;
}

/**
 * Retorno de `renamePost()` -- igual `WriteResult` (sha/commitSha do post no
 * path NOVO), mais `coverPath` quando a capa foi copiada/renomeada junto
 * (ver `GitHubPostsClient.renamePost`). A UI usa `coverPath` pra atualizar o
 * campo `cover` do form sem precisar recarregar o post inteiro. Ausente
 * (`undefined`) quando o post não tinha capa ou a capa não seguia a
 * convenção de nome esperada (nesse caso ela não foi tocada).
 */
export interface RenamePostResult extends WriteResult {
  coverPath?: string;
}

/**
 * Tipos da collection `pages`, espelhando o bloco `pages` em
 * `src/content/config.ts` (fonte de verdade do schema).
 *
 * Bem mais enxuto que `PostFrontmatter` de proposito: pagina institucional
 * (sobre-nos, contato, politica-de-privacidade, termos-de-uso) nao tem
 * pubDate/tags/category/author/affiliates/legacySlug -- lista fechada
 * de 4 arquivos, sem publicacao agendada nem SEO de blog (ver spec do
 * Carlito, aprovada pelo dono do site).
 *
 * `faq` (opcional, 2026-12-22): o form da web (`pageForm.ts`) NAO tem campo
 * de edicao pra isso -- existe aqui so pra `recordToPageFormState`/
 * `pageFormStateToFrontmatter` conseguirem CARREGAR e DEVOLVER o valor
 * original sem perda. Sem isso, salvar `/sobre-nos` pelo admin (so pra
 * editar titulo/descricao) apagaria silenciosamente o FAQ do arquivo --
 * bug real encontrado ao adicionar `faq` em `pages` (ver PR do mesmo dia).
 */
export interface PageFrontmatter {
  /** Vira o <title> da aba E o <h1> da pagina -- unificado, sem `heading` separado. */
  title: string;
  description: string;
  faq?: FaqItem[];
}

/**
 * Projeção leve de uma página pra tabela "Páginas" do painel -- é o que
 * `listPages()` devolve. Mesmo padrão de `PostListItem`: nunca quebra a
 * listagem por causa de um arquivo malformado, entra com `valid: false`.
 */
export interface PageListItem {
  /** Nome do arquivo sem `.md` -- é o slug da URL (`/sobre-nos`, `/contato`, etc). */
  slug: string;
  title: string;
  description: string;
  /** SHA do blob no git -- mesmo valor que `getPage`/`updatePage` esperam. */
  sha: string;
  valid: boolean;
  validationErrors?: string[];
}

/** Retorno de `getPage()` -- página completa pronta pra edição. */
export interface PageRecord {
  slug: string;
  frontmatter: PageFrontmatter;
  body: string;
  /** SHA do blob -- obrigatório em `updatePage` (optimistic lock). */
  sha: string;
  valid: boolean;
  validationErrors?: string[];
}

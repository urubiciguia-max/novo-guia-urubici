import type { Env } from '../env.js';
import { resolveClickLink } from '../click-links.js';
import { buildClickKey } from '../kv-keys.js';

/**
 * `GET /ir/:slug` -- redireciona pro destino real cadastrado em
 * `click-links.ts` e incrementa o contador do slug no `CLICKS_KV` antes de
 * responder. Slug desconhecido -> 404 (nunca redireciona pra lugar
 * nenhum, nunca aceita destino vindo do visitante).
 *
 * Incremento é "ler, somar 1, escrever" -- sem transação atômica (KV não
 * tem). Em pico de cliques simultâneos no MESMO slug (cenário raro pra um
 * site deste porte) uma contagem pode se perder; aceitável aqui porque o
 * contador serve de argumento de venda aproximado ("uns 40 cliques esse
 * mês"), não de billing/cobrança exata.
 */
export async function handleTrackClick(env: Env, slug: string): Promise<Response> {
  const link = resolveClickLink(slug);
  if (!link) {
    return new Response('Link não encontrado.', { status: 404 });
  }

  const key = buildClickKey(slug);
  const current = await env.CLICKS_KV.get(key);
  const count = current ? parseInt(current, 10) || 0 : 0;
  await env.CLICKS_KV.put(key, String(count + 1));

  return Response.redirect(link.url, 302);
}

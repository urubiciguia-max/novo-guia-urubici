import type { Env } from '../env.js';
import { extractBearerToken, verifyAdminToken } from '../auth.js';
import { GITHUB_OWNER, GITHUB_REPO } from '../github-repo.js';
import { parseClickKey } from '../kv-keys.js';
import { CLICK_LINKS } from '../click-links.js';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

export interface ClickCount {
  slug: string;
  label: string;
  url: string;
  count: number;
}

/**
 * `GET /api/admin/clicks` -- contador de cada link rastreado (`/ir/:slug`),
 * pro painel de cliques do admin-app. Mesma auth de `/api/admin/comments`
 * (token do dono com push no repo -- ver `auth.ts`).
 *
 * Lista TODOS os slugs cadastrados em `CLICK_LINKS` (não só os que já têm
 * clique registrado no KV), pra um link novo aparecer com "0 cliques" em
 * vez de sumir da lista até o primeiro clique chegar.
 */
export async function handleListClicks(request: Request, env: Env): Promise<Response> {
  const token = extractBearerToken(request.headers.get('authorization'));
  if (!token) return jsonResponse({ error: 'Token de autorização ausente.' }, 401);

  const auth = await verifyAdminToken(token, GITHUB_OWNER, GITHUB_REPO);
  if (!auth.ok) return jsonResponse({ error: auth.reason }, auth.status);

  const counts = new Map<string, number>();
  const list = await env.CLICKS_KV.list({ prefix: 'click:' });
  for (const entry of list.keys) {
    const slug = parseClickKey(entry.name);
    if (!slug) continue;
    const raw = await env.CLICKS_KV.get(entry.name);
    counts.set(slug, raw ? parseInt(raw, 10) || 0 : 0);
  }

  const items: ClickCount[] = Object.entries(CLICK_LINKS)
    .map(([slug, link]) => ({ slug, label: link.label, url: link.url, count: counts.get(slug) ?? 0 }))
    .sort((a, b) => b.count - a.count);

  return jsonResponse({ clicks: items });
}

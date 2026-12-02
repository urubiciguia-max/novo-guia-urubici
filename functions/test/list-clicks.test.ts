import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { handleListClicks } from '../_lib/handlers/list-clicks.js';
import { FakeKv } from './helpers/fakeKv.js';
import type { Env } from '../_lib/env.js';
import { CLICK_LINKS } from '../_lib/click-links.js';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

function makeRequest(authHeader?: string): Request {
  const headers: Record<string, string> = {};
  if (authHeader) headers.authorization = authHeader;
  return new Request('https://guiadeurubici.com.br/api/admin/clicks', { headers });
}

function makeEnv(): { env: Env; kv: FakeKv } {
  const kv = new FakeKv();
  return { env: { COMMENTS_KV: new FakeKv() as unknown as KVNamespace, CLICKS_KV: kv as unknown as KVNamespace }, kv };
}

describe('handleListClicks', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('401 sem Authorization', async () => {
    const { env } = makeEnv();
    const res = await handleListClicks(makeRequest(), env);
    expect(res.status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('403 quando o token não tem permissão de escrita', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ permissions: { push: false } }));
    const { env } = makeEnv();
    const res = await handleListClicks(makeRequest('Bearer token-leitura'), env);
    expect(res.status).toBe(403);
  });

  it('lista todos os slugs cadastrados, mesmo os que ainda não têm clique (count 0)', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ permissions: { push: true } }));
    const { env } = makeEnv();
    const res = await handleListClicks(makeRequest('Bearer token-ok'), env);
    expect(res.status).toBe(200);
    const body = (await res.json()) as { clicks: { slug: string; count: number }[] };
    expect(body.clicks).toHaveLength(Object.keys(CLICK_LINKS).length);
    expect(body.clicks.every((c) => c.count === 0)).toBe(true);
  });

  it('reflete os cliques já registrados no KV, ordenado do maior pro menor', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse({ permissions: { push: true } }));
    const { env, kv } = makeEnv();
    await kv.put('click:montes-cardapio', '5');
    await kv.put('click:casa-negra-mapa', '12');

    const res = await handleListClicks(makeRequest('Bearer token-ok'), env);
    const body = (await res.json()) as { clicks: { slug: string; count: number }[] };

    expect(body.clicks[0]).toMatchObject({ slug: 'casa-negra-mapa', count: 12 });
    expect(body.clicks[1]).toMatchObject({ slug: 'montes-cardapio', count: 5 });
  });
});

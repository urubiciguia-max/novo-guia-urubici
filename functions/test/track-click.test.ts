import { describe, expect, it } from 'vitest';
import { handleTrackClick } from '../_lib/handlers/track-click.js';
import { FakeKv } from './helpers/fakeKv.js';
import type { Env } from '../_lib/env.js';

function makeEnv(): { env: Env; kv: FakeKv } {
  const kv = new FakeKv();
  return { env: { COMMENTS_KV: new FakeKv() as unknown as KVNamespace, CLICKS_KV: kv as unknown as KVNamespace }, kv };
}

describe('handleTrackClick', () => {
  it('404 pra slug não cadastrado em CLICK_LINKS', async () => {
    const { env } = makeEnv();
    const res = await handleTrackClick(env, 'slug-que-nao-existe');
    expect(res.status).toBe(404);
  });

  it('redireciona (302) pro destino real de um slug cadastrado', async () => {
    const { env } = makeEnv();
    const res = await handleTrackClick(env, 'montes-cardapio');
    expect(res.status).toBe(302);
    expect(res.headers.get('location')).toBe('https://www.instagram.com/montesrestaurante/');
  });

  it('incrementa o contador no KV a cada clique', async () => {
    const { env, kv } = makeEnv();
    await handleTrackClick(env, 'montes-cardapio');
    await handleTrackClick(env, 'montes-cardapio');
    await handleTrackClick(env, 'montes-cardapio');
    expect(await kv.get('click:montes-cardapio')).toBe('3');
  });

  it('contadores de slugs diferentes não se misturam', async () => {
    const { env, kv } = makeEnv();
    await handleTrackClick(env, 'montes-cardapio');
    await handleTrackClick(env, 'montes-mapa');
    await handleTrackClick(env, 'montes-mapa');
    expect(await kv.get('click:montes-cardapio')).toBe('1');
    expect(await kv.get('click:montes-mapa')).toBe('2');
  });
});

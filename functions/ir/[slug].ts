import type { Env } from '../_lib/env.js';
import { handleTrackClick } from '../_lib/handlers/track-click.js';

/** Rota: `GET /ir/:slug` -- link de saída rastreado. Ver `handleTrackClick`. */
export const onRequestGet: PagesFunction<Env> = (context) => handleTrackClick(context.env, String(context.params.slug));

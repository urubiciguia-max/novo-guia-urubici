import type { Env } from '../../_lib/env.js';
import { handleListClicks } from '../../_lib/handlers/list-clicks.js';

/** Rota: `GET /api/admin/clicks` -- exige `Authorization: Bearer <token>`. Ver `handleListClicks`. */
export const onRequestGet: PagesFunction<Env> = (context) => handleListClicks(context.request, context.env);

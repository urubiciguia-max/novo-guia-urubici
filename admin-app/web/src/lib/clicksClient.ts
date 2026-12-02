import { SITE_URL } from './env';

/**
 * Client pro contador de cliques -- mesmo padrão de `commentsClient.ts`:
 * fala com a Cloudflare Pages Function do próprio site (`/api/admin/clicks`,
 * ver `functions/_lib/handlers/list-clicks.ts`), não com a API do GitHub.
 * Reusa o MESMO token OAuth já guardado em `lib/session.ts`.
 */
export interface ClickCount {
  slug: string;
  label: string;
  url: string;
  count: number;
}

export class ClicksApiError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
    this.name = 'ClicksApiError';
  }
}

async function safeJsonError(res: Response): Promise<string | null> {
  try {
    const body = (await res.json()) as { error?: string };
    return body?.error ?? null;
  } catch {
    return null;
  }
}

export async function listClicks(token: string): Promise<ClickCount[]> {
  let res: Response;
  try {
    res = await fetch(`${SITE_URL}/api/admin/clicks`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    throw new ClicksApiError(0, 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.');
  }

  if (res.status === 401) {
    throw new ClicksApiError(401, 'Sua sessão expirou ou o token perdeu acesso. Entre novamente.');
  }
  if (res.status === 403) {
    throw new ClicksApiError(403, 'Seu token não tem permissão de escrita no repositório.');
  }
  if (!res.ok) {
    throw new ClicksApiError(res.status, (await safeJsonError(res)) ?? 'Não foi possível carregar os cliques.');
  }

  const data = (await res.json()) as { clicks: ClickCount[] };
  return data.clicks;
}

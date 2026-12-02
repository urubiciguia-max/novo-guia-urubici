import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from '../auth/AuthContext';
import { loadToken } from '../lib/session';
import { listClicks, ClicksApiError, type ClickCount } from '../lib/clicksClient';

interface ClicksState {
  items: ClickCount[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const ClicksContext = createContext<ClicksState | null>(null);

/** Equivalente de `CommentsProvider` pro contador de cliques (ver lá o porquê de não usar `AuthContext.client`). */
export function ClicksProvider({ children }: { children: ReactNode }) {
  const { status, handleUnauthorized } = useAuth();
  const [items, setItems] = useState<ClickCount[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const token = loadToken();
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const list = await listClicks(token);
      setItems(list);
    } catch (err) {
      if (err instanceof ClicksApiError && err.status === 401) {
        handleUnauthorized();
      } else {
        setError(err instanceof Error ? err.message : 'Erro desconhecido ao carregar os cliques.');
      }
    } finally {
      setLoading(false);
    }
  }, [handleUnauthorized]);

  useEffect(() => {
    if (status === 'logged-in') {
      void refresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refresh já é estável, só precisa reagir à sessão.
  }, [status]);

  const value = useMemo<ClicksState>(() => ({ items, loading, error, refresh }), [items, loading, error, refresh]);

  return <ClicksContext.Provider value={value}>{children}</ClicksContext.Provider>;
}

export function useClicks(): ClicksState {
  const ctx = useContext(ClicksContext);
  if (!ctx) throw new Error('useClicks precisa estar dentro de <ClicksProvider>.');
  return ctx;
}

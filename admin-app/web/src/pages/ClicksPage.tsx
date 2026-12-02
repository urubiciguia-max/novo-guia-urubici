import { useClicks } from '../data/ClicksContext';
import { Spinner } from '../components/Spinner';
import { ErrorBanner } from '../components/ErrorBanner';
import { EmptyState } from '../components/EmptyState';

/**
 * Contador de cliques dos links rastreados (`/ir/:slug`, ver
 * `functions/_lib/click-links.ts` pra cadastrar um link novo). Serve de
 * argumento de venda: mostrar pro dono do estabelecimento quantos cliques
 * o card dele recebeu no artigo antes de fechar parceria/destaque pago.
 *
 * Só leitura -- nenhuma ação aqui, diferente da fila de comentários.
 */
export function ClicksPage() {
  const { items, loading, error } = useClicks();
  const total = items.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="page">
      <div className="page-header card">
        <div>
          <h1>Cliques</h1>
          <p className="page-header__count">
            {total === 0 ? 'Nenhum clique registrado ainda' : total === 1 ? '1 clique no total' : `${total} cliques no total`}
          </p>
        </div>
      </div>

      {error ? (
        <ErrorBanner message={error} />
      ) : loading ? (
        <Spinner label="Carregando cliques…" />
      ) : items.length === 0 ? (
        <EmptyState title="Nenhum link cadastrado" description="Ainda não há links rastreados em click-links.ts." />
      ) : (
        <div className="table-wrap card">
          <table className="posts-table">
            <thead>
              <tr>
                <th scope="col">Link</th>
                <th scope="col">Destino</th>
                <th scope="col">Cliques</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.slug}>
                  <td>
                    <p className="posts-table__title">{item.label}</p>
                    <p className="posts-table__slug">/ir/{item.slug}</p>
                  </td>
                  <td>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="link-under">
                      {item.url}
                    </a>
                  </td>
                  <td>{item.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

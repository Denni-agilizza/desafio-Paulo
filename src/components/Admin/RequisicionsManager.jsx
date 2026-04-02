import { useEffect, useState } from 'react';

function getStatusMeta(status) {
  const value = String(status || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  if (value.includes('aprov')) {
    return { className: 'aprovada', label: 'Aprovada' };
  }

  if (value.includes('recus')) {
    return { className: 'recusada', label: 'Recusada' };
  }

  return { className: 'pendente', label: 'Pendente' };
}

function formatDate(dateString) {
  const date = new Date(dateString);

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

export default function RequisicionsManager() {
  const [requisicoes, setRequisicoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchRequisicoes();
  }, []);

  async function fetchRequisicoes() {
    try {
      setLoading(true);

      const response = await fetch('/api/admin/requisicoes');

      if (!response.ok) {
        throw new Error('Erro ao carregar requisicoes');
      }

      setRequisicoes(await response.json());
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      const response = await fetch(`/api/admin/requisicoes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.error || 'Erro ao atualizar requisicao');
      }

      setMessage({ type: 'success', text: 'Requisicao atualizada com sucesso' });
      await fetchRequisicoes();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  }

  return (
    <div className="manager-container">
      {message.text && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="manager-list">
        <h3>Visualizacao de requisicoes</h3>

        {loading ? (
          <div className="loading">Carregando requisicoes...</div>
        ) : requisicoes.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma requisicao registrada.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Equipamento</th>
                  <th>Usuario</th>
                  <th>E-mail</th>
                  <th>Setor</th>
                  <th>Justificativa</th>
                  <th>Data</th>
                  <th>Status</th>
                  <th>Acoes</th>
                </tr>
              </thead>
              <tbody>
                {requisicoes.map((requisicao, index) => {
                  const status = getStatusMeta(requisicao.status);

                  return (
                    <tr key={requisicao.id} className={index % 2 === 0 ? 'even' : 'odd'}>
                      <td className="col-id">{requisicao.id}</td>
                      <td>
                        <strong>{requisicao.tipo}</strong>
                        <div>{requisicao.modelo}</div>
                      </td>
                      <td>{requisicao.usuario_nome}</td>
                      <td>{requisicao.usuario_email || '-'}</td>
                      <td>{requisicao.usuario_setor || '-'}</td>
                      <td>{requisicao.justificativa || '-'}</td>
                      <td>{formatDate(requisicao.requisitado_em)}</td>
                      <td>
                        <span className={`badge badge-${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="actions">
                        {status.className === 'pendente' ? (
                          <>
                            <button
                              className="btn-icon btn-success"
                              onClick={() => handleStatusChange(requisicao.id, 'aprovada')}
                              type="button"
                            >
                              Aprovar
                            </button>
                            <button
                              className="btn-icon btn-danger"
                              onClick={() => handleStatusChange(requisicao.id, 'recusada')}
                              type="button"
                            >
                              Recusar
                            </button>
                          </>
                        ) : (
                          <span>-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

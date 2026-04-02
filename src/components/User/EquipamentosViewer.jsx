import { useEffect, useState } from 'react';

function getStatusMeta(status) {
  const value = String(status || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  if (value.includes('indispon')) {
    return { className: 'indisponivel', label: 'Indisponivel' };
  }

  if (value.includes('manut')) {
    return { className: 'manutencao', label: 'Em manutencao' };
  }

  return { className: 'disponivel', label: 'Disponivel' };
}

export default function EquipamentosViewer({ onRequestEquipment, selectedEquipamentoId }) {
  const [equipamentos, setEquipamentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtro, setFiltro] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError('');

        const [equipamentosResponse, categoriasResponse] = await Promise.all([
          fetch('/api/usuario/equipamentos'),
          fetch('/api/admin/categorias')
        ]);

        if (!equipamentosResponse.ok || !categoriasResponse.ok) {
          throw new Error('Erro ao carregar equipamentos');
        }

        const [equipamentosData, categoriasData] = await Promise.all([
          equipamentosResponse.json(),
          categoriasResponse.json()
        ]);

        setEquipamentos(equipamentosData);
        setCategorias(categoriasData);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const equipamentosFiltrados = equipamentos.filter((equipamento) => {
    const termo = filtro.trim().toLowerCase();
    const matchFiltro =
      !termo ||
      equipamento.tipo.toLowerCase().includes(termo) ||
      equipamento.modelo.toLowerCase().includes(termo) ||
      String(equipamento.id).includes(termo);
    const matchCategoria =
      !categoriaFiltro || equipamento.categoria_id === Number(categoriaFiltro);

    return matchFiltro && matchCategoria;
  });

  return (
    <section className="table-panel">
      <div className="panel-header">
        <h3>Equipamentos disponiveis</h3>
        <p>Selecione um item na tabela para abrir a requisicao.</p>
      </div>

      <div className="table-toolbar">
        <input
          className="filter-input"
          onChange={(event) => setFiltro(event.target.value)}
          placeholder="Buscar por ID, tipo ou modelo"
          type="text"
          value={filtro}
        />

        <select
          className="filter-select"
          onChange={(event) => setCategoriaFiltro(event.target.value)}
          value={categoriaFiltro}
        >
          <option value="">Todas as categorias</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="message message-error">{error}</div>}

      {loading ? (
        <div className="loading">Carregando equipamentos...</div>
      ) : equipamentosFiltrados.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum equipamento disponivel encontrado.</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Categoria</th>
                <th>Tipo</th>
                <th>Modelo</th>
                <th>Colaborador</th>
                <th>Descricao</th>
                <th>Status</th>
                <th>Acao</th>
              </tr>
            </thead>
            <tbody>
              {equipamentosFiltrados.map((equipamento, index) => {
                const status = getStatusMeta(equipamento.status);
                const isSelected = String(equipamento.id) === selectedEquipamentoId;

                return (
                  <tr
                    key={equipamento.id}
                    className={`${index % 2 === 0 ? 'even' : 'odd'} ${isSelected ? 'row-selected' : ''}`}
                  >
                    <td className="col-id">{equipamento.id}</td>
                    <td>{equipamento.categoria_nome}</td>
                    <td className="col-tipo">{equipamento.tipo}</td>
                    <td>{equipamento.modelo}</td>
                    <td>{equipamento.responsavel || '-'}</td>
                    <td>{equipamento.descricao || '-'}</td>
                    <td>
                      <span className={`badge badge-${status.className}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="table-action-cell">
                      <button
                        className="btn btn-primary"
                        onClick={() => onRequestEquipment?.(equipamento.id)}
                        type="button"
                      >
                        Requisitar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

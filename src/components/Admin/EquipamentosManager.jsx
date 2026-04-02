import { useEffect, useState } from 'react';

const STATUS_OPTIONS = [
  { value: 'dispon\u00edvel', label: 'Disponivel' },
  { value: 'indispon\u00edvel', label: 'Indisponivel' },
  { value: 'manuten\u00e7\u00e3o', label: 'Em manutencao' }
];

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

export default function EquipamentosManager() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    categoria_id: '',
    tipo: '',
    modelo: '',
    descricao: '',
    responsavel: '',
    status: 'dispon\u00edvel'
  });

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);

      const [categoriasResponse, equipamentosResponse] = await Promise.all([
        fetch('/api/admin/categorias'),
        fetch('/api/admin/equipamentos')
      ]);

      if (!categoriasResponse.ok || !equipamentosResponse.ok) {
        throw new Error('Erro ao carregar os produtos');
      }

      const [categoriasData, equipamentosData] = await Promise.all([
        categoriasResponse.json(),
        equipamentosResponse.json()
      ]);

      setCategorias(categoriasData);
      setEquipamentos(equipamentosData);
    } catch (fetchError) {
      setMessage({ type: 'error', text: fetchError.message });
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function resetForm() {
    setFormData({
      categoria_id: '',
      tipo: '',
      modelo: '',
      descricao: '',
      responsavel: '',
      status: 'dispon\u00edvel'
    });
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage({ type: '', text: '' });

    if (!formData.categoria_id || !formData.tipo.trim() || !formData.modelo.trim()) {
      setMessage({
        type: 'error',
        text: 'Categoria, tipo e modelo sao obrigatorios'
      });
      return;
    }

    try {
      const isEditing = editingId !== null;
      const response = await fetch(
        isEditing ? `/api/admin/equipamentos/${editingId}` : '/api/admin/equipamentos',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            categoria_id: Number(formData.categoria_id),
            tipo: formData.tipo.trim(),
            modelo: formData.modelo.trim(),
            descricao: formData.descricao.trim(),
            responsavel: formData.responsavel.trim(),
            status: formData.status
          })
        }
      );

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.error || 'Erro ao salvar o produto');
      }

      setMessage({
        type: 'success',
        text: isEditing ? 'Produto atualizado com sucesso' : 'Produto adicionado com sucesso'
      });
      resetForm();
      await fetchData();
    } catch (submitError) {
      setMessage({ type: 'error', text: submitError.message });
    }
  }

  function handleEdit(equipamento) {
    setFormData({
      categoria_id: String(equipamento.categoria_id),
      tipo: equipamento.tipo,
      modelo: equipamento.modelo,
      descricao: equipamento.descricao || '',
      responsavel: equipamento.responsavel || '',
      status: equipamento.status
    });
    setEditingId(equipamento.id);
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Deseja realmente excluir este produto?');
    if (!confirmed) return;

    try {
      const response = await fetch(`/api/admin/equipamentos/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.error || 'Erro ao excluir o produto');
      }

      setMessage({ type: 'success', text: 'Produto excluido com sucesso' });

      if (editingId === id) {
        resetForm();
      }

      await fetchData();
    } catch (deleteError) {
      setMessage({ type: 'error', text: deleteError.message });
    }
  }

  return (
    <div className="manager-container">
      {message.text && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      <form className="manager-form" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Editar produto' : 'Adicionar produto'}</h3>

        <select
          name="categoria_id"
          onChange={handleChange}
          required
          value={formData.categoria_id}
        >
          <option value="">Selecione uma categoria</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </option>
          ))}
        </select>

        <input
          name="tipo"
          onChange={handleChange}
          placeholder="Tipo do produto"
          required
          type="text"
          value={formData.tipo}
        />

        <input
          name="modelo"
          onChange={handleChange}
          placeholder="Modelo ou marca"
          required
          type="text"
          value={formData.modelo}
        />

        <textarea
          name="descricao"
          onChange={handleChange}
          placeholder="Descricao"
          rows="3"
          value={formData.descricao}
        />

        <input
          name="responsavel"
          onChange={handleChange}
          placeholder="Colaborador"
          type="text"
          value={formData.responsavel}
        />

        <select
          name="status"
          onChange={handleChange}
          value={formData.status}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>

        <div className="form-actions">
          <button className="btn btn-primary" type="submit">
            {editingId ? 'Salvar alteracoes' : 'Adicionar produto'}
          </button>
          {editingId !== null && (
            <button className="btn btn-secondary" onClick={resetForm} type="button">
              Cancelar edicao
            </button>
          )}
        </div>
      </form>

      <div className="manager-list">
        <h3>Produtos cadastrados</h3>

        {loading ? (
          <div className="loading">Carregando produtos...</div>
        ) : equipamentos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum produto cadastrado.</p>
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
                  <th>Acoes</th>
                </tr>
              </thead>
              <tbody>
                {equipamentos.map((equipamento, index) => {
                  const status = getStatusMeta(equipamento.status);

                  return (
                    <tr key={equipamento.id} className={index % 2 === 0 ? 'even' : 'odd'}>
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
                      <td className="actions">
                        <button className="btn-icon" onClick={() => handleEdit(equipamento)} type="button">
                          Editar
                        </button>
                        <button className="btn-icon btn-danger" onClick={() => handleDelete(equipamento.id)} type="button">
                          Excluir
                        </button>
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

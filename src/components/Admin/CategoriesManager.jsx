import { useState, useEffect } from 'react';

export default function CategoriesManager() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({ nome: '', descricao: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategorias();
  }, []);

  async function fetchCategorias() {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/categorias');
      if (!response.ok) throw new Error('Erro ao carregar categorias');
      const data = await response.json();
      setCategorias(data);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.nome.trim()) {
      setMessage({ type: 'error', text: 'Nome é obrigatório' });
      return;
    }

    try {
      const url = editingId 
        ? `/api/admin/categorias/${editingId}`
        : '/api/admin/categorias';
      
      const method = editingId ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Erro ao salvar categoria');
      
      setMessage({ type: 'success', text: editingId ? 'Categoria atualizada!' : 'Categoria criada!' });
      setFormData({ nome: '', descricao: '' });
      setEditingId(null);
      fetchCategorias();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  }

  async function handleDelete(id) {
    if (!confirm('Tem certeza que quer deletar esta categoria?')) return;
    
    try {
      const response = await fetch(`/api/admin/categorias/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Erro ao deletar categoria');
      
      setMessage({ type: 'success', text: 'Categoria deletada!' });
      fetchCategorias();
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  }

  function handleEdit(categoria) {
    setFormData({ nome: categoria.nome, descricao: categoria.descricao });
    setEditingId(categoria.id);
  }

  function handleCancel() {
    setFormData({ nome: '', descricao: '' });
    setEditingId(null);
  }

  return (
    <div className="manager-container">
      {message.text && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      <form className="manager-form" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Editar Categoria' : 'Nova Categoria'}</h3>
        
        <input
          type="text"
          name="nome"
          placeholder="Nome da categoria"
          value={formData.nome}
          onChange={handleChange}
          required
        />

        <textarea
          name="descricao"
          placeholder="Descrição (opcional)"
          value={formData.descricao}
          onChange={handleChange}
          rows="3"
        />

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? '✏️ Atualizar' : '➕ Criar'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              ❌ Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="manager-list">
        <h3>Categorias Existentes</h3>
        {loading ? (
          <p>Carregando...</p>
        ) : categorias.length === 0 ? (
          <p>Nenhuma categoria criada</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Descrição</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map((cat, idx) => (
                <tr key={cat.id} className={idx % 2 === 0 ? 'even' : 'odd'}>
                  <td>{cat.id}</td>
                  <td>{cat.nome}</td>
                  <td>{cat.descricao || '-'}</td>
                  <td className="actions">
                    <button className="btn-icon" onClick={() => handleEdit(cat)} title="Editar">
                      ✏️
                    </button>
                    <button className="btn-icon" onClick={() => handleDelete(cat.id)} title="Deletar">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

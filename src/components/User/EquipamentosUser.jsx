import { useState, useEffect } from 'react';

export default function EquipamentosUser() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [formData, setFormData] = useState({
    tipo: '',
    modelo: '',
    colaborador: '',
    setor: ''
  });
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    carregarEquipamentos();
  }, []);

  const carregarEquipamentos = async () => {
    try {
      const response = await fetch('/api/admin/equipamentos');
      const data = await response.json();
      setEquipamentos(data);
    } catch (err) {
      console.error('Erro ao carregar equipamentos:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setMensagem('');

    if (!formData.tipo || !formData.modelo || !formData.colaborador || !formData.setor) {
      setErro('❌ Todos os campos são obrigatórios');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/admin/equipamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tipo: formData.tipo,
          modelo: formData.modelo,
          colaborador: formData.colaborador,
          setor: formData.setor,
          status: 'disponível'
        })
      });

      if (response.ok) {
        setMensagem('✅ Equipamento adicionado com sucesso!');
        setFormData({ tipo: '', modelo: '', colaborador: '', setor: '' });
        carregarEquipamentos();
      } else {
        setErro('❌ Erro ao adicionar equipamento');
      }
    } catch (err) {
      setErro('❌ Erro de conexão');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-content">
      <div className="container-grid">
        <div className="form-section">
          <h2>➕ Adicionar Novo Equipamento</h2>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="tipo">Tipo *</label>
              <select
                id="tipo"
                name="tipo"
                value={formData.tipo}
                onChange={handleInputChange}
                disabled={loading}
              >
                <option value="">Selecione um tipo...</option>
                <option value="Computador">💻 Computador</option>
                <option value="Notebook">📕 Notebook</option>
                <option value="Monitor">🖥️ Monitor</option>
                <option value="Mouse">🖱️ Mouse</option>
                <option value="Teclado">⌨️ Teclado</option>
                <option value="Impressora">🖨️ Impressora</option>
                <option value="Scanner">📠 Scanner</option>
                <option value="Headset">🎧 Headset</option>
                <option value="Webcam">📹 Webcam</option>
                <option value="Outro">📦 Outro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="modelo">Modelo / Marca *</label>
              <input
                id="modelo"
                type="text"
                name="modelo"
                value={formData.modelo}
                onChange={handleInputChange}
                placeholder="Ex: Dell Inspiron 15, Logitech MX Keys"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="colaborador">Colaborador *</label>
              <input
                id="colaborador"
                type="text"
                name="colaborador"
                value={formData.colaborador}
                onChange={handleInputChange}
                placeholder="Nome completo"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="setor">Setor *</label>
              <select
                id="setor"
                name="setor"
                value={formData.setor}
                onChange={handleInputChange}
                disabled={loading}
              >
                <option value="">Selecione um setor...</option>
                <option value="RH">👥 RH</option>
                <option value="Comercial">💼 Comercial</option>
                <option value="TI">🔧 TI</option>
                <option value="Financeiro">💰 Financeiro</option>
                <option value="Marketing">📢 Marketing</option>
                <option value="Operacional">⚙️ Operacional</option>
                <option value="Diretoria">👔 Diretoria</option>
              </select>
            </div>

            {erro && <div className="error-message" style={{ color: '#ff6b6b', marginBottom: '1rem' }}>{erro}</div>}
            {mensagem && <div className="error-message" style={{ color: '#4caf50', marginBottom: '1rem' }}>{mensagem}</div>}

            <button 
              type="submit" 
              className="btn-submit"
              disabled={loading}
            >
              {loading ? '⏳ Adicionando...' : '✅ Adicionar Equipamento'}
            </button>
          </form>
        </div>

        <div className="table-section">
          <h2>📋 Equipamentos Cadastrados</h2>
          <div style={{ overflowX: 'auto' }}>
            {equipamentos.length === 0 ? (
              <div className="empty-state">
                <p>Nenhum equipamento cadastrado ainda</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tipo</th>
                    <th>Modelo</th>
                    <th>Colaborador</th>
                    <th>Setor</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {equipamentos.map((eq, index) => (
                    <tr key={eq.id} className={index % 2 === 0 ? 'even' : 'odd'}>
                      <td className="col-id">{eq.id}</td>
                      <td>{eq.tipo}</td>
                      <td>{eq.modelo}</td>
                      <td>{eq.colaborador}</td>
                      <td><span className="col-setor">{eq.setor}</span></td>
                      <td>
                        <span className={`badge badge-${eq.status}`}>
                          {eq.status === 'disponível' ? '✅ Disponível' : 
                           eq.status === 'indisponível' ? '❌ Indisponível' : 
                           '🔧 Manutenção'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

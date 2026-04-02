import { useState, useEffect } from 'react';
import Form from './Form';
import Table from './Table';

export default function App() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Carregar equipamentos ao montar o componente
  useEffect(() => {
    fetchEquipamentos();
  }, []);

  async function fetchEquipamentos() {
    try {
      setLoading(true);
      const response = await fetch('/api/equipamentos');
      if (!response.ok) throw new Error('Erro ao carregar equipamentos');
      const data = await response.json();
      setEquipamentos(data);
    } catch (error) {
      console.error('Erro:', error);
      setMessage({ type: 'error', text: 'Erro ao carregar equipamentos' });
    } finally {
      setLoading(false);
    }
  }

  async function handleAddEquipamento(formData) {
    try {
      const response = await fetch('/api/equipamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Erro ao adicionar equipamento');
      }

      const newEquipamento = await response.json();
      setEquipamentos([newEquipamento, ...equipamentos]);
      setMessage({ type: 'success', text: 'Equipamento adicionado com sucesso!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      console.error('Erro:', error);
      setMessage({ type: 'error', text: error.message });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1>🖥️ Inventário de Hardware de TI</h1>
          <p>Gerenciar e rastrear ativos de tecnologia da empresa</p>
        </div>
      </header>

      <main className="main-content">
        {message.text && (
          <div className={`message message-${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="container-grid">
          <section className="form-section">
            <h2>Cadastrar Novo Equipamento</h2>
            <Form onSubmit={handleAddEquipamento} />
          </section>

          <section className="table-section">
            <h2>Equipamentos Cadastrados</h2>
            {loading ? (
              <div className="loading">Carregando...</div>
            ) : equipamentos.length === 0 ? (
              <div className="empty-state">
                <p>Nenhum equipamento cadastrado ainda</p>
              </div>
            ) : (
              <Table equipamentos={equipamentos} />
            )}
          </section>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Sistema de Inventário de TI | Desafio Paulo</p>
      </footer>
    </div>
  );
}

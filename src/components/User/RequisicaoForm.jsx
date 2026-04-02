import { useEffect, useState } from 'react';

export default function RequisicaoForm({ onRequestSubmitted, selectedEquipamentoId }) {
  const [equipamentos, setEquipamentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({
    equipamento_id: '',
    usuario_nome: '',
    usuario_email: '',
    usuario_setor: '',
    justificativa: ''
  });

  useEffect(() => {
    async function fetchEquipamentos() {
      try {
        setLoading(true);

        const response = await fetch('/api/usuario/equipamentos');

        if (!response.ok) {
          throw new Error('Erro ao carregar equipamentos');
        }

        const data = await response.json();
        setEquipamentos(data);
      } catch (error) {
        setMessage({ type: 'error', text: error.message });
      } finally {
        setLoading(false);
      }
    }

    fetchEquipamentos();
  }, []);

  useEffect(() => {
    if (!selectedEquipamentoId) return;

    setFormData((currentData) => ({
      ...currentData,
      equipamento_id: String(selectedEquipamentoId)
    }));
  }, [selectedEquipamentoId]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage({ type: '', text: '' });

    if (!formData.equipamento_id || !formData.usuario_nome || !formData.usuario_setor) {
      setMessage({
        type: 'error',
        text: 'Equipamento, nome e setor sao obrigatorios'
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch('/api/usuario/requisicoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Erro ao enviar requisicao');
      }

      setMessage({
        type: 'success',
        text: 'Requisicao enviada com sucesso. Aguarde a analise do administrador.'
      });
      setFormData({
        equipamento_id: '',
        usuario_nome: '',
        usuario_email: '',
        usuario_setor: '',
        justificativa: ''
      });
      onRequestSubmitted?.();
      window.setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setIsSubmitting(false);
    }
  }

  const equipamentoSelecionado = equipamentos.find(
    (equipamento) => String(equipamento.id) === String(formData.equipamento_id)
  );

  return (
    <div className="requisicao-container">
      {message.text && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      <form className="requisicao-form" onSubmit={handleSubmit}>
        <h3>Solicitar equipamento</h3>

        <fieldset>
          <legend>Dados do equipamento</legend>

          <select
            disabled={loading || isSubmitting}
            name="equipamento_id"
            onChange={handleChange}
            required
            value={formData.equipamento_id}
          >
            <option value="">Selecione um equipamento</option>
            {equipamentos.map((equipamento) => (
              <option key={equipamento.id} value={equipamento.id}>
                {equipamento.tipo} - {equipamento.modelo}
              </option>
            ))}
          </select>

          {equipamentoSelecionado && (
            <div className="selected-equipment-summary">
              <p><strong>Tipo:</strong> {equipamentoSelecionado.tipo}</p>
              <p><strong>Modelo:</strong> {equipamentoSelecionado.modelo}</p>
              <p><strong>Categoria:</strong> {equipamentoSelecionado.categoria_nome}</p>
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend>Seus dados</legend>

          <input
            disabled={loading || isSubmitting}
            name="usuario_nome"
            onChange={handleChange}
            placeholder="Seu nome completo"
            required
            type="text"
            value={formData.usuario_nome}
          />

          <input
            disabled={loading || isSubmitting}
            name="usuario_email"
            onChange={handleChange}
            placeholder="Seu e-mail (opcional)"
            type="email"
            value={formData.usuario_email}
          />

          <select
            disabled={loading || isSubmitting}
            name="usuario_setor"
            onChange={handleChange}
            required
            value={formData.usuario_setor}
          >
            <option value="">Selecione seu setor</option>
            <option value="RH">RH</option>
            <option value="Comercial">Comercial</option>
            <option value="TI">TI</option>
            <option value="Financeiro">Financeiro</option>
            <option value="Operacional">Operacional</option>
            <option value="Administrativo">Administrativo</option>
            <option value="Juridico">Juridico</option>
            <option value="Marketing">Marketing</option>
          </select>
        </fieldset>

        <fieldset>
          <legend>Justificativa</legend>

          <textarea
            disabled={loading || isSubmitting}
            name="justificativa"
            onChange={handleChange}
            placeholder="Por que voce precisa deste equipamento?"
            required
            rows="5"
            value={formData.justificativa}
          />
        </fieldset>

        <button className="btn btn-primary btn-large" disabled={loading || isSubmitting} type="submit">
          {isSubmitting ? 'Enviando requisicao...' : 'Enviar requisicao'}
        </button>
      </form>

      <div className="info-box">
        <h4>Como funciona</h4>
        <ol>
          <li>Selecione o equipamento que voce precisa</li>
          <li>Preencha seus dados e a justificativa</li>
          <li>Sua requisicao sera enviada para aprovacao</li>
          <li>O administrador analisara sua solicitacao</li>
          <li>Voce sera informado sobre a decisao</li>
        </ol>
      </div>
    </div>
  );
}

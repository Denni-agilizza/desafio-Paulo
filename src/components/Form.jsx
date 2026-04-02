import { useState } from 'react';

const TIPOS = ['Computador', 'Notebook', 'Monitor', 'Mouse', 'Teclado', 'Impressora', 'Scanner', 'Webcam', 'Headset', 'Outro'];
const SETORES = ['RH', 'Comercial', 'TI', 'Financeiro', 'Operacional', 'Administrativo', 'Jurídico', 'Marketing'];

export default function Form({ onSubmit }) {
  const [formData, setFormData] = useState({
    tipo: '',
    modelo: '',
    colaborador: '',
    setor: ''
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpar erro do campo quando o usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.tipo.trim()) newErrors.tipo = 'Selecione um tipo';
    if (!formData.modelo.trim()) newErrors.modelo = 'Modelo é obrigatório';
    if (!formData.colaborador.trim()) newErrors.colaborador = 'Nome do colaborador é obrigatório';
    if (!formData.setor.trim()) newErrors.setor = 'Selecione um setor';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(formData);

    // Limpar formulário
    setFormData({
      tipo: '',
      modelo: '',
      colaborador: '',
      setor: ''
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="tipo">Tipo de Equipamento *</label>
        <select
          id="tipo"
          name="tipo"
          value={formData.tipo}
          onChange={handleChange}
          className={errors.tipo ? 'input-error' : ''}
        >
          <option value="">Selecione um tipo...</option>
          {TIPOS.map(tipo => (
            <option key={tipo} value={tipo}>{tipo}</option>
          ))}
        </select>
        {errors.tipo && <span className="error-message">{errors.tipo}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="modelo">Modelo / Marca *</label>
        <input
          id="modelo"
          type="text"
          name="modelo"
          placeholder="Ex: Dell Inspiron 15, Logitech MX Keys"
          value={formData.modelo}
          onChange={handleChange}
          className={errors.modelo ? 'input-error' : ''}
        />
        {errors.modelo && <span className="error-message">{errors.modelo}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="colaborador">Colaborador *</label>
        <input
          id="colaborador"
          type="text"
          name="colaborador"
          placeholder="Nome completo"
          value={formData.colaborador}
          onChange={handleChange}
          className={errors.colaborador ? 'input-error' : ''}
        />
        {errors.colaborador && <span className="error-message">{errors.colaborador}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="setor">Setor *</label>
        <select
          id="setor"
          name="setor"
          value={formData.setor}
          onChange={handleChange}
          className={errors.setor ? 'input-error' : ''}
        >
          <option value="">Selecione um setor...</option>
          {SETORES.map(setor => (
            <option key={setor} value={setor}>{setor}</option>
          ))}
        </select>
        {errors.setor && <span className="error-message">{errors.setor}</span>}
      </div>

      <button type="submit" className="btn-submit">
        ➕ Adicionar Equipamento
      </button>
    </form>
  );
}

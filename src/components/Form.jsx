import { useState } from 'react';

const TIPOS = ['Computador', 'Notebook', 'Monitor', 'Mouse', 'Teclado', 'Impressora', 'Scanner', 'Webcam', 'Headset', 'Outro'];
const SETORES = ['RH', 'Comercial', 'TI', 'Financeiro', 'Operacional', 'Administrativo', 'Jurídico', 'Marketing'];

export default function Form({ onSubmit }) {
  const [formData, setFormData] = useState({
    tipo: '',
    tipoCustom: '',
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
    if (formData.tipo === 'Outro' && !formData.tipoCustom.trim()) {
      newErrors.tipoCustom = 'Descreva o novo tipo de equipamento';
    }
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

    // Se tipo é "Outro", usar tipoCustom como o tipo
    const dataToSubmit = {
      ...formData,
      tipo: formData.tipo === 'Outro' ? formData.tipoCustom : formData.tipo
    };

    onSubmit(dataToSubmit);

    // Limpar formulário
    setFormData({
      tipo: '',
      tipoCustom: '',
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

      {formData.tipo === 'Outro' && (
        <div className="form-group">
          <label htmlFor="tipoCustom">Descrever Novo Tipo *</label>
          <input
            id="tipoCustom"
            type="text"
            name="tipoCustom"
            placeholder="Ex: Webcam 4K, SSD Externo, Monitor Curvo"
            value={formData.tipoCustom}
            onChange={handleChange}
            className={errors.tipoCustom ? 'input-error' : ''}
          />
          {errors.tipoCustom && <span className="error-message">{errors.tipoCustom}</span>}
        </div>
      )}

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

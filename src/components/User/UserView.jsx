import { useRef, useState } from 'react';
import EquipamentosViewer from './EquipamentosViewer';
import RequisicaoForm from './RequisicaoForm';

export default function UserView() {
  const [selectedEquipamentoId, setSelectedEquipamentoId] = useState('');
  const formSectionRef = useRef(null);

  function handleSelectEquipamento(equipamentoId) {
    setSelectedEquipamentoId(String(equipamentoId));

    window.setTimeout(() => {
      formSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 0);
  }

  function handleRequisicaoEnviada() {
    setSelectedEquipamentoId('');
  }

  return (
    <div className="user-view">
      <div className="user-header">
        <h2>Portal do usuario</h2>
        <p>Consulte os equipamentos disponiveis na tabela e envie sua requisicao.</p>
      </div>

      <div className="section-stack">
        <EquipamentosViewer
          onRequestEquipment={handleSelectEquipamento}
          selectedEquipamentoId={selectedEquipamentoId}
        />

        <div ref={formSectionRef}>
          <RequisicaoForm
            onRequestSubmitted={handleRequisicaoEnviada}
            selectedEquipamentoId={selectedEquipamentoId}
          />
        </div>
      </div>
    </div>
  );
}

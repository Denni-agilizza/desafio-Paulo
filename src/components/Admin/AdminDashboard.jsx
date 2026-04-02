import { useState } from 'react';
import EquipamentosManager from './EquipamentosManager';
import RequisicionsManager from './RequisicionsManager';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('produtos');

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h2>Painel administrativo</h2>
        <p>Gerencie produtos e acompanhe as requisicoes em um unico lugar.</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'produtos' ? 'active' : ''}`}
          onClick={() => setActiveTab('produtos')}
          type="button"
        >
          Produtos
        </button>
        <button
          className={`tab-btn ${activeTab === 'requisicoes' ? 'active' : ''}`}
          onClick={() => setActiveTab('requisicoes')}
          type="button"
        >
          Requisicoes
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'produtos' ? <EquipamentosManager /> : <RequisicionsManager />}
      </div>
    </div>
  );
}

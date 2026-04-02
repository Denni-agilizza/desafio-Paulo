export default function Table({ equipamentos }) {
  function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tipo</th>
            <th>Modelo / Marca</th>
            <th>Colaborador</th>
            <th>Setor</th>
            <th>Data de Cadastro</th>
          </tr>
        </thead>
        <tbody>
          {equipamentos.map((equipamento, index) => (
            <tr key={equipamento.id} className={index % 2 === 0 ? 'even' : 'odd'}>
              <td className="col-id">{equipamento.id}</td>
              <td className="col-tipo">{equipamento.tipo}</td>
              <td className="col-modelo">{equipamento.modelo}</td>
              <td className="col-colaborador">{equipamento.colaborador}</td>
              <td className="col-setor">{equipamento.setor}</td>
              <td className="col-data">{formatDate(equipamento.criado_em)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

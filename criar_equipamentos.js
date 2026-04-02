const http = require('http');

const equipamentos = [
  { tipo: 'Notebook', modelo: 'Dell Inspiron 15', colaborador: 'Pedro Costa', setor: 'TI' },
  { tipo: 'Monitor', modelo: 'LG 24 polegadas', colaborador: 'Maria Santos', setor: 'RH' },
  { tipo: 'Mouse', modelo: 'Logitech MX Master 3', colaborador: 'João Silva', setor: 'Comercial' },
  { tipo: 'Teclado', modelo: 'Mecânico Corsair K95', colaborador: 'Ana São Paulo', setor: 'Financeiro' },
  { tipo: 'Computador', modelo: 'HP EliteDesk 800', colaborador: 'Carlos Eduardo', setor: 'Operacional' },
  { tipo: 'Headset', modelo: 'Sony WH-1000XM5', colaborador: 'Fernanda Rodrigues', setor: 'Marketing' },
  { tipo: 'Webcam', modelo: 'Logitech C920', colaborador: 'Pietro Gênova', setor: 'Administrativo' },
  { tipo: 'Impressora', modelo: 'HP LaserJet Pro', colaborador: 'Henrique Pérez', setor: 'Jurídico' },
  { tipo: 'Scanner', modelo: 'Xerox DocuMate', colaborador: 'Camila Açúcar', setor: 'TI' },
  { tipo: 'Notebook', modelo: 'MacBook Pro 14', colaborador: 'Débora Núñez', setor: 'Design' }
];

async function criarEquipamentos() {
  console.log('🚀 Criando equipamentos...\n');
  
  let count = 0;
  for (const eq of equipamentos) {
    const dados = JSON.stringify(eq);
    
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/api/equipamentos',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(dados, 'utf-8')
      }
    };
    
    await new Promise((resolve) => {
      const req = http.request(options, (res) => {
        let body = '';
        res.on('data', chunk => { body += chunk; });
        res.on('end', () => {
          try {
            const result = JSON.parse(body);
            console.log(`✅ ID ${result.id}: ${eq.colaborador} - ${eq.modelo}`);
            count++;
          } catch (e) {
            console.error(`❌ Erro ao criar ${eq.colaborador}`);
          }
          resolve();
        });
      });
      
      req.on('error', (err) => {
        console.error(`❌ Erro: ${err.message}`);
        resolve();
      });
      
      req.write(dados, 'utf-8');
      req.end();
    });
  }
  
  console.log(`\n✨ Total criado: ${count} equipamentos`);
  console.log('🌐 Acesse http://localhost:3000 para visualizar\n');
  process.exit(0);
}

criarEquipamentos();

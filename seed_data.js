const http = require('http');

// Primeiro, criar categorias
const categorias = [
  { nome: 'Computadores', descricao: 'Desktops e servidores' },
  { nome: 'Notebooks', descricao: 'Laptops e ultrabooks' },
  { nome: 'Periféricos', descricao: 'Mouse, teclados, webcams' },
  { nome: 'Monitores', descricao: 'Telas e displays' },
  { nome: 'Impressoras', descricao: 'Impressoras e scanners' }
];

const equipamentos = [
  { categoria_id: 1, tipo: 'Computador', modelo: 'HP EliteDesk 800', descricao: 'Intel i7, 16GB RAM', status: 'disponível' },
  { categoria_id: 2, tipo: 'Notebook', modelo: 'Dell Inspiron 15', descricao: 'Intel i5, 8GB RAM', status: 'disponível' },
  { categoria_id: 2, tipo: 'Notebook', modelo: 'MacBook Pro 14"', descricao: 'M2, 16GB RAM', status: 'manutenção' },
  { categoria_id: 3, tipo: 'Mouse', modelo: 'Logitech MX Master 3', descricao: 'Mouse sem fio', status: 'disponível' },
  { categoria_id: 3, tipo: 'Teclado', modelo: 'Corsair K95 Platinum', descricao: 'Teclado mecânico RGB', status: 'disponível' },
  { categoria_id: 3, tipo: 'Webcam', modelo: 'Logitech C920', descricao: 'Full HD 1080p', status: 'disponível' },
  { categoria_id: 4, tipo: 'Monitor', modelo: 'Dell U2720Q', descricao: '27" 4K IPS', status: 'disponível' },
  { categoria_id: 4, tipo: 'Monitor', modelo: 'LG 24UP550', descricao: '24" 4K IPS', status: 'indisponível' },
  { categoria_id: 5, tipo: 'Impressora', modelo: 'HP LaserJet Pro M428fdw', descricao: 'Impressora multifuncional', status: 'disponível' },
  { categoria_id: 5, tipo: 'Scanner', modelo: 'Xerox DocuMate 3125', descricao: 'Scanner de documentos', status: 'disponível' }
];

async function createItem(endpoint, data) {
  return new Promise((resolve) => {
    const payload = JSON.stringify(data);
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: endpoint,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload, 'utf-8')
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => {
        try {
          const result = JSON.parse(body);
          resolve(result);
        } catch (e) {
          resolve(null);
        }
      });
    });

    req.on('error', () => resolve(null));
    req.write(payload, 'utf-8');
    req.end();
  });
}

async function main() {
  console.log('🚀 Criando dados iniciais...\n');

  // Criar categorias
  console.log('📁 Criando categorias...');
  let categoriaIds = {};
  for (const cat of categorias) {
    const result = await createItem('/api/admin/categorias', cat);
    if (result && result.id) {
      categoriaIds[cat.nome] = result.id;
      console.log(`  ✅ ${cat.nome}`);
    }
  }

  // Atualizar categoria_ids dos equipamentos
  const equipamentosAtualizados = equipamentos.map(eq => ({
    ...eq,
    categoria_id: categoriaIds[Object.keys(categoriaIds)[Math.floor(Math.random() * Object.keys(categoriaIds).length)]] || 1
  }));

  // Criar equipamentos
  console.log('\n📦 Criando equipamentos...');
  for (const eq of equipamentosAtualizados) {
    const result = await createItem('/api/admin/equipamentos', eq);
    if (result && result.id) {
      console.log(`  ✅ ID ${result.id}: ${eq.tipo} - ${eq.modelo}`);
    }
  }

  console.log('\n✨ Dados iniciais criados com sucesso!');
  console.log('🌐 Acesse http://localhost:3000\n');
  process.exit(0);
}

main();

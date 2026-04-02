const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'inventario.db');
const db = new Database(dbPath);

// Criar tabela de equipamentos se não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS equipamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo TEXT NOT NULL,
    modelo TEXT NOT NULL,
    colaborador TEXT NOT NULL,
    setor TEXT NOT NULL,
    criado_em TEXT NOT NULL
  )
`);

// Função para obter todos os equipamentos
function getAllEquipamentos() {
  const stmt = db.prepare('SELECT * FROM equipamentos ORDER BY id DESC');
  return stmt.all();
}

// Função para adicionar novo equipamento
function addEquipamento(tipo, modelo, colaborador, setor) {
  const stmt = db.prepare(`
    INSERT INTO equipamentos (tipo, modelo, colaborador, setor, criado_em)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    tipo,
    modelo,
    colaborador,
    setor,
    new Date().toISOString()
  );

  exportarInventario();
  return { id: result.lastInsertRowid, tipo, modelo, colaborador, setor };
}

// Função para exportar dados para inventario.json
function exportarInventario() {
  const equipamentos = getAllEquipamentos();
  const filePath = path.join(__dirname, 'inventario.json');
  fs.writeFileSync(filePath, JSON.stringify(equipamentos, null, 2), 'utf-8');
}

// Inicializar com export se não existir
if (!fs.existsSync(path.join(__dirname, 'inventario.json'))) {
  exportarInventario();
}

module.exports = {
  db,
  getAllEquipamentos,
  addEquipamento,
  exportarInventario
};

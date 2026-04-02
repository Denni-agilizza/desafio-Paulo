const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'inventario.db');
const db = new Database(dbPath);

db.pragma('encoding = "UTF-8"');
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL UNIQUE,
    descricao TEXT,
    criada_em TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS equipamentos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    categoria_id INTEGER NOT NULL,
    tipo TEXT NOT NULL,
    modelo TEXT NOT NULL,
    status TEXT DEFAULT 'dispon\u00edvel',
    responsavel TEXT,
    setor TEXT,
    descricao TEXT,
    criado_em TEXT NOT NULL,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
  );

  CREATE TABLE IF NOT EXISTS requisicoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    equipamento_id INTEGER NOT NULL,
    usuario_nome TEXT NOT NULL,
    usuario_email TEXT,
    usuario_setor TEXT,
    justificativa TEXT,
    status TEXT DEFAULT 'pendente',
    requisitado_em TEXT NOT NULL,
    respondido_em TEXT,
    FOREIGN KEY (equipamento_id) REFERENCES equipamentos(id)
  );
`);

function getAllCategorias() {
  return db.prepare('SELECT * FROM categorias ORDER BY nome').all();
}

function getCategoriaById(id) {
  return db.prepare('SELECT * FROM categorias WHERE id = ?').get(id);
}

function addCategoria(nome, descricao) {
  const result = db.prepare(`
    INSERT INTO categorias (nome, descricao, criada_em)
    VALUES (?, ?, ?)
  `).run(nome, descricao, new Date().toISOString());

  return { id: result.lastInsertRowid, nome, descricao };
}

function updateCategoria(id, nome, descricao) {
  db.prepare(`
    UPDATE categorias
    SET nome = ?, descricao = ?
    WHERE id = ?
  `).run(nome, descricao, id);

  exportarInventario();
  return getCategoriaById(id);
}

function deleteCategoria(id) {
  db.prepare('DELETE FROM categorias WHERE id = ?').run(id);
  exportarInventario();
}

function getAllEquipamentos() {
  return db.prepare(`
    SELECT e.*, c.nome AS categoria_nome
    FROM equipamentos e
    LEFT JOIN categorias c ON e.categoria_id = c.id
    ORDER BY e.id DESC
  `).all();
}

function getEquipamentoById(id) {
  return db.prepare(`
    SELECT e.*, c.nome AS categoria_nome
    FROM equipamentos e
    LEFT JOIN categorias c ON e.categoria_id = c.id
    WHERE e.id = ?
  `).get(id);
}

function getEquipamentosDisponiveis() {
  return db.prepare(`
    SELECT e.*, c.nome AS categoria_nome
    FROM equipamentos e
    LEFT JOIN categorias c ON e.categoria_id = c.id
    WHERE e.status = 'dispon\u00edvel'
    ORDER BY e.tipo
  `).all();
}

function addEquipamento(categoria_id, tipo, modelo, descricao, responsavel = '', status = 'dispon\u00edvel') {
  const result = db.prepare(`
    INSERT INTO equipamentos (categoria_id, tipo, modelo, descricao, responsavel, status, criado_em)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    categoria_id,
    tipo,
    modelo,
    descricao,
    responsavel,
    status,
    new Date().toISOString()
  );

  exportarInventario();
  return getEquipamentoById(result.lastInsertRowid);
}

function updateEquipamento(id, categoria_id, tipo, modelo, descricao, responsavel, status) {
  db.prepare(`
    UPDATE equipamentos
    SET categoria_id = ?, tipo = ?, modelo = ?, descricao = ?, responsavel = ?, status = ?
    WHERE id = ?
  `).run(categoria_id, tipo, modelo, descricao, responsavel, status, id);

  exportarInventario();
  return getEquipamentoById(id);
}

function deleteEquipamento(id) {
  db.prepare('DELETE FROM equipamentos WHERE id = ?').run(id);
  exportarInventario();
}

function getAllRequisicoes() {
  return db.prepare(`
    SELECT r.*, e.tipo, e.modelo, c.nome AS categoria_nome
    FROM requisicoes r
    LEFT JOIN equipamentos e ON r.equipamento_id = e.id
    LEFT JOIN categorias c ON e.categoria_id = c.id
    ORDER BY r.requisitado_em DESC
  `).all();
}

function getRequisicoesByEquipamento(equipamento_id) {
  return db.prepare(`
    SELECT r.*, e.tipo, e.modelo
    FROM requisicoes r
    LEFT JOIN equipamentos e ON r.equipamento_id = e.id
    WHERE r.equipamento_id = ?
    ORDER BY r.requisitado_em DESC
  `).all(equipamento_id);
}

function addRequisicao(equipamento_id, usuario_nome, usuario_email, usuario_setor, justificativa) {
  const result = db.prepare(`
    INSERT INTO requisicoes (
      equipamento_id,
      usuario_nome,
      usuario_email,
      usuario_setor,
      justificativa,
      requisitado_em
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    equipamento_id,
    usuario_nome,
    usuario_email,
    usuario_setor,
    justificativa,
    new Date().toISOString()
  );

  return result.lastInsertRowid;
}

function updateRequisicao(id, status) {
  db.prepare(`
    UPDATE requisicoes
    SET status = ?, respondido_em = ?
    WHERE id = ?
  `).run(status, new Date().toISOString(), id);

  exportarInventario();
}

function addEquipamento_Legacy(tipo, modelo, colaborador, setor) {
  const result = db.prepare(`
    INSERT INTO equipamentos (categoria_id, tipo, modelo, responsavel, setor, criado_em)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    1,
    tipo,
    modelo,
    colaborador,
    setor,
    new Date().toISOString()
  );

  exportarInventario();
  return getEquipamentoById(result.lastInsertRowid);
}

function exportarInventario() {
  try {
    const dados = {
      categorias: getAllCategorias(),
      equipamentos: getAllEquipamentos(),
      requisicoes: getAllRequisicoes(),
      exportado_em: new Date().toISOString()
    };

    fs.writeFileSync(
      path.join(__dirname, 'inventario.json'),
      JSON.stringify(dados, null, 2),
      'utf-8'
    );
  } catch (error) {
    console.error('Erro ao exportar inventario.json:', error.message);
  }
}

if (!fs.existsSync(path.join(__dirname, 'inventario.json'))) {
  exportarInventario();
}

module.exports = {
  db,
  getAllCategorias,
  getCategoriaById,
  addCategoria,
  updateCategoria,
  deleteCategoria,
  getAllEquipamentos,
  getEquipamentoById,
  getEquipamentosDisponiveis,
  addEquipamento,
  updateEquipamento,
  deleteEquipamento,
  getAllRequisicoes,
  getRequisicoesByEquipamento,
  addRequisicao,
  updateRequisicao,
  exportarInventario
};

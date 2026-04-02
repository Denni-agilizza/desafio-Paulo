const express = require('express');
const cors = require('cors');
const path = require('path');
const {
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
  updateRequisicao
} = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '10mb', charset: 'utf-8' }));
app.use((req, res, next) => {
  res.header('Content-Type', 'application/json; charset=utf-8');
  next();
});
app.use(express.static(path.join(__dirname, 'dist')));

app.get('/api/admin/categorias', (req, res) => {
  try {
    res.json(getAllCategorias());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/categorias', (req, res) => {
  try {
    const { nome, descricao } = req.body;

    if (!nome) {
      return res.status(400).json({ error: 'Nome obrigatorio' });
    }

    res.status(201).json(addCategoria(nome, descricao || ''));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/categorias/:id', (req, res) => {
  try {
    const { nome, descricao } = req.body;

    if (!nome) {
      return res.status(400).json({ error: 'Nome obrigatorio' });
    }

    res.json(updateCategoria(req.params.id, nome, descricao || ''));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/admin/categorias/:id', (req, res) => {
  try {
    deleteCategoria(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/equipamentos', (req, res) => {
  try {
    res.json(getAllEquipamentos());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/equipamentos', (req, res) => {
  try {
    const { categoria_id, tipo, modelo, descricao, responsavel, status } = req.body;

    if (!categoria_id || !tipo || !modelo) {
      return res.status(400).json({ error: 'Categoria, tipo e modelo sao obrigatorios' });
    }

    const equipamento = addEquipamento(
      categoria_id,
      tipo,
      modelo,
      descricao || '',
      responsavel || '',
      status || 'dispon\u00edvel'
    );

    res.status(201).json(equipamento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/equipamentos/:id', (req, res) => {
  try {
    const { categoria_id, tipo, modelo, descricao, responsavel, status } = req.body;

    if (!categoria_id || !tipo || !modelo) {
      return res.status(400).json({ error: 'Categoria, tipo e modelo sao obrigatorios' });
    }

    const equipamento = updateEquipamento(
      req.params.id,
      categoria_id,
      tipo,
      modelo,
      descricao || '',
      responsavel || '',
      status || 'dispon\u00edvel'
    );

    res.json(equipamento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/admin/equipamentos/:id', (req, res) => {
  try {
    deleteEquipamento(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/requisicoes', (req, res) => {
  try {
    res.json(getAllRequisicoes());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/requisicoes/:id', (req, res) => {
  try {
    const { status } = req.body;
    updateRequisicao(req.params.id, status);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/usuario/equipamentos', (req, res) => {
  try {
    res.json(getEquipamentosDisponiveis());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/usuario/equipamentos/:id', (req, res) => {
  try {
    const equipamento = getEquipamentoById(req.params.id);
    const requisicoes = getRequisicoesByEquipamento(req.params.id);

    res.json({ ...equipamento, requisicoes_count: requisicoes.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/usuario/requisicoes', (req, res) => {
  try {
    const { equipamento_id, usuario_nome, usuario_email, usuario_setor, justificativa } = req.body;

    if (!equipamento_id || !usuario_nome || !usuario_setor) {
      return res.status(400).json({
        error: 'Campos obrigatorios: equipamento_id, usuario_nome, usuario_setor'
      });
    }

    const id = addRequisicao(
      equipamento_id,
      usuario_nome,
      usuario_email,
      usuario_setor,
      justificativa
    );

    res.status(201).json({ id, message: 'Requisicao criada com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ error: 'Endpoint nao encontrado' });
    return;
  }

  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

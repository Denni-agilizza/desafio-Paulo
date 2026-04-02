const express = require('express');
const cors = require('cors');
const path = require('path');
const { getAllEquipamentos, addEquipamento } = require('./database');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// Rotas API
app.get('/api/equipamentos', (req, res) => {
  try {
    const equipamentos = getAllEquipamentos();
    res.json(equipamentos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/equipamentos', (req, res) => {
  try {
    const { tipo, modelo, colaborador, setor } = req.body;

    // Validações básicas
    if (!tipo || !modelo || !colaborador || !setor) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    const equipamento = addEquipamento(tipo, modelo, colaborador, setor);
    res.status(201).json(equipamento);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Servir React SPA (spa fallback)
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ error: 'Endpoint não encontrado' });
  } else {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});

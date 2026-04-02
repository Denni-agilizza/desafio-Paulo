# 🖥️ Sistema de Inventário de Hardware de TI

Uma aplicação web completa para gerenciar e rastrear ativos de hardware da sua empresa. O sistema permite cadastrar novos equipamentos, visualizar um inventário completo com persistência em banco de dados SQLite e exportação para JSON.

## ✨ Funcionalidades

- ✅ **Cadastro de Equipamentos**: Formulário intuitivo para adicionar novos ativos
- ✅ **Listagem Dinâmica**: Visualize todos os equipamentos em uma tabela organizada
- ✅ **Persistência em SQLite**: Banco de dados local para segurança dos dados
- ✅ **Export JSON**: Automaticamente exporta dados para `inventario.json`
- ✅ **Validações**: Validação de formulário no frontend e backend
- ✅ **Interface Responsiva**: Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Design Profissional**: Estilos modernos com feedback visual ao usuário

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **SQLite3** (better-sqlite3) - Banco de dados
- **CORS** - Controle de requisições cross-origin

### Frontend
- **React 19** - Biblioteca UI
- **Vite** - Bundler e dev server
- **Vanilla CSS** - Estilos personalizados (sem frameworks CSS)

## 📋 Campos do Inventário

Cada equipamento possui:
- **ID**: Identificador único (gerado automaticamente)
- **Tipo**: Ex: Computador, Notebook, Monitor, Mouse, Teclado, etc.
- **Modelo/Marca**: Descrição do equipamento (ex: Dell Inspiron 15)
- **Colaborador**: Nome completo do usuário
- **Setor**: Departamento (RH, Comercial, TI, Financeiro, etc.)
- **Data de Cadastro**: Timestamp automático

## 🚀 Como Rodar a Aplicação

### Pré-requisitos
- Node.js 14+ instalado
- npm ou yarn

### Instalação e Execução

1. **Clone ou navegue até o diretório do projeto**
```bash
cd /caminho/do/projeto
```

2. **Instale as dependências**
```bash
npm install
```

3. **Build do frontend React** (se ainda não tiver sido feito)
```bash
npm run build
```

4. **Inicie o servidor**
```bash
npm start
```
A aplicação estará disponível em `http://localhost:3000`

### Modo Desenvolvimento (Frontend)
Se você quer fazer alterações no frontend e ver hot-reload:

Terminal 1 - Frontend dev server:
```bash
npm run dev
```
Acessar em `http://localhost:5173`

Terminal 2 - Backend:
```bash
npm run server
```

## 📁 Estrutura do Projeto

```
.
├── server.js                    # Servidor Express
├── database.js                  # Configuração SQLite
├── vite.config.js               # Configuração Vite
├── index.html                   # HTML Vite
├── package.json                 # Dependências
├── inventario.json              # Export de dados (gerado automaticamente)
├── inventario.db                # Banco de dados SQLite (gerado automaticamente)
└── src/
    ├── main.jsx                 # Entrada React
    ├── components/
    │   ├── App.jsx              # Componente principal
    │   ├── Form.jsx             # Formulário de cadastro
    │   └── Table.jsx            # Tabela de listagem
    └── styles/
        └── App.css              # Estilos CSS
```

## 🔧 Decisões Técnicas

### 1. SQLite + JSON
Optei por usar SQLite como banco de dados principal com export automático para JSON:
- **SQLite**: Transações ACID, queries mais complexas possíveis no futuro
- **JSON**: Compatibilidade total com o requisito do desafio

### 2. React + Vite
Escolhi React porque:
- Manejo eficiente de estado com hooks
- Componentes reutilizáveis e bem organizados
- Ecossistema maduro e documentação excelente
- Vite oferece desenvolvimento rápido com hot-reload

### 3. Design Responsivo
O CSS foi desenvolvido com abordagem mobile-first:
- Grid system para layout flexível
- Media queries para diferentes tamanhos
- Gradientes e sombras para profundidade visual
- Feedback visual claro (cores, animações)

### 4. Validações
Implementei validações em dois níveis:
- **Frontend**: Feedback instantâneo ao usuário
- **Backend**: Proteção adicional contra dados inválidos

## 🗂️ API REST

### Endpoints

**GET /api/equipamentos**
- Retorna lista de todos os equipamentos
- Response: `Array<Equipamento>`

```json
[
  {
    "id": 1,
    "tipo": "Notebook",
    "modelo": "Dell Inspiron 15",
    "colaborador": "João Silva",
    "setor": "TI",
    "criado_em": "2026-04-02T10:30:00.000Z"
  }
]
```

**POST /api/equipamentos**
- Cadastra novo equipamento
- Body: `{ tipo, modelo, colaborador, setor }`
- Response: Equipamento criado com ID

```json
{
  "id": 1,
  "tipo": "Notebook",
  "modelo": "Dell Inspiron 15",
  "colaborador": "João Silva",
  "setor": "TI"
}
```

## 📊 Persistência de Dados

### Banco de Dados (SQLite)
- Arquivo: `inventario.db`
- Tabela: `equipamentos`
- Gerado automaticamente na primeira execução

### Export JSON
- Arquivo: `inventario.json`
- Atualizado automáticamente a cada novo cadastro
- Pode ser importado em outras ferramentas

## 🎨 Experiência do Usuário

### Design
- **Tema**: Gradiente azul-roxo profissional
- **Cores**: Paleta harmoniosa com destaques em azul
- **Tipografia**: Segoe UI para melhor legibilidade
- **Espaçamento**: Grid de 8px para consistência

### Feedback Visual
- ✅ Mensagens de sucesso em verde
- ❌ Mensagens de erro em vermelho
- 🔄 Loading state com animação
- 🎯 Hover effects nos botões e linhas da tabela

### Responsividade
- Desktop: 2 colunas (Formulário + Tabela)
- Tablet: 1 coluna com stack vertical
- Mobile: Layout otimizado com fontes menores

## 🧪 Testando a Aplicação

1. **Abra no navegador**: `http://localhost:3000`
2. **Preencha o formulário** com dados válidos
3. **Clique em "Adicionar Equipamento"**
4. **Veja a nova linha aparecer na tabela**
5. **Recarregue a página** e confirme que os dados persistem
6. **Verifique o arquivo `inventario.json`** para ver o export

## 🐛 Troubleshooting

**Porta 3000 já está em uso?**
```bash
# Alterar a porta no server.js
const PORT = 3001; // ou outra porta disponível
```

**Erro de banco de dados?**
```bash
# Limpar banco de dados
rm inventario.db
npm start
```

**Frontend não renderiza?**
```bash
# Recriar build
npm run build
npm start
```

## 📝 Notas importantes

- O banco de dados é criado automaticamente na primeira execução
- O arquivo `inventario.json` é exportado automaticamente após cada cadastro
- Os dados são persistidos mesmo após fechar e abrir a aplicação novamente
- Validações previnem dados inválidos no banco de dados

## 📄 Licença

ISC

---

**Desenvolvido com ❤️ para o Desafio Paulo - Abril 2026**

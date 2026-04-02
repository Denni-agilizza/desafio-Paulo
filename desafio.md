# 🖥️ Desafio Técnico: Sistema de Inventário de TI

**Horário:** 09:00 às 12:00 — entrega impreterível às 12:00  
**Repositório:** público no GitHub

---

## 🎯 Objetivo

Desenvolver uma aplicação web completa para gestão de ativos de hardware de TI. O sistema deve permitir **cadastrar** e **visualizar** equipamentos, com os dados persistidos em um arquivo `inventario.json`.

O desafio avalia tanto a sua capacidade técnica de estruturar uma aplicação funcional quanto o seu senso de **qualidade visual e experiência do usuário**. Uma interface bem construída conta tanto quanto o código por trás dela.

---

## 📋 Escopo da Aplicação

### Campos obrigatórios por item

| Campo | Descrição |
|---|---|
| **ID Numérico** | Identificador único do ativo (gerado automaticamente ou manual) |
| **Tipo** | Ex: Computador, Notebook, Monitor, Mouse, Teclado |
| **Modelo / Marca** | Descrição do equipamento (ex: Dell Inspiron 15, Logitech MX Keys) |
| **Colaborador** | Nome completo de quem está utilizando o equipamento |
| **Setor** | Ex: RH, Comercial, TI, Financeiro |

### Funcionalidades esperadas

- **Formulário de cadastro** com todos os campos acima
- **Tabela de listagem** exibindo os itens cadastrados
- **Persistência real** em arquivo `inventario.json` — os dados devem sobreviver a um reload da página

---

## 🛠️ Requisitos Técnicos

### 1. Linguagem / Stack
Livre escolha. Sugestões:
- **Node.js + Express** (back-end simples com leitura/escrita de arquivo)
- **Python + Flask ou FastAPI**
- **PHP puro**

> ⚠️ Soluções apenas com JS no front-end sem back-end real são aceitas **somente** se usarem `localStorage` como mock explicitamente documentado no README. O ideal é manipulação real do arquivo `.json`.

### 2. Persistência
- Os dados devem ser **lidos e gravados** em `inventario.json` no diretório do projeto
- O arquivo deve ser atualizado a cada novo cadastro
- A listagem deve sempre refletir o estado atual do arquivo

### 3. Interface (Front-end)
A interface é um critério de avaliação com peso relevante. Espera-se:

- **Layout organizado e responsivo** — a aplicação deve funcionar bem em diferentes tamanhos de tela
- **Formulário limpo** — campos com labels claros, espaçamento adequado, feedback visual ao submeter
- **Tabela legível** — com cabeçalhos, espaçamento entre linhas e diferenciação visual de linhas (ex: zebra striping)
- **Consistência visual** — paleta de cores coerente, tipografia legível, hierarquia clara de informações
- Uso de CSS próprio, frameworks (Bootstrap, Tailwind) ou bibliotecas de componentes é **permitido e bem-vindo**

> Uma tela funcional mas visualmente descuidada será avaliada abaixo de uma tela que demonstre atenção ao design. Se você tem olho para UI, mostre isso aqui.

### 4. Uso de IA
Liberado. Pode usar para escrever código, gerar estilos CSS, debugar e otimizar. O que será avaliado é o **resultado entregue**, não o processo.

---

## 📄 README.md (obrigatório, feito à mão)

O repositório deve conter um `README.md` escrito por você (sem geração automática) com:

- Nome do projeto
- Descrição breve do que foi desenvolvido
- Tecnologias utilizadas
- **Como rodar a aplicação** (passo a passo, do zero)
- Qualquer decisão técnica relevante que você tomou

---

## 🚀 Entrega via GitHub

Ao finalizar, suba o projeto em um repositório **público** no seu GitHub. Siga os passos:

```bash
# Dentro da pasta do projeto:
git init
git add .
git commit -m "Initial commit: Sistema de Inventario TI"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

> Crie o repositório no GitHub **sem** README ou licença inicial antes de rodar esses comandos.

---

## ⚖️ Critérios de Avaliação

| Critério | O que será observado |
|---|---|
| **Entrega no prazo** | Repositório atualizado até as 12:00 |
| **Funcionalidade** | O sistema salva e lista os dados corretamente? Persiste após reload? |
| **Qualidade do front-end** | Layout, organização visual, usabilidade e atenção ao design |
| **Organização do código** | Estrutura clara, nomenclatura consistente, sem código morto |
| **README** | Documentação suficiente para rodar o projeto do zero |
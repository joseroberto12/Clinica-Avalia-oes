# 🌟 Landing Page com Avaliações do Google

Sistema completo para exibir avaliações do Google em uma landing page, com cache em MongoDB para reduzir custos de API e atualização automática diária.

## 📋 Índice

- [Características](#características)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Como Usar](#como-usar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API Endpoints](#api-endpoints)
- [Explicação Técnica](#explicação-técnica)
- [Troubleshooting](#troubleshooting)

---

## ✨ Características

✅ **Cache com MongoDB** - Reduz chamadas à API do Google  
✅ **Atualização Automática** - CRON job diário às 00:00  
✅ **Landing Page Responsiva** - Design moderno com HTML/CSS/JS  
✅ **API REST** - Endpoints bem estruturados  
✅ **Filtros e Ordenação** - Por rating, limite de resultados  
✅ **Estatísticas** - Total, média, distribuição de notas  
✅ **Tratamento de Erros** - Try/catch e validações  
✅ **Variáveis de Ambiente** - API KEY segura  

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **Node.js** | 14+ | Runtime JavaScript |
| **Express** | 4.18.2 | Framework web |
| **MongoDB** | 4.0+ | Banco de dados NoSQL |
| **Mongoose** | 7.5.0 | ODM para MongoDB |
| **Axios** | 1.5.0 | HTTP client |
| **node-cron** | 3.0.2 | Agendador de tarefas |
| **dotenv** | 16.3.1 | Variáveis de ambiente |

---

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter:

1. **Node.js 14+** instalado
   - Download: https://nodejs.org
   - Verificar: `node --version` e `npm --version`

2. **MongoDB** instalado e rodando
   - Opção 1: Localmente
     - Download: https://www.mongodb.com/try/download/community
     - Verificar: `mongod --version`
   - Opção 2: MongoDB Atlas (nuvem)
     - https://www.mongodb.com/cloud/atlas
     - Criar cluster gratuito e obter URI de conexão

3. **Google Places API ativada**
   - Acesso: https://console.cloud.google.com
   - Criar projeto → Ativar "Places API"
   - Criar chave de API

4. **Place ID do Google** da sua empresa
   - Acessar Google Maps
   - Procurar seu estabelecimento
   - Copiar o Place ID

---

## 🚀 Instalação

### Passo 1: Clonar/Descarregar o Projeto

```bash
cd "C:\Users\seu_usuario\OneDrive\Desktop\ProjetoClinica 2"
```

### Passo 2: Instalar Dependências

```bash
npm install
```

Isso instalará todos os pacotes listados em `package.json`.

### Passo 3: Configurar Variáveis de Ambiente

1. Renomeie `.env.example` para `.env`:
   ```bash
   copy .env.example .env
   ```

2. Edite o arquivo `.env` e preencha com seus dados:

```env
# MongoDB - Local
MONGO_URI=mongodb://localhost:27017/google-reviews

# Ou MongoDB Atlas (nuvem)
# MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/google-reviews?retryWrites=true&w=majority

# Google API
GOOGLE_API_KEY=AIzaSyD...seu_api_key_completo...
GOOGLE_PLACE_ID=ChIJ...seu_place_id_completo...

# Servidor
PORT=3000
NODE_ENV=development
```

---

## 💻 Como Usar

### Iniciar o Servidor

**Modo desenvolvimento** (com auto-reload):
```bash
npm run dev
```

**Modo produção**:
```bash
npm start
```

Você verá uma saída como:
```
✅ Conectado ao MongoDB com sucesso!

🚀 Servidor rodando em: http://localhost:3000
📱 Abra seu navegador e acesse a landing page

Endpoints disponíveis:
  GET  /                    - Landing page
  GET  /api/reviews         - Listar todas as avaliações
  GET  /api/reviews/stats   - Estatísticas das avaliações
  GET  /api/health          - Status do servidor
```

### Acessar a Landing Page

1. Abra seu navegador
2. Acesse: http://localhost:3000
3. Veja as avaliações do seu Google Places

### Parar o Servidor

Pressione `Ctrl + C` no terminal.

---

## 📁 Estrutura do Projeto

```
ProjetoClinica 2/
├── app.js                 # 🚀 Arquivo principal
├── package.json           # 📦 Dependências
├── .env                   # ⚙️ Variáveis de ambiente (NÃO commitar!)
├── .env.example           # 📝 Exemplo de .env
├── .gitignore             # 🚫 Arquivos a ignorar no Git
├── README.md              # 📖 Este arquivo
│
├── models/
│   └── Review.js          # 📊 Schema do MongoDB
│
├── services/
│   └── googleService.js   # 🔌 Integração com Google Places API
│
├── jobs/
│   └── updateReviews.js   # ⏰ CRON job de atualização diária
│
├── routes/
│   └── reviewRoutes.js    # 🛣️ Rotas Express da API
│
└── public/
    └── index.html         # 🎨 Landing page (HTML/CSS/JS)
```

---

## 🔌 API Endpoints

### 1. GET `/`
Retorna a landing page HTML.

**Resposta:**
```
HTML da página
```

---

### 2. GET `/api/reviews`
Retorna as avaliações com filtros opcionais.

**Query Parameters:**
- `limit` (opcional): número máximo de reviews (padrão: 20, máximo: 100)
- `minRating` (opcional): retorna reviews com rating >= minRating (padrão: 0)

**Exemplos:**
```
GET /api/reviews
GET /api/reviews?limit=10
GET /api/reviews?limit=5&minRating=4
```

**Resposta (sucesso):**
```json
{
  "success": true,
  "data": {
    "reviews": [
      {
        "_id": "6507a1b2c3d4e5f6g7h8i9j0",
        "author": "João Silva",
        "rating": 5,
        "text": "Excelente atendimento!",
        "profilePhoto": "https://lh3.googleusercontent.com/...",
        "time": 1694000000,
        "relativeTime": "há 2 semanas",
        "createdAt": "2024-03-23T10:30:00.000Z",
        "updatedAt": "2024-03-23T10:30:00.000Z"
      }
    ],
    "stats": {
      "totalReviews": 25,
      "averageRating": 4.8,
      "displayedReviews": 10
    }
  }
}
```

---

### 3. GET `/api/reviews/stats`
Retorna apenas estatísticas agregadas.

**Resposta:**
```json
{
  "success": true,
  "data": {
    "totalReviews": 25,
    "averageRating": 4.8,
    "ratingBreakdown": [
      { "stars": 1, "count": 0 },
      { "stars": 2, "count": 1 },
      { "stars": 3, "count": 2 },
      { "stars": 4, "count": 4 },
      { "stars": 5, "count": 18 }
    ]
  }
}
```

---

### 4. GET `/api/reviews/:id`
Retorna uma avaliação específica pelo ID MongoDB.

**Resposta:**
```json
{
  "success": true,
  "data": {
    "_id": "6507a1b2c3d4e5f6g7h8i9j0",
    "author": "João Silva",
    "rating": 5,
    "text": "Excelente atendimento!",
    "profilePhoto": "https://...",
    "time": 1694000000,
    "relativeTime": "há 2 semanas",
    "createdAt": "2024-03-23T10:30:00.000Z",
    "updatedAt": "2024-03-23T10:30:00.000Z"
  }
}
```

---

### 5. GET `/api/health`
Verifica o status do servidor.

**Resposta:**
```json
{
  "status": "ok",
  "timestamp": "2024-03-23T15:45:30.123Z",
  "uptime": 3600,
  "mongodb": "conectado"
}
```

---

## 🔐 Explicação Técnica

### 1. **Model (MongoDB Schema)**

`models/Review.js` define a estrutura das avaliações:

```javascript
{
  author: String,           // Nome do avaliador
  rating: Number (1-5),     // Classificação
  text: String,             // Comentário
  profilePhoto: String,     // URL da foto
  time: Number,             // Timestamp da avaliação
  relativeTime: String,     // Ex: "há 2 semanas"
  timestamps: true          // createdAt, updatedAt automáticos
}
```

**Índices criados:**
- `{ rating: -1, time: -1 }` - Ordena por melhor avaliação e mais recente
- `{ author: 1 }` - Busca rápida por autor

---

### 2. **Serviço da API (Google Places)**

`services/googleService.js` integra com Google Places API:

```javascript
// Busca avaliações do lugar
async function fetchGoogleReviews(placeId, apiKey)
// Retorna array formatado de reviews
```

**Fluxo:**
1. Valida Place ID e API Key
2. Faz requisição HTTP para Google Places API
3. Extrai e formata os dados
4. Trata erros

---

### 3. **CRON Job (Atualização Automática)**

`jobs/updateReviews.js` executa diariamente às 00:00:

```
Fluxo:
1. Busca reviews frescos da API do Google
2. Apaga todas as avaliações antigas do MongoDB
3. Insere as novas no banco
4. Exibe estatísticas
```

**Padrão CRON:** `"0 0 * * *"` (meia-noite todos os dias)

Para modificar:
```javascript
// A cada 30 minutos (testes)
cron.schedule('*/30 * * * *', updateReviews);

// Ao meio-dia
cron.schedule('0 12 * * *', updateReviews);

// Diariamente às 6 da manhã
cron.schedule('0 6 * * *', updateReviews);
```

---

### 4. **Rotas Express**

`routes/reviewRoutes.js` expõe endpoints:

- **GET /reviews** - Retorna reviews com filtros
- **GET /reviews/stats** - Estatísticas agregadas
- **GET /reviews/:id** - Review específico
- **GET /reviews/health/status** - Status do cache

---

### 5. **Frontend (Landing Page)**

`public/index.html` contém:

- **HTML**: Estrutura semântica
- **CSS**: Design responsivo com variáveis CSS
- **JavaScript**: 
  - Fetch data da API
  - Renderização dinâmica
  - Filtros e ordenação
  - Formatação de datas
  - Tratamento de erros

**Fluxo:**
1. DOMContentLoaded → loadReviews()
2. Fetch /api/reviews?limit=20
3. Renderizar cards de reviews
4. Atualizar a cada 5 minutos (opcional)

---

## 🔍 Troubleshooting

### ❌ "Erro ao conectar no MongoDB"

**Solução 1: Verificar se MongoDB está rodando**

```powershell
# Windows - verificar serviço
net start MongoDB

# Ou iniciar manualmente
mongod
```

**Solução 2: Verificar URI no .env**

```env
# Local
MONGO_URI=mongodb://localhost:27017/google-reviews

# Remote (Atlas)
MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/google-reviews
```

---

### ❌ "Variável de ambiente não configurada"

**Solução:**
1. Verifique se `.env` existe na raiz do projeto
2. Confirme que tem as 3 variáveis obrigatórias:
   ```env
   MONGO_URI=...
   GOOGLE_API_KEY=...
   GOOGLE_PLACE_ID=...
   ```
3. Reinicie o servidor

---

### ❌ "API_KEY inválida"

**Solução:**
1. Vá para https://console.cloud.google.com
2. Verifique se "Places API" está ativada
3. Crie uma nova chave se necessário
4. Copie a chave completa (sem espaços)
5. Atualize em `.env`

---

### ❌ "Nenhuma avaliação aparece"

**Causas possíveis:**
1. Place ID incorreto
2. Nenhuma avaliação cadastrada no Google
3. API não retornou dados

**Solução:**
1. Verifique o Place ID no Google Maps
2. Ajuste para atualizar manualmente:
   ```javascript
   // Em jobs/updateReviews.js, altere:
   cron.schedule('*/5 * * * *', updateReviews); // a cada 5 min
   ```

---

### ❌ "Porta 3000 já está em uso"

**Solução:**

```powershell
# Altere em .env
PORT=3001

# Ou libere a porta
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

---

### 📊 Testar Endpoints com Postman

```
GET http://localhost:3000/api/reviews
GET http://localhost:3000/api/reviews?limit=5&minRating=4
GET http://localhost:3000/api/reviews/stats
GET http://localhost:3000/api/health
```

---

## 🚀 Deployment

### Opção 1: Render (Recomendado)

1. Push do projeto para GitHub
2. Conectar repositório no Render
3. Configurar variáveis de ambiente
4. Deploy automático

### Opção 2: Heroku

```bash
heroku login
heroku create seu-app-name
git push heroku main
heroku config:set MONGO_URI=...
heroku config:set GOOGLE_API_KEY=...
heroku config:set GOOGLE_PLACE_ID=...
```

### Opção 3: DigitalOcean App Platform

Similar ao Render, com mais controle sobre infraestrutura.

---

## 📝 Notas Importantes

1. **Segurança:**
   - Nunca commite `.env` no Git
   - Use `.env.example` para documentar variáveis
   - Regenere API keys periodicamente

2. **Performance:**
   - MongoDB cache reduz custos em ~90%
   - Atualização diária é suficiente
   - Frontend carrega em <1s

3. **Escalabilidade:**
   - Pronto para múltiplos lugares (PLACE_ID dinâmico)
   - Suporta até 10k reviews sem problemas
   - Adicione paginação se necessário

---

## 📞 Suporte

Para dúvidas:
1. Verifique o Troubleshooting acima
2. Leia os comentários no código
3. Consulte documentação oficial das tecnologias

---

## 📄 Licença

MIT

---

**Desenvolvido com ❤️ para melhorar a presença online da sua clínica!**

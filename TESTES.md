## 🧪 TESTES E EXEMPLOS

### 1. TESTE DE API COM CURL

Você pode testar os endpoints usando `curl` no PowerShell ou terminal.

#### A. Buscar todas as avaliações

```bash
curl http://localhost:3000/api/reviews
```

**Resposta esperada:**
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
        "profilePhoto": "https://...",
        "time": 1694000000,
        "relativeTime": "há 2 semanas",
        "createdAt": "2024-03-23T10:30:00Z",
        "updatedAt": "2024-03-23T10:30:00Z"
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

#### B. Filtrar por quantidade e rating mínimo

```bash
# Apenas 5 avaliações com rating >= 4
curl "http://localhost:3000/api/reviews?limit=5&minRating=4"

# Todas as avaliações com rating 5
curl "http://localhost:3000/api/reviews?limit=100&minRating=5"

# Apenas 1 avaliação
curl "http://localhost:3000/api/reviews?limit=1"
```

---

#### C. Obter estatísticas

```bash
curl http://localhost:3000/api/reviews/stats
```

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

#### D. Verificar status do servidor

```bash
curl http://localhost:3000/api/health
```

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

### 2. TESTE COM POSTMAN

**Importar esta coleção:**

```json
{
  "info": {
    "name": "Google Reviews API",
    "description": "Testes dos endpoints"
  },
  "item": [
    {
      "name": "GET - Todas as Avaliações",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/reviews"
      }
    },
    {
      "name": "GET - Filtrado (5 reviews, min 4 stars)",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/reviews?limit=5&minRating=4"
      }
    },
    {
      "name": "GET - Estatísticas",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/reviews/stats"
      }
    },
    {
      "name": "GET - Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/health"
      }
    }
  ]
}
```

---

### 3. TESTE DO FRONTEND

#### No Navegador:

1. **Abrir Console (F12)**
2. **Verificar Logs:**
   ```
   🚀 Página carregada - Buscando avaliações...
   ```

3. **Fazer Requisição Manual:**
   ```javascript
   // No console do navegador, copie e cole:
   fetch('/api/reviews')
     .then(r => r.json())
     .then(d => console.log(d))
   ```

4. **Testar Filtros:**
   - Mudar "Mostrar" para 5 avaliações
   - Filtrar por "4 ou mais ⭐"
   - Clicar em "Atualizar"

---

### 4. TESTE DO CRON JOB

#### Verificar se está rodando:

1. **Checar Logs ao Iniciar:**
   ```
   ✅ Job CRON de atualização iniciado!
   🔄 Agendamento: Diariamente às 00:00 (meia-noite)
   ```

2. **Forçar Execução Manual:**
   
   Crie `test-cron.js`:
   ```javascript
   require('dotenv').config();
   const mongoose = require('mongoose');
   const { updateReviews } = require('./jobs/updateReviews');

   async function test() {
     try {
       await mongoose.connect(process.env.MONGO_URI);
       console.log('✅ Conectado ao MongoDB');

       await updateReviews();
       console.log('✅ Atualização executada manualmente');

       await mongoose.disconnect();
     } catch (error) {
       console.error('❌ Erro:', error.message);
     }
   }

   test();
   ```

   **Executar:**
   ```bash
   node test-cron.js
   ```

---

### 5. TESTE DE BANCO DE DADOS

#### Conectar ao MongoDB e Verificar Dados:

**MongoDB Local:**
```bash
# Terminal 1: Iniciar MongoDB
mongod

# Terminal 2: Conectar ao MongoDB
mongo

# No shell do MongoDB:
use google-reviews
db.reviews.find().pretty()
db.reviews.countDocuments()
db.reviews.find({ rating: 5 }).count()
```

**MongoDB Atlas:**
```bash
# Use MongoDB Compass (GUI)
# Ou via terminal:
mongosh "mongodb+srv://usuario:senha@cluster.mongodb.net/google-reviews"
```

**Consultas úteis:**
```javascript
// Ver todas as avaliações
db.reviews.find()

// Contar avaliações por rating
db.reviews.aggregate([
  { $group: { _id: "$rating", count: { $sum: 1 } } }
])

// Média de rating
db.reviews.aggregate([
  { $group: { _id: null, avgRating: { $avg: "$rating" } } }
])

// Avaliações de um author
db.reviews.find({ author: "João Silva" })

// Deletar reviews antigos
db.reviews.deleteMany({ createdAt: { $lt: new Date("2024-01-01") } })
```

---

### 6. TESTE DE PERFORMANCE

#### Simular Múltiplas Requisições:

Crie `load-test.js`:
```javascript
const axios = require('axios');

async function loadTest() {
  const start = Date.now();
  const requests = [];

  // Fazer 50 requisições simultâneas
  for (let i = 0; i < 50; i++) {
    requests.push(
      axios.get('http://localhost:3000/api/reviews?limit=10')
    );
  }

  try {
    await Promise.all(requests);
    const duration = Date.now() - start;
    
    console.log(`✅ 50 requisições em ${duration}ms`);
    console.log(`⏱️  Média por requisição: ${(duration / 50).toFixed(2)}ms`);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
}

loadTest();
```

**Executar:**
```bash
npm install axios
node load-test.js
```

---

### 7. TESTE DE SEGURANÇA

#### A. Verificar se API Key está exposta

```javascript
// No console do navegador
fetch('/api/reviews')
  .then(r => r.text())
  .then(t => {
    if (t.includes('GOOGLE_API_KEY') || t.includes('AIzaSy')) {
      console.error('❌ API Key exposta no frontend!');
    } else {
      console.log('✅ API Key segura');
    }
  })
```

#### B. Testar CORS

```javascript
// Fazer requisição de domínio diferente
fetch('http://localhost:3000/api/reviews')
  .then(r => r.json())
  .then(d => console.log(d))
  .catch(e => console.error('CORS Blocked:', e))
```

#### C. Testar Rate Limiting

```bash
# Fazer 100 requisições rápidas
for i in {1..100}; do
  curl http://localhost:3000/api/reviews &
done
```

---

### 8. TESTE DE ERRO

#### A. MONGO_URI inválido

No `.env`:
```env
MONGO_URI=mongodb://localhost:27017/wrong_db
```

Resultado esperado: Erro ao conectar

#### B. API Key inválida

```env
GOOGLE_API_KEY=invalid_key
```

Resultado: "API key not valid"

#### C. Place ID inválido

```env
GOOGLE_PLACE_ID=invalid_place_id
```

Resultado: "Invalid Place ID"

---

### 9. TESTE DO LAYOUT RESPONSIVO

#### Desktop (1920x1080)
- Grid com 3 colunas
- Header grande
- Todos elementos visíveis

#### Tablet (768x1024)
- Grid com 2 colunas
- Header médio
- Controles em 2 linhas

#### Mobile (375x812)
- Grid com 1 coluna
- Header pequeno
- Controles empilhados

**Testar no navegador:**
- Pressione F12
- Clique no ícone de dispositivo
- Selecione diferentes tamanhos

---

### 10. CHECKLIST DE TESTES

- [ ] API retorna reviews com sucesso
- [ ] Filtros funcionam (limit, minRating)
- [ ] Estatísticas exibem números corretos
- [ ] Landing page carrega sem erros
- [ ] Cards de reviews exibem fotos
- [ ] Estrelas aparecem com cores corretas
- [ ] Datas formatadas em português
- [ ] Botão "Atualizar" funciona
- [ ] Loading spinner aparece
- [ ] CRON executa diariamente
- [ ] MongoDB armazena dados corretamente
- [ ] API Key não aparece no frontend
- [ ] Responsivo em mobile, tablet, desktop
- [ ] Tratamento de erros exibe mensagens
- [ ] Health endpoint responde corretamente

---

Pronto! Você tem todas as ferramentas para testar completamente! 🧪🚀

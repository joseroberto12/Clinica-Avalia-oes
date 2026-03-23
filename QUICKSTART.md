## 🚀 INÍCIO RÁPIDO

Siga estes passos para colocar o projeto funcionando em 5 minutos:

### ✅ Pré-requisitos Instalados
- [ ] Node.js 14+
- [ ] MongoDB rodando
- [ ] Google API Key
- [ ] Place ID do seu estabelecimento

---

### 1️⃣ Instalar Dependências

```bash
npm install
```

---

### 2️⃣ Configurar .env

Renomeie `.env.example` para `.env` e preencha:

```env
MONGO_URI=mongodb://localhost:27017/google-reviews
GOOGLE_API_KEY=SEU_API_KEY_AQUI
GOOGLE_PLACE_ID=SEU_PLACE_ID_AQUI
PORT=3000
```

**Como obter:**
- **GOOGLE_API_KEY**: https://console.cloud.google.com → Create API Key
- **GOOGLE_PLACE_ID**: Google Maps → Procure seu estabelecimento → Copie Place ID

---

### 3️⃣ Iniciar o Servidor

```bash
# Desenvolvimento (auto-reload)
npm run dev

# Produção
npm start
```

**Esperado:**
```
✅ Conectado ao MongoDB com sucesso!
🚀 Servidor rodando em: http://localhost:3000
```

---

### 4️⃣ Acessar a Landing Page

Abra o navegador: **http://localhost:3000**

---

## 🔍 Testar Endpoints

```bash
# GET - Todas as avaliações
curl http://localhost:3000/api/reviews

# GET - Apenas 5 avaliações com rating >= 4
curl "http://localhost:3000/api/reviews?limit=5&minRating=4"

# GET - Estatísticas
curl http://localhost:3000/api/reviews/stats

# GET - Status do servidor
curl http://localhost:3000/api/health
```

---

## ⏰ Job CRON

- **Executado:** Diariamente às 00:00 (meia-noite)
- **O quê:** Busca avaliações do Google e atualiza MongoDB
- **Próxima execução:** Mostrada no console ao iniciar

Para alterar horário, edite `jobs/updateReviews.js`:

```javascript
// A cada 30 minutos (para testes)
cron.schedule('*/30 * * * *', updateReviews);

// Ao meio-dia
cron.schedule('0 12 * * *', updateReviews);
```

---

## 📊 Estrutura dos Dados

**Review armazenado no MongoDB:**
```json
{
  "_id": "ObjectId",
  "author": "João Silva",
  "rating": 5,
  "text": "Excelente atendimento!",
  "profilePhoto": "https://...",
  "time": 1694000000,
  "relativeTime": "há 2 semanas",
  "createdAt": "2024-03-23T10:30:00Z",
  "updatedAt": "2024-03-23T10:30:00Z"
}
```

---

## 🎨 Landing Page Features

✅ Cards responsivos com avaliações  
✅ Estrelas dinâmicas (1-5)  
✅ Filtrar por quantidade e rating mínimo  
✅ Estatísticas em tempo real  
✅ Fotos de perfil do Google  
✅ Datas formatadas em português  
✅ Loading spinner  
✅ Tratamento de erros  

---

## 🐛 Problemas Comuns

| Erro | Solução |
|------|---------|
| "Connection refused" | Inicie MongoDB: `mongod` |
| "API_KEY inválida" | Gere nova chave em console.cloud.google.com |
| "Porta 3000 em uso" | Altere em .env: `PORT=3001` |
| "Nenhuma avaliação" | Verifique Place ID e tente novamente |

---

## 📚 Documentação Completa

Veja `README.md` para:
- Estrutura detalhada do projeto
- Explicação de cada arquivo
- Todos os endpoints da API
- Deploy em produção
- Troubleshooting avançado

---

## 💡 Dicas

1. **Primeiro teste:** Rode `npm run dev`, acesse http://localhost:3000 e veja se as avaliações aparecem

2. **Atualizar manualmente:** Se precisar de reviews mais recentes, reinicie o servidor (executa atualização na inicialização)

3. **Verificar logs:** O console mostra todas as ações: conexões, buscas de API, erros

4. **Debug:** Use o navegador (F12 → Console) para ver erros do frontend

---

## 🎯 Próximos Passos

1. ✅ Testar localmente
2. 📤 Deploy em produção (Render, Heroku, DigitalOcean)
3. 🎨 Customizar CSS da landing page
4. 📊 Adicionar mais métricas/filtros
5. 🔔 Implementar notificações de atualização

---

Aproveite! 🚀

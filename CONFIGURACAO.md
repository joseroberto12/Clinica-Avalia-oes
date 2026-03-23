## 📋 GUIA DE CONFIGURAÇÃO

### 1. CONFIGURAÇÃO LOCAL (Desenvolvimento)

#### MongoDB Local

**Windows:**
```bash
# Instalar MongoDB
# Download: https://www.mongodb.com/try/download/community

# Iniciar serviço (como Admin)
mongod

# Em outro terminal, testar conexão
mongo

# Se aparecer "mongo 5.x.x" funcionou!
```

**.env para desenvolvimento local:**
```env
MONGO_URI=mongodb://localhost:27017/google-reviews
GOOGLE_API_KEY=SEU_API_KEY_AQUI
GOOGLE_PLACE_ID=SEU_PLACE_ID_AQUI
PORT=3000
NODE_ENV=development
```

---

### 2. CONFIGURAÇÃO MONGODB ATLAS (Nuvem)

#### Passos:

1. **Criar Conta:**
   - Acesse https://www.mongodb.com/cloud/atlas
   - Clique "Try Free"
   - Sign up com email

2. **Criar Cluster:**
   - Clique "Build a Database"
   - Escolha plan "Free"
   - Selecione região (ex: São Paulo)
   - Create Cluster

3. **Configurar Segurança:**
   - Network Access → Add IP Address → Allow Access from Anywhere
   - Database Access → Add User → Username/Password
   - Salve as credenciais

4. **Obter URI de Conexão:**
   - Clique "Connect"
   - "Connect your application"
   - Copie URI com formato:
     ```
     mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/database?retryWrites=true&w=majority
     ```

**.env com MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/google-reviews?retryWrites=true&w=majority
GOOGLE_API_KEY=SEU_API_KEY_AQUI
GOOGLE_PLACE_ID=SEU_PLACE_ID_AQUI
PORT=3000
NODE_ENV=production
```

---

### 3. COMO OBTER GOOGLE API KEY

#### Passo a Passo:

1. **Acessar Console Cloud:**
   - Vá para https://console.cloud.google.com
   - Clique "Select a Project" → "NEW PROJECT"
   - Nome: "Google Reviews Cache"
   - Create

2. **Ativar Places API:**
   - Acesse: https://console.cloud.google.com/marketplace
   - Procure "Places API"
   - Clique e selecione seu projeto
   - Clique "ENABLE"

3. **Criar API Key:**
   - Menu (≡) → "Credentials"
   - "CREATE CREDENTIALS" → "API Key"
   - Copie a chave (exclua aspas)

4. **Restringir Key (Segurança):**
   - Clique na chave criada
   - "Application restrictions" → "IP addresses"
   - Adicione seu IP (ou deixe em branco para testes)
   - "API restrictions" → Selecione "Places API"
   - Save

**Segurança (IMPORTANTE):**
- Nunca compartilhe a API Key
- Use quotas/limites para evitar custos
- Regenere periodicamente
- Se vazar, delete e crie nova

---

### 4. COMO OBTER PLACE ID

#### Método 1: Google Maps

1. Abra https://www.google.com/maps
2. Procure seu estabelecimento
3. Clique no resultado
4. URL terá: `.../place/ChIJ...` 
5. O `ChIJ...` é o Place ID

#### Método 2: Google Maps Platform

1. Vá para https://developers.google.com/maps/documentation/places/web-service/overview
2. Use "Place Search" ou "Nearby Search"
3. Encontre seu estabelecimento

#### Método 3: Teste com Postman

```bash
# Substitua API_KEY e coordenadas
https://maps.googleapis.com/maps/api/place/nearbysearch/json?
  location=-23.5505,-46.6333
  &radius=100
  &keyword=clinica
  &key=API_KEY
```

---

### 5. VARIÁVEIS DE AMBIENTE COMPLETAS

```env
# ===== MONGODB =====
# Local
MONGO_URI=mongodb://localhost:27017/google-reviews

# MongoDB Atlas (recomendado para produção)
# MONGO_URI=mongodb+srv://usuario:senha@cluster0.xxxxx.mongodb.net/google-reviews?retryWrites=true&w=majority

# ===== GOOGLE PLACES API =====
# Obter em: https://console.cloud.google.com
GOOGLE_API_KEY=AIzaSyD1234567890abcdefghijklmnop_EXAMPLE

# Place ID do seu estabelecimento
# Obter em: https://www.google.com/maps
GOOGLE_PLACE_ID=ChIJ1234567890abcdefghijklmnop

# ===== SERVIDOR =====
# Porta local
PORT=3000

# Ambiente: development, production, staging
NODE_ENV=development

# ===== OPCIONAL =====
# Para logs detalhados
DEBUG=app:*

# Timeout de requisições (ms)
REQUEST_TIMEOUT=10000

# Limite de reviews por requisição
MAX_REVIEWS_PER_REQUEST=100

# Horário do CRON (0 0 * * * = 00:00 todos os dias)
CRON_SCHEDULE=0 0 * * *
```

---

### 6. VALIDAR CONFIGURAÇÃO

Crie `test-config.js`:

```javascript
require('dotenv').config();

console.log('🔍 Verificando configuração...\n');

// Verificar variáveis obrigatórias
const required = ['MONGO_URI', 'GOOGLE_API_KEY', 'GOOGLE_PLACE_ID'];
let valid = true;

for (const env of required) {
  const value = process.env[env];
  const status = value ? '✅' : '❌';
  const display = value ? value.substring(0, 30) + '...' : 'NÃO CONFIGURADO';
  
  console.log(`${status} ${env}: ${display}`);
  if (!value) valid = false;
}

console.log('\n' + (valid ? '✅ Tudo configurado!' : '❌ Faltam variáveis'));

process.exit(valid ? 0 : 1);
```

**Executar teste:**
```bash
node test-config.js
```

---

### 7. DIFERENÇAS ENTRE AMBIENTES

| Aspecto | Desenvolvimento | Produção |
|--------|-----------------|----------|
| Banco | MongoDB Local | MongoDB Atlas |
| Porta | 3000 | 80/443 |
| NODE_ENV | development | production |
| Logs | Verboso | Resumido |
| CRON | Pode ser frequente | Uma vez/dia |
| API Key | Sem restrições | Por IP |
| DB Backups | Manual | Automático |

---

### 8. TROUBLESHOOTING DE CONFIGURAÇÃO

| Problema | Causa | Solução |
|----------|-------|--------|
| "Connect ECONNREFUSED" | MongoDB não rodando | `mongod` ou verifique Atlas |
| "invalid connection string" | MONGO_URI malformado | Copie da documentação oficial |
| "API key not valid" | Key incorreta ou API não ativada | Regenere em console.cloud.google.com |
| "Invalid Place ID" | Place ID errado | Verifique em Google Maps |
| "CORS error" | Origem não permitida | Adicione domínio em Google Console |

---

### 9. CHECKLISTA DE DEPLOY

Antes de fazer deploy, verifique:

- [ ] .env configurado com valores de produção
- [ ] MongoDB Atlas com backups habilitados
- [ ] API Key com restrições por IP
- [ ] Domínio configurado (se aplicável)
- [ ] SSL/HTTPS ativado
- [ ] Rate limiting configurado
- [ ] Logs e monitoring ativados
- [ ] Teste de atualização CRON funcionando
- [ ] Landing page carregando corretamente
- [ ] API health endpoint respondendo

---

Pronto! Com estas configurações, seu projeto está seguro e pronto para produção! 🚀

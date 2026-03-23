## 🎬 COMECE AQUI!

### Bem-vindo ao Seu Novo Sistema de Avaliações! 🎉

Este arquivo é seu **ponto de entrada**. Siga os passos abaixo para rodar o projeto em minutos.

---

## ⚡ Quick Start (3 Minutos)

Se você já tem Node.js e MongoDB instalados:

```bash
# 1. Instalar dependências
npm install

# 2. Copiar e configurar .env
copy .env.example .env
# Edite .env e adicione suas credenciais (GOOGLE_API_KEY, GOOGLE_PLACE_ID, MONGO_URI)

# 3. Rodar servidor
npm run dev

# 4. Abrir navegador
# Acesse: http://localhost:3000
```

**Pronto! 🚀**

---

## 📋 Checklist de Pré-requisitos

Antes de começar, verifique:

- [ ] **Node.js 14+** instalado
  ```bash
  node --version  # deve aparecer v14 ou maior
  npm --version   # deve aparecer 6 ou maior
  ```
  
- [ ] **MongoDB** funcionando
  - **Local:** `mongod` em execução
  - **Cloud:** MongoDB Atlas pronto (https://www.mongodb.com/cloud/atlas)

- [ ] **Google API Key** obtida
  - Acesse: https://console.cloud.google.com
  - Ative "Places API"
  - Crie uma chave de API

- [ ] **Place ID** do seu estabelecimento
  - Google Maps → Procure seu local
  - Copie o ID da URL

---

## 🔧 Configuração em Detalhes

### Passo 1: Copiar .env

```bash
# Windows PowerShell
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

### Passo 2: Editar .env

Abra o arquivo `.env` e configure:

```env
# MongoDB
# Opção 1: Local
MONGO_URI=mongodb://localhost:27017/google-reviews

# Opção 2: Atlas (nuvem)
# MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/google-reviews

# Google Places API - OBRIGATÓRIO
GOOGLE_API_KEY=AIzaSy_SUA_CHAVE_COMPLETA_AQUI
GOOGLE_PLACE_ID=ChIJ_SEU_PLACE_ID_AQUI

# Porta (opcional, padrão 3000)
PORT=3000
```

### Passo 3: Validar Configuração

```bash
node validate-setup.js
```

Você verá um relatório:
```
✅ TUDO PERFEITO! O projeto está pronto para rodar!
```

---

## ▶️ Iniciando o Servidor

### Modo Desenvolvimento (Com auto-reload)

```bash
npm run dev
```

Você verá:
```
✅ Conectado ao MongoDB com sucesso!
🚀 Servidor rodando em: http://localhost:3000
📱 Abra seu navegador e acesse a landing page

Endpoints disponíveis:
  GET  /                    - Landing page
  GET  /api/reviews         - Listar todas as avaliações
  GET  /api/reviews/stats   - Estatísticas
  GET  /api/health          - Status do servidor
```

### Modo Produção

```bash
npm start
```

---

## 🌐 Acessar a Landing Page

1. Abra seu navegador (Chrome, Firefox, Edge, Safari)
2. Digite na URL: **http://localhost:3000**
3. Veja suas avaliações do Google exibidas! 🎨

---

## 🧪 Testar os Endpoints

### No Terminal (Powershell/CMD/Bash)

```bash
# Listar todas as avaliações
curl http://localhost:3000/api/reviews

# Filtrar: 5 reviews com rating >= 4
curl "http://localhost:3000/api/reviews?limit=5&minRating=4"

# Ver estatísticas
curl http://localhost:3000/api/reviews/stats

# Verificar status
curl http://localhost:3000/api/health
```

### No Navegador

Abra o console (F12) e execute:

```javascript
// Buscar reviews
fetch('/api/reviews')
  .then(r => r.json())
  .then(d => console.log(d))

// Ver estatísticas
fetch('/api/reviews/stats')
  .then(r => r.json())
  .then(d => console.log(d))
```

---

## 📖 Documentação por Caso de Uso

Escolha o arquivo que mais se aplica:

### "Quero começar rapidinho!"
👉 Leia: **QUICKSTART.md** (5 min)

### "Não entendo de programação"
👉 Leia: **RESUMO.md** (explicação visual)

### "Preciso configurar tudo do zero"
👉 Leia: **CONFIGURACAO.md** (passo a passo)

### "Quero entender a arquitetura"
👉 Leia: **ARQUITETURA.md** (diagramas)

### "Preciso testar antes de usar"
👉 Leia: **TESTES.md** (exemplos)

### "Quero documentação completa"
👉 Leia: **README.md** (tudo!)

### "Quero saber quais são as features"
👉 Leia: **FEATURES.md** (lista)

---

## 🆘 Problemas Comuns

### ❌ "Port 3000 already in use"
A porta 3000 já está sendo usada.

**Solução:**
```bash
# Usar outra porta
# Edite .env e altere PORT=3001
# Depois acesse http://localhost:3001
```

### ❌ "MongoDB connection refused"
MongoDB não está rodando.

**Solução:**
```bash
# Iniciar MongoDB
mongod

# Ou usar MongoDB Atlas (nuvem)
# Altere MONGO_URI em .env
```

### ❌ "API_KEY invalid"
Chave Google inválida ou não configurada.

**Solução:**
1. Gere nova chave em https://console.cloud.google.com
2. Copie a chave completa (sem espaços)
3. Cole em GOOGLE_API_KEY no .env

### ❌ "Nenhuma avaliação aparece"
Place ID incorreto ou nenhum review no Google.

**Solução:**
1. Verifique Place ID no Google Maps
2. Certifique-se de ter reviews no Google
3. Aguarde atualização CRON (00:00) ou reinicie servidor

---

## 🔄 Como Funciona (Resumo)

```
1. Você acessa http://localhost:3000
   ↓
2. Landing page carrega
   ↓
3. Faz request a /api/reviews
   ↓
4. Backend consulta MongoDB
   ↓
5. Reviews aparecem em cards na tela
   ↓
6. Diariamente às 00:00, CRON busca novas reviews do Google
   e atualiza o MongoDB automaticamente
```

---

## 🚀 Próximos Passos Recomendados

### Fase 1: Exploração (Hoje)
- [ ] Rodar o projeto em desenvolvimento
- [ ] Acessar http://localhost:3000
- [ ] Testar os filtros
- [ ] Verificar console (F12)

### Fase 2: Customização (Próximos dias)
- [ ] Mudar cores/fonts no CSS
- [ ] Adicionar seu logo
- [ ] Customizar mensagens
- [ ] Ajustar horário CRON

### Fase 3: Deploy (Próxima semana)
- [ ] Criar conta em Render ou Heroku
- [ ] Fazer deploy do projeto
- [ ] Configurar MongoDB Atlas
- [ ] Ir live! 🎉

---

## 💡 Dicas Importantes

### ✅ DO's
- ✅ Use `.env` para variáveis sensíveis
- ✅ Nunca commite `.env` no Git
- ✅ Mantenha backup de Place ID
- ✅ Monitore logs da aplicação
- ✅ Teste em produção antes de ir live

### ❌ DON'Ts
- ❌ Não exponha API Key no frontend
- ❌ Não altere a estrutura sem entender
- ❌ Não commite `node_modules`
- ❌ Não use credenciais reais em exemplos
- ❌ Não ignore mensagens de erro

---

## 📞 Obter Ajuda

Se algo não funcionar:

1. **Execute o validador:**
   ```bash
   node validate-setup.js
   ```
   Ele mostrará exatamente o que falta

2. **Consulte a documentação:**
   - Procure seu problema em `TESTES.md` > Troubleshooting
   - Leia `CONFIGURACAO.md` para detalhes

3. **Verifique os logs:**
   - Console do Node.js mostra erros
   - Console do navegador (F12) mostra problemas frontend
   - Banco de dados com `mongo` ou MongoDB Compass

---

## 🎓 Para Aprender Mais

### Tecnologias Usadas
- **Express.js:** https://expressjs.com
- **MongoDB:** https://www.mongodb.com/docs
- **Mongoose:** https://mongoosejs.com
- **node-cron:** https://www.npmjs.com/package/node-cron
- **Google Places API:** https://developers.google.com/maps/documentation/places

### Recursos Recomendados
- Node.js Official: https://nodejs.org/docs
- Express Guide: https://expressjs.com/en/guide/routing.html
- MongoDB Learn: https://docs.mongodb.com/manual

---

## 🎉 Pronto!

Você tem tudo o que precisa. Agora é só:

1. **npm install** 📦
2. **Configurar .env** ⚙️
3. **npm run dev** 🚀
4. **Abrir http://localhost:3000** 🌐
5. **Aproveitar!** ✨

---

## 📊 Arquivos Importantes

| Arquivo | Quando Ler |
|---------|-----------|
| `RESUMO.md` | Quero entender o projeto |
| `QUICKSTART.md` | Tenho 5 minutos |
| `CONFIGURACAO.md` | Preciso configurar |
| `ARQUITETURA.md` | Sou arquiteto/tech lead |
| `TESTES.md` | Preciso de exemplos |
| `README.md` | Quero documentação completa |
| `FEATURES.md` | Quero saber as features |

---

## ✅ Conclusão

Parabéns! Você tem um **sistema profissional, completo e pronto para produção** de avaliações do Google com:

✨ Backend robusto  
⚡ Frontend bonito  
💾 Cache com MongoDB  
🤖 Atualização automática  
📚 Documentação completa  

**Bom desenvolvimento! 🚀**

---

*Desenvolvido com ❤️ para tornar sua clínica visível online*

*Última atualização: 23 de março de 2026*

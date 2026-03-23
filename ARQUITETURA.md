## 🏗️ ARQUITETURA DO PROJETO

### Diagrama de Fluxo Geral

```
┌─────────────────────────────────────────────────────────────────┐
│                     LANDING PAGE (Browser)                      │
│                    public/index.html                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  • Exibe avaliações em cards                             │   │
│  │  • Filtros (limite, rating mínimo)                       │   │
│  │  • Carrega a cada 5 minutos                              │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────────────────┘
                   │ fetch /api/reviews
                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER (Node.js)                     │
│                         app.js                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  GET /api/reviews          → routes/reviewRoutes.js     │   │
│  │  GET /api/reviews/stats    → queries ao MongoDB         │   │
│  │  GET /api/reviews/:id      → retorna 1 review           │   │
│  │  GET /api/health           → status do servidor         │   │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────────────────┘
                   │ Query
                   ▼
┌─────────────────────────────────────────────────────────────────┐
│              MONGODB (Cache/Banco de Dados)                     │
│                    Database: google-reviews                      │
│              Collection: reviews                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Documents:                                              │   │
│  │  • author: String                                        │   │
│  │  • rating: Number (1-5)                                  │   │
│  │  • text: String                                          │   │
│  │  • profilePhoto: URL                                     │   │
│  │  • time: Timestamp                                       │   │
│  │  • timestamps: createdAt, updatedAt                      │   │
│  │                                                          │   │
│  │  Índices:                                                │   │
│  │  • rating, time (ordenação)                              │   │
│  │  • author (busca)                                        │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┬┘
                                                                  │
                                 Atualização CRON (1x por dia)   │
                                                                  │
            ┌─────────────────────────────────────────────────────┘
            │
            ▼
    ┌──────────────────────────────┐
    │  jobs/updateReviews.js       │
    │  (Node-cron Job)             │
    │                              │
    │  Executa: 0 0 * * * (00:00)  │
    │  • Delete antigas             │
    │  • Fetch Google API           │
    │  • Insert novas               │
    └──────────┬───────────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │ services/googleService.js    │
    │ (Google Places API)          │
    │                              │
    │ • Validações                 │
    │ • HTTP Request               │
    │ • Parsing resposta           │
    │ • Tratamento de erro         │
    └──────────┬───────────────────┘
               │
               ▼
    ┌──────────────────────────────┐
    │  Google Cloud Platform       │
    │  Places API                  │
    │                              │
    │  Input: Place ID + API Key   │
    │  Output: Reviews JSON        │
    └──────────────────────────────┘
```

---

### Estrutura de Arquivos Detalhada

```
ProjetoClinica 2/
│
├── 📦 DEPENDÊNCIAS E CONFIG
│   ├── package.json              ← npm install (dependências)
│   ├── package-lock.json         ← lock file (auto-gerado)
│   ├── .env                      ← VARIÁVEIS SECRETAS (não commitar!)
│   ├── .env.example              ← template do .env
│   └── .gitignore                ← arquivos a não versionar
│
├── 📚 DOCUMENTAÇÃO
│   ├── README.md                 ← Documentação completa
│   ├── QUICKSTART.md             ← Início rápido em 5 min
│   ├── CONFIGURACAO.md           ← Guia de configuração
│   ├── TESTES.md                 ← Exemplos de testes
│   └── ARQUITETURA.md            ← Este arquivo
│
├── 🚀 SERVIDOR PRINCIPAL
│   └── app.js                    ← Inicialização do Express
│        • Carrega .env
│        • Conecta ao MongoDB
│        • Inicia servidor HTTP
│        • Configura middleware
│        • Inicia job CRON
│        • Graceful shutdown
│
├── 📊 MODELS (Mongoose)
│   └── models/Review.js
│        • Schema de avaliação
│        • Validações
│        • Índices MongoDB
│        • Timestamps automáticos
│
├── 🔌 SERVIÇOS (Lógica de Negócio)
│   └── services/googleService.js
│        • fetchGoogleReviews()
│        • formatGoogleReviews()
│        • Integração Google API
│        • Tratamento de erros
│
├── ⏰ JOBS (Tarefas Agendadas)
│   └── jobs/updateReviews.js
│        • updateReviews() → executa atualização
│        • startUpdateJob() → inicia CRON
│        • stopUpdateJob() → para CRON
│        • Padrão CRON customizável
│
├── 🛣️ ROTAS (Endpoints API)
│   └── routes/reviewRoutes.js
│        • GET /api/reviews
│        • GET /api/reviews/stats
│        • GET /api/reviews/:id
│        • GET /api/reviews/health/status
│        • Filtros e agregações
│
└── 🎨 FRONTEND (Estático)
    └── public/index.html
         • HTML semântico
         • CSS responsivo (mobile-first)
         • JavaScript vanilla
         • Fetch de dados
         • Renderização dinâmica
         • Event listeners
         • Tratamento de erros
```

---

### Fluxo de Dados (Sequence Diagram)

```
┌────────────┐       ┌─────────────┐       ┌──────────┐       ┌─────────┐
│  Browser   │       │   Express   │       │ MongoDB  │       │ Google  │
└─────┬──────┘       └──────┬──────┘       └────┬─────┘       └────┬────┘
      │                     │                   │                   │
      │─── GET / ──────────>│                   │                   │
      │                     │                   │                   │
      │<─── index.html ─────│                   │                   │
      │                     │                   │                   │
      │─ fetch /api/reviews─>│                   │                   │
      │                     │                   │                   │
      │                     │─── find({}) ─────>│                   │
      │                     │                   │                   │
      │                     │<─ [reviews] ──────│                   │
      │                     │                   │                   │
      │<─ JSON response ────│                   │                   │
      │                     │                   │                   │
      │ (renderiza cards)   │                   │                   │
      │                     │                   │                   │
      │                     │ [CRON - 00:00]    │                   │
      │                     │─────────────────>fetch Google Places  │
      │                     │                   │                   │
      │                     │                   │                   <── API Response
      │                     │                   │                   │
      │                     │<─────── Reviews ──────────────────────│
      │                     │                   │                   │
      │                     │─ delete all ─────>│                   │
      │                     │                   │                   │
      │                     │<── confirmed ─────│                   │
      │                     │                   │                   │
      │                     │─ insert many ────>│                   │
      │                     │                   │                   │
      │                     │<─ confirmed ──────│                   │
      │                     │                   │                   │
      │ [refresh page]      │                   │                   │
      │─ fetch /api/reviews─>│                   │                   │
      │                     │─ find({}) ────────>│                   │
      │                     │<─ [NEW] ──────────│                   │
      │<─ Updated JSON ─────│                   │                   │
```

---

### Estados de Execução

```
INICIALIZAÇÃO:
└── app.js start
    ├── .env load
    ├── MongoDB connect
    │   ├── Local: mongodb://localhost:27017
    │   └── Atlas: mongodb+srv://user:pass@cluster
    ├── Express server start
    │   └── Listen on PORT 3000
    ├── CRON job start
    │   └── Schedule: 0 0 * * * (00:00)
    └── Ready for requests ✅

OPERAÇÃO NORMAL:
├── User Browser
│   ├── GET / → index.html
│   └── fetch /api/reviews → JSON
├── Database
│   └── Query, Filter, Sort
└── Response Cycle

ATUALIZAÇÃO DIÁRIA (00:00):
├── CRON trigger
├── fetchGoogleReviews
│   ├── API request
│   ├── Parse response
│   └── Format data
├── Delete old reviews
├── Insert new reviews
├── Update stats
└── Log completion

SHUTDOWN (Ctrl+C):
├── Stop CRON job
├── MongoDB disconnect
└── Process exit ✅
```

---

### Fluxo de Segurança

```
🔐 VARIÁVEIS SENSÍVEIS
│
├── .env file (local)
│   ├── GOOGLE_API_KEY
│   ├── MONGO_URI
│   └── GOOGLE_PLACE_ID
│
├── Backend (Node.js)
│   ├── Carrega de .env via dotenv
│   ├── process.env.GOOGLE_API_KEY
│   └── Nunca expõe no response
│
└── Frontend (HTML/JS)
    ├── Nunca tem acesso às keys
    ├── Usa endpoints públicos
    └── /api/reviews (sem keys)

✅ API Key apenas no backend
✅ Banco de dados seguro
✅ Frontend recebe dados processados
```

---

### Ciclo de Vida do Review

```
1. CRIAÇÃO (Google Places)
   └── User avalia no Google
       └── Data salva em Google Cloud

2. BUSCA (CRON Job - Daily)
   └── Job executa às 00:00
       └── Calls Google Places API
       └── Recebe reviews JSON

3. FORMATAÇÃO (Service Layer)
   └── Mapeia campos Google → Nosso schema
       └── author, rating, text, profilePhoto, time

4. ARMAZENAMENTO (MongoDB)
   └── Insert many reviews
       └── Cria índices
       └── Auto timestamps

5. ENTREGA (Backend API)
   └── Frontend fetch /api/reviews
       └── Express query MongoDB
       └── Retorna JSON estruturado

6. EXIBIÇÃO (Frontend)
   └── JavaScript renderiza cards
       └── CSS estiliza
       └── User vê avaliações formatadas
```

---

### Performance e Cache

```
SEM CACHE (Sem MongoDB):
┌─────────────────────────────┐
│ User visita 1000x por dia   │
├─────────────────────────────┤
│ → 1000 chamadas Google API  │
│ → $$ Custos altos!          │
│ → Rate limiting             │
│ → Lentidão                  │
└─────────────────────────────┘

COM CACHE (MongoDB):
┌─────────────────────────────┐
│ User visita 1000x por dia   │
├─────────────────────────────┤
│ → 1 chamada Google API      │
│ → 999 reads MongoDB (grátis)│
│ → Rápido                    │
│ → Barato                    │
└─────────────────────────────┘

ECONOMIA: ~99% de chamadas API
TEMPO: 100x mais rápido
CUSTO: 1/100 do preço original
```

---

### Escalabilidade Futura

```
ATUAL:
└── 1 Place ID → 1 Clínica

ESCALAR PARA MÚLTIPLAS CLÍNICAS:
├── Adicionar field "clinicaId" ao Review
├── CRON loop sobre array de clínicas
└── Frontend com seletor de clínica

Exemplo:
[
  { clinicaId: 1, placeId: "ChIJ..." },
  { clinicaId: 2, placeId: "ChIJ..." },
  { clinicaId: 3, placeId: "ChIJ..." }
]

ADICIONAR AUTENTICAÇÃO:
├── Middleware JWT
├── Roles (admin, user)
└── Proteção de rotas

ADICIONAR MODERAÇÃO:
├── Campos: approved, flagged
├── Admin dashboard
└── Filtro aprovações

ADICIONAR ANALYTICS:
├── Rastreamento de cliques
├── Conversões
├── Heatmap
└── Dashboard

ADICIONAR NOTIFICAÇÕES:
├── Email de novas avaliações
├── Push notifications
└── Webhooks
```

---

Espero que esta arquitetura visual ajude a entender como tudo se conecta! 🏗️✨


/**
 * ====================================================
 * LANDING PAGE COM AVALIAÇÕES DO GOOGLE
 * Sistema de Cache com MongoDB
 * ====================================================
 * 
 * Este é o arquivo principal que:
 * 1. Configura o Express
 * 2. Conecta ao MongoDB
 * 3. Inicia o servidor
 * 4. Agenda o job de atualização CRON
 * 
 * Variáveis de ambiente obrigatórias:
 * - MONGO_URI: conexão com MongoDB
 * - GOOGLE_API_KEY: chave da API do Google
 * - GOOGLE_PLACE_ID: ID do lugar no Google
 * - PORT: porta do servidor (padrão: 3000)
 */

require('dotenv').config(); // Carregar variáveis de .env
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

// Importar rotas e jobs
const reviewRoutes = require('./routes/reviewRoutes');
const { startUpdateJob, stopUpdateJob, updateReviews } = require('./jobs/updateReviews');

// ====================================================
// CONFIGURAÇÃO
// ====================================================

const app = express();
const PORT = process.env.PORT || 3000;

// Validar variáveis de ambiente críticas
const requiredEnvVars = ['MONGO_URI', 'GOOGLE_API_KEY', 'GOOGLE_PLACE_ID'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`❌ ERRO: Variável de ambiente '${envVar}' não configurada`);
    console.error(`Configure no arquivo .env na raiz do projeto`);
    process.exit(1);
  }
}

// ====================================================
// MIDDLEWARE
// ====================================================

// Parse JSON
app.use(express.json());

// Parse URL encoded
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (HTML, CSS, JS) da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString('pt-BR')} | ${req.method} ${req.path}`);
  next();
});

// ====================================================
// CONEXÃO COM MONGODB
// ====================================================

async function connectMongoDB() {
  try {
    console.log('🔌 Conectando ao MongoDB...');
    
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Conectado ao MongoDB com sucesso!');
    return true;

  } catch (error) {
    console.error('❌ Erro ao conectar no MongoDB:', error.message);
    console.error('💡 Verifique se:');
    console.error('   1. MongoDB está rodando localmente ou remoto está acessível');
    console.error('   2. MONGO_URI está correto no arquivo .env');
    console.error('   3. Credentials de autenticação estão corretos (se aplicável)');
    return false;
  }
}

// ====================================================
// ROTAS
// ====================================================

// Rota principal - servir a landing page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rotas da API de reviews
app.use('/api/reviews', reviewRoutes);

// Rota de health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    mongodb: mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado'
  });
});

// Tratamento de rotas não encontradas
app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada',
    path: req.path,
    method: req.method
  });
});

// ====================================================
// INICIALIZAÇÃO DO SERVIDOR
// ====================================================

let cronJob; // Variável para armazenar o job CRON

async function startServer() {
  try {
    // Conectar ao MongoDB
    const mongoConnected = await connectMongoDB();
    
    if (!mongoConnected) {
      console.error('❌ Falha na conexão com MongoDB. Encerrando...');
      process.exit(1);
    }

    // Iniciar servidor Express
    app.listen(PORT, () => {
      console.log(`\n🚀 Servidor rodando em: http://localhost:${PORT}`);
      console.log(`📱 Abra seu navegador e acesse a landing page\n`);
    });

    // Iniciar job CRON
    console.log('\n⏰ Configurando agendamento automático...');
    cronJob = startUpdateJob(true); // true = executar atualização imediatamente
    
    console.log('\n✅ Sistema iniciado com sucesso!\n');
    console.log('Endpoints disponíveis:');
    console.log('  GET  /                    - Landing page');
    console.log('  GET  /api/reviews         - Listar todas as avaliações');
    console.log('  GET  /api/reviews/stats   - Estatísticas das avaliações');
    console.log('  GET  /api/health          - Status do servidor\n');

  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error.message);
    process.exit(1);
  }
}

// ====================================================
// GRACEFUL SHUTDOWN
// ====================================================

// Tratamento para encerramento gracioso (Ctrl+C)
process.on('SIGINT', async () => {
  console.log('\n\n⏹️  Encerrando aplicação...');

  try {
    // Parar job CRON
    if (cronJob) {
      stopUpdateJob(cronJob);
    }

    // Desconectar do MongoDB
    await mongoose.disconnect();
    console.log('✅ Desconectado do MongoDB');

    console.log('👋 Aplicação encerrada com sucesso!\n');
    process.exit(0);

  } catch (error) {
    console.error('❌ Erro ao encerrar:', error.message);
    process.exit(1);
  }
});

// ====================================================
// INICIAR
// ====================================================

startServer();

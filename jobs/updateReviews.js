const cron = require('node-cron');
const Review = require('../models/Review');
const { fetchGoogleReviews } = require('../services/googleService');

/**
 * Job de atualização automática de avaliações
 * 
 * Executado via Node-cron em um cronograma específico.
 * Padrão CRON: "0 0 * * *" = 00:00 (meia-noite) todos os dias
 * 
 * Fluxo:
 * 1. Busca avaliações atuais da API do Google
 * 2. Apaga as antigas do MongoDB
 * 3. Salva as novas no banco
 * 4. Log de sucesso/erro
 */

/**
 * Função que executa a atualização de reviews
 */
async function updateReviews() {
  try {
    console.log('\n========================================');
    console.log('🔄 [CRON] Iniciando atualização de reviews...');
    console.log('⏰ Horário:', new Date().toLocaleString('pt-BR'));
    console.log('========================================\n');

    // Validar variáveis de ambiente
    const placeId = process.env.GOOGLE_PLACE_ID;
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!placeId || !apiKey) {
      throw new Error('Variáveis de ambiente não configuradas: GOOGLE_PLACE_ID e GOOGLE_API_KEY');
    }

    // 1️⃣ Buscar avaliações da API do Google
    const freshReviews = await fetchGoogleReviews(placeId, apiKey);

    if (!freshReviews || freshReviews.length === 0) {
      console.warn('⚠️  Nenhuma avaliação retornada da API');
      return;
    }

    // 2️⃣ Apagar reviews antigos do banco
    const deleteResult = await Review.deleteMany({});
    console.log(`🗑️  ${deleteResult.deletedCount} avaliações antigas removidas do banco`);

    // 3️⃣ Salvar novas avaliações
    const savedReviews = await Review.insertMany(freshReviews);
    console.log(`💾 ${savedReviews.length} novas avaliações salvas no MongoDB`);

    // 4️⃣ Obter estatísticas
    const totalReviews = await Review.countDocuments({});
    const averageRating = await Review.aggregate([
      {
        $group: {
          _id: null,
          avgRating: { $avg: '$rating' }
        }
      }
    ]);

    const avgRating = averageRating[0]?.avgRating.toFixed(1) || 0;

    console.log(`\n✅ Atualização concluída com sucesso!`);
    console.log(`📊 Total de avaliações no banco: ${totalReviews}`);
    console.log(`⭐ Avaliação média: ${avgRating}/5`);
    console.log(`📅 Próxima atualização: amanhã às 00:00`);
    console.log('========================================\n');

  } catch (error) {
    console.error('\n❌ ERRO na atualização de reviews:', error.message);
    console.error('📍 Stack:', error.stack);
    console.error('⏰ Tentaremos novamente amanhã às 00:00');
    console.log('========================================\n');
  }
}

/**
 * Inicia o job de CRON para atualização automática
 * 
 * @param {boolean} runOnInit - Se true, executa atualização imediatamente ao iniciar
 * @returns {object} Objeto do agendamento CRON
 * 
 * Padrão CRON explicado:
 * "0 0 * * *"
 *  │ │ │ │ └── Dia da semana (0-6, 0=domingo)
 *  │ │ │ └──── Mês (1-12)
 *  │ │ └────── Dia do mês (1-31)
 *  │ └──────── Hora (0-23)
 *  └────────── Minuto (0-59)
 */
function startUpdateJob(runOnInit = false) {
  try {
    // Se runOnInit for true, executa atualização imediatamente
    if (runOnInit) {
      console.log('🚀 Executando atualização inicial...');
      updateReviews();
    }

    // Agenda para executar diariamente às 00:00 (meia-noite)
    // Você pode alterar o padrão conforme necessidade:
    // "*/30 * * * *" = a cada 30 minutos (para testes)
    // "0 * * * *" = a cada hora
    // "0 12 * * *" = todos os dias ao meio-dia
    const job = cron.schedule('0 0 * * *', () => {
      updateReviews();
    });

    console.log('✅ Job CRON de atualização iniciado!');
    console.log('🔄 Agendamento: Diariamente às 00:00 (meia-noite)');

    return job;

  } catch (error) {
    console.error('❌ Erro ao iniciar job CRON:', error.message);
    throw error;
  }
}

/**
 * Para o job de CRON
 * Útil para graceful shutdown da aplicação
 */
function stopUpdateJob(job) {
  if (job) {
    job.stop();
    job.destroy();
    console.log('⏹️  Job CRON parado');
  }
}

module.exports = {
  updateReviews,
  startUpdateJob,
  stopUpdateJob
};

const axios = require('axios');

/**
 * Serviço responsável por comunicação com a Google Places API
 * Busca avaliações usando Place Details
 */

const GOOGLE_PLACES_API_URL = 'https://maps.googleapis.com/maps/api/place/details/json';

/**
 * Busca avaliações do lugar especificado via Google Places API
 * 
 * @param {string} placeId - ID do lugar do Google (variável de ambiente)
 * @param {string} apiKey - Chave da API do Google (variável de ambiente)
 * @returns {Promise<Array>} Array formatado de avaliações
 * 
 * Exemplo de resposta:
 * [
 *   {
 *     author: "João Silva",
 *     rating: 5,
 *     text: "Excelente atendimento!",
 *     profilePhoto: "https://...",
 *     time: 1694000000
 *   }
 * ]
 */
async function fetchGoogleReviews(placeId, apiKey) {
  try {
    // Validar parâmetros obrigatórios
    if (!placeId || !apiKey) {
      throw new Error('Place ID e API Key são obrigatórios. Configure .env com GOOGLE_PLACE_ID e GOOGLE_API_KEY');
    }

    console.log('🔄 Buscando avaliações do Google Places...');

    // Fazer requisição à API do Google
    // fields: especifica quais dados queremos retornar (reduz custos de quota)
    const response = await axios.get(GOOGLE_PLACES_API_URL, {
      params: {
        place_id: placeId,
        key: apiKey,
        fields: 'reviews,rating,review'
      },
      timeout: 10000 // timeout de 10 segundos
    });

    // Validar resposta da API
    if (response.data.status !== 'OK') {
      throw new Error(`Erro na API do Google: ${response.data.status} - ${response.data.error_message || ''}`);
    }

    // Extrair e formatar as avaliações
    const reviews = response.data.result.reviews || [];

    console.log(`✅ ${reviews.length} avaliações encontradas`);

    // Mapear dados da API do Google para nosso formato
    return formatGoogleReviews(reviews);

  } catch (error) {
    console.error('❌ Erro ao buscar avaliações do Google:', error.message);
    
    // Re-lançar erro para tratamento superior
    throw new Error(`Falha ao buscar reviews: ${error.message}`);
  }
}

/**
 * Formata as avaliações retornadas pela API do Google
 * Adapta a estrutura de dados para nosso model MongoDB
 * 
 * @param {Array} googleReviews - Array bruto de reviews do Google
 * @returns {Array} Array formatado com estrutura padronizada
 */
function formatGoogleReviews(googleReviews) {
  return googleReviews.map(review => ({
    authorId: review.author_name ? review.author_name.replace(/\s+/g, '_').toLowerCase() : null,
    author: review.author_name || 'Anônimo',
    rating: review.rating || 0,
    text: review.text || '',
    profilePhoto: review.profile_photo_url || null,
    time: Math.floor(review.time || Date.now() / 1000), // converter para segundos se necessário
    relativeTime: review.relative_time_description || 'há algum tempo'
  }));
}

module.exports = {
  fetchGoogleReviews,
  formatGoogleReviews
};

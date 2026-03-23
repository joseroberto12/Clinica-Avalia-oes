const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

/**
 * Rotas para gerenciar avaliações
 * Base URL: /api/reviews
 */

/**
 * GET /api/reviews
 * Retorna todas as avaliações ordenadas por melhor rating
 * 
 * Query params (opcionais):
 * - limit: número máximo de reviews a retornar (padrão: 20)
 * - sort: campo para ordenar (padrão: -rating, -time)
 * - minRating: retorna apenas reviews com rating >= minRating
 * 
 * Exemplos:
 * GET /api/reviews
 * GET /api/reviews?limit=10
 * GET /api/reviews?limit=5&minRating=4
 */
router.get('/', async (req, res) => {
  try {
    // Extrair parâmetros de query com valores padrão
    const limit = Math.min(parseInt(req.query.limit) || 20, 100); // máximo 100
    const minRating = parseInt(req.query.minRating) || 0;

    console.log(`📥 Requisição de reviews: limit=${limit}, minRating=${minRating}`);

    // Query ao MongoDB com filtro opcional
    const query = Review.find({
      rating: { $gte: minRating } // greater than or equal
    });

    // Ordenar por melhor rating e depois por data (mais recentes primeiro)
    const reviews = await query
      .sort({ rating: -1, time: -1 })
      .limit(limit)
      .exec();

    // Calcular estatísticas para resposta
    const stats = await Review.aggregate([
      {
        $match: {
          rating: { $gte: minRating }
        }
      },
      {
        $group: {
          _id: null,
          totalReviews: { $sum: 1 },
          averageRating: { $avg: '$rating' },
          totalRating: { $sum: '$rating' }
        }
      }
    ]);

    const totalReviews = stats[0]?.totalReviews || 0;
    const averageRating = stats[0]?.averageRating.toFixed(1) || 0;

    console.log(`✅ ${reviews.length} avaliações retornadas`);

    // Resposta estruturada
    res.status(200).json({
      success: true,
      data: {
        reviews: reviews,
        stats: {
          totalReviews: totalReviews,
          averageRating: parseFloat(averageRating),
          displayedReviews: reviews.length
        }
      }
    });

  } catch (error) {
    console.error('❌ Erro ao buscar reviews:', error.message);
    
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar avaliações',
      message: error.message
    });
  }
});

/**
 * GET /api/reviews/stats
 * Retorna apenas estatísticas das avaliações
 */
router.get('/stats', async (req, res) => {
  try {
    const stats = await Review.aggregate([
      {
        $group: {
          _id: null,
          totalReviews: { $sum: 1 },
          averageRating: { $avg: '$rating' },
          ratingDistribution: {
            $push: {
              rating: '$rating'
            }
          }
        }
      },
      {
        $project: {
          _id: 0,
          totalReviews: 1,
          averageRating: { $round: ['$averageRating', 1] },
          ratingBreakdown: {
            $map: {
              input: [1, 2, 3, 4, 5],
              as: 'rating',
              in: {
                stars: '$$rating',
                count: {
                  $size: {
                    $filter: {
                      input: '$ratingDistribution',
                      as: 'item',
                      cond: { $eq: ['$$item.rating', '$$rating'] }
                    }
                  }
                }
              }
            }
          }
        }
      }
    ]);

    console.log('📊 Estatísticas solicitadas');

    res.status(200).json({
      success: true,
      data: stats[0] || {
        totalReviews: 0,
        averageRating: 0,
        ratingBreakdown: []
      }
    });

  } catch (error) {
    console.error('❌ Erro ao buscar estatísticas:', error.message);
    
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar estatísticas',
      message: error.message
    });
  }
});

/**
 * GET /api/reviews/:id
 * Retorna uma avaliação específica pelo ID
 */
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        error: 'Avaliação não encontrada'
      });
    }

    console.log(`✅ Avaliação ${req.params.id} encontrada`);

    res.status(200).json({
      success: true,
      data: review
    });

  } catch (error) {
    console.error('❌ Erro ao buscar review:', error.message);
    
    res.status(500).json({
      success: false,
      error: 'Erro ao buscar avaliação',
      message: error.message
    });
  }
});

/**
 * GET /api/reviews/health
 * Verificar se o serviço de reviews está funcionando
 */
router.get('/health/status', async (req, res) => {
  try {
    const count = await Review.countDocuments({});

    res.status(200).json({
      success: true,
      status: 'online',
      reviewsInCache: count,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;

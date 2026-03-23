const mongoose = require('mongoose');

// Schema para armazenar avaliações do Google
const reviewSchema = new mongoose.Schema(
  {
    // Identificador único do author no Google
    authorId: {
      type: String,
      required: false
    },
    // Nome do autor da avaliação
    author: {
      type: String,
      required: true,
      trim: true
    },
    // Classificação em estrelas (1-5)
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    // Texto da avaliação
    text: {
      type: String,
      required: true,
      trim: true
    },
    // URL da foto de perfil do author
    profilePhoto: {
      type: String,
      required: false,
      default: null
    },
    // Timestamp da avaliação (em segundos, conforme API do Google)
    time: {
      type: Number,
      required: true
    },
    // Data formatada da avaliação para referência
    relativeTime: {
      type: String,
      required: false
    }
  },
  {
    // timestamps cria automaticamente createdAt e updatedAt
    timestamps: true
  }
);

// Índice para ordenação por rating (melhor performance em queries)
reviewSchema.index({ rating: -1, time: -1 });

// Índice para buscas por author
reviewSchema.index({ author: 1 });

// Modelo Review
const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;

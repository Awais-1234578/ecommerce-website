/**
 * Expert Recommendation Service
 * Analyzes user intent and matches products from the database.
 */

const INTENT_KEYWORDS = {
  categories: {
    shoes: ['shoes', 'sneakers', 'footwear', 'runners', 'kicks'],
    clothing: ['clothing', 'shirt', 'denim', 'outfit', 'apparel', 'wear']
  },
  styles: {
    casual: ['casual', 'relaxed', 'weekend', 'comfortable', 'everyday'],
    smart: ['smart', 'office', 'work', 'professional', 'sharp', 'dressy'],
    urban: ['urban', 'street', 'modern', 'city', 'trendy']
  },
  useCases: {
    travel: ['travel', 'trip', 'holiday', 'vacation'],
    daily: ['daily', 'everyday', 'routine', 'commute'],
    social: ['going out', 'party', 'social', 'dinner', 'night']
  }
};

/**
 * Main recommendation function
 * @param {string} query - The user's natural language request
 * @param {Array} products - The list of available products
 * @returns {Array} - Top 3 ranked matches in JSON format
 */
export const getRecommendations = (query, products) => {
  const lowercaseQuery = query.toLowerCase();

  // 1. Analyze Intent
  const detectedIntent = {
    category: Object.keys(INTENT_KEYWORDS.categories).find(cat => 
      INTENT_KEYWORDS.categories[cat].some(key => lowercaseQuery.includes(key))
    ),
    style: Object.keys(INTENT_KEYWORDS.styles).find(style => 
      INTENT_KEYWORDS.styles[style].some(key => lowercaseQuery.includes(key))
    ),
    useCase: Object.keys(INTENT_KEYWORDS.useCases).find(uc => 
      INTENT_KEYWORDS.useCases[uc].some(key => lowercaseQuery.includes(key))
    ),
    budget: lowercaseQuery.includes('cheap') || lowercaseQuery.includes('budget') || lowercaseQuery.includes('affordable') ? 'low' : 'normal'
  };

  // 2. Score Products
  const scoredProducts = products.map(product => {
    let score = 0;
    const reasons = [];
    const pTitle = product.title.toLowerCase();
    const pDesc = product.description.toLowerCase();
    const pCat = product.category.toLowerCase();
    const pPrice = parseFloat(product.price.replace('$', ''));

    // Priority 1: Category Match
    if (detectedIntent.category && pCat.includes(detectedIntent.category)) {
      score += 40;
      reasons.push(`Matches your interest in ${detectedIntent.category}.`);
    }

    // Priority 2: Budget Fit
    if (detectedIntent.budget === 'low' && pPrice < 50) {
      score += 30;
      reasons.push("Fits your budget preference.");
    } else if (detectedIntent.budget === 'normal') {
      score += 20; // General points for being within standard range
    }

    // Priority 3: Use-Case Match
    if (detectedIntent.useCase && pDesc.includes(detectedIntent.useCase)) {
      score += 20;
      reasons.push(`Perfect for ${detectedIntent.useCase} use.`);
    }

    // Priority 4: Style/Keyword Match
    if (detectedIntent.style && (pTitle.includes(detectedIntent.style) || pDesc.includes(detectedIntent.style))) {
      score += 10;
      reasons.push(`Aligns with the ${detectedIntent.style} style you're looking for.`);
    }

    // Bonus: Direct keyword matches
    const queryWords = lowercaseQuery.split(' ');
    queryWords.forEach(word => {
      if (word.length > 3 && (pTitle.includes(word) || pDesc.includes(word))) {
        score += 5;
      }
    });

    return {
      productId: product._id || product.id,
      matchScore: Math.min(score, 100),
      reason: reasons.length > 0 ? reasons.join(' ') : "A versatile option from our catalog."
    };
  });

  // 3. Rank and Return Top 3
  return scoredProducts
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
};

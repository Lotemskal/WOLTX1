const productRepository = require('../repositories/productRepository');
const restaurantRepository = require('../repositories/restaurantRepository');

async function search(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim().toLowerCase();

  const [restaurants, products] = await Promise.all([
    restaurantRepository.searchRestaurants(normalizedQuery),
    productRepository.searchProducts(normalizedQuery)
  ]);

  return [
    ...restaurants.map(r => r.toJSON()),
    ...products.map(p => p.toJSON())
  ];
}

module.exports = {
  search
};
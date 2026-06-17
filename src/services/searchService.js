const productRepository = require('../repositories/productRepository');
const restaurantRepository = require('../repositories/restaurantRepository');

function search(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim().toLowerCase();

  const restaurants =
    restaurantRepository.searchRestaurants(normalizedQuery);

  const products =
    productRepository.searchProducts(normalizedQuery);

  return [
    ...restaurants,
    ...products
  ];
}

module.exports = {
  search
};
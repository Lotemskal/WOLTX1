const storage = require('../../api/storage');
const restaurantRepository = require('../repositories/restaurantRepository');

function search(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim().toLowerCase();
  const restaurants =
    restaurantRepository.searchRestaurants(normalizedQuery);
  const products = storage.searchProducts(normalizedQuery);

  return [
    ...restaurants,
    ...products
  ];
}

module.exports = {
  search
};

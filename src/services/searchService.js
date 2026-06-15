const storage = require('../../api/storage');
const restaurantRepository = require('../repositories/restaurantRepository');

function containsQuery(item, query) {
  return [item.name, item.description].some(
    value =>
      typeof value === 'string' &&
      value.toLowerCase().includes(query)
  );
}

function search(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim().toLowerCase();
  const restaurants =
    restaurantRepository.searchRestaurants(normalizedQuery);
  const products = storage._state().products;

  return [
    ...restaurants,
    ...products.filter(product =>
      containsQuery(product, normalizedQuery)
    )
  ];
}

module.exports = {
  search
};

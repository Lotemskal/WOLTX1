function normalize(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

function filterRestaurants(restaurants, query = '', category = 'All') {
  const safeRestaurants = Array.isArray(restaurants) ? restaurants.filter(Boolean) : [];
  const normalizedQuery = normalize(query);
  const normalizedCategory = normalize(category);

  return safeRestaurants.filter((restaurant) => {
    const restaurantCategory = normalize(restaurant.category);
    const matchesCategory = normalizedCategory === 'all' || restaurantCategory === normalizedCategory;
    const searchableText = [restaurant.name, restaurant.category, restaurant.description, restaurant.address]
      .map(normalize)
      .join(' ');
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}

function filterProducts(products, query = '', restaurantIds) {
  if (!normalize(query)) return [];
  const allowedRestaurants = restaurantIds ? new Set(restaurantIds) : null;
  return (Array.isArray(products) ? products.filter(Boolean) : []).filter((product) => {
    if (allowedRestaurants && !allowedRestaurants.has(product.restaurantId)) return false;
    return [product.name, product.description].map(normalize).join(' ').includes(normalize(query));
  });
}

module.exports = { filterRestaurants, filterProducts };

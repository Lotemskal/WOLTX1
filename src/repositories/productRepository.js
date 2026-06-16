const memoryStore = require('../data/memoryStore');

function getProductsByRestaurant(restaurantId) {
  return memoryStore.products.filter(
    product => product.restaurantId === restaurantId
  );
}

function findProductById(restaurantId, productId) {
  return memoryStore.products.find(
    product =>
      product.restaurantId === restaurantId &&
      product.id === productId
  );
}

function createProduct(product) {
  memoryStore.products.push(product);
  return product;
}

function updateProduct(product, updatedFields) {
  Object.assign(product, updatedFields);
  product.updatedAt = new Date().toISOString();
  return product;
}

function deleteProduct(product) {
  const index = memoryStore.products.indexOf(product);

  if (index !== -1) {
    memoryStore.products.splice(index, 1);
  }
}

function searchProducts(query) {
  return memoryStore.products.filter(product =>
    [product.name, product.description].some(
      value =>
        typeof value === 'string' &&
        value.toLowerCase().includes(query)
    )
  );
}

module.exports = {
  getProductsByRestaurant,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts
};
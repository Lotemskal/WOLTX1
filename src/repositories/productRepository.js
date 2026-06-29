const Product = require('../models/productModel');

async function getProductsByRestaurant(restaurantId) {
  return await Product.find({ restaurantId });
}

async function findProductById(restaurantId, productId) {
  return await Product.findOne({ restaurantId, _id: productId });
}

async function createProduct(product) {
  return await product.save();
}

async function updateProduct(product, updatedFields) {
  Object.assign(product, updatedFields);
  product.updatedAt = new Date();
  return await product.save();
}

async function deleteProduct(product) {
  await Product.findByIdAndDelete(product.id);
}

async function searchProducts(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim();

  return await Product.find({
    $or: [
      { name: { $regex: normalizedQuery, $options: 'i' } },
      { description: { $regex: normalizedQuery, $options: 'i' } }
    ]
  });
}

module.exports = {
  getProductsByRestaurant,
  findProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts
};
const Restaurant = require('../models/restaurantModel');

async function createRestaurant(restaurant) {
  return await restaurant.save();
}

async function findRestaurantById(id) {
  return await Restaurant.findById(id);
}

async function getAllRestaurants() {
  return await Restaurant.find({});
}

async function searchRestaurants(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim();

  return await Restaurant.find({
    $or: [
      { name: { $regex: normalizedQuery, $options: 'i' } },
      { description: { $regex: normalizedQuery, $options: 'i' } }
    ]
  });
}

async function updateRestaurant(id, updatedFields) {
  return await Restaurant.findByIdAndUpdate(
    id,
    { $set: updatedFields },
    { new: true }
  );
}

async function deleteRestaurant(id) {
  const result = await Restaurant.findByIdAndDelete(id);
  return result !== null;
}

module.exports = {
  createRestaurant,
  findRestaurantById,
  getAllRestaurants,
  searchRestaurants,
  updateRestaurant,
  deleteRestaurant
};


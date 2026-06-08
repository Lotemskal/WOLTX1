const memoryStore = require('../data/memoryStore');

function createRestaurant(restaurant) {
  memoryStore.restaurants.push(restaurant);
  return restaurant;
}

function findRestaurantById(id) {
  return memoryStore.restaurants.find(
    restaurant => restaurant.id === id
  );
}

function getAllRestaurants() {
  return memoryStore.restaurants;
}

function updateRestaurant(id, updatedFields) {
  const restaurant = findRestaurantById(id);

  if (!restaurant) {
    return null;
  }

  Object.assign(restaurant, updatedFields);

  return restaurant;
}

function deleteRestaurant(id) {
  const index = memoryStore.restaurants.findIndex(
    restaurant => restaurant.id === id
  );

  if (index === -1) {
    return false;
  }

  memoryStore.restaurants.splice(index, 1);

  return true;
}

module.exports = {
  createRestaurant,
  findRestaurantById,
  getAllRestaurants,
  updateRestaurant,
  deleteRestaurant
};
const Restaurant = require('../models/restaurantModel');
const restaurantRepository = require('../repositories/restaurantRepository');
const { isValidPhone } = require('../utils/validation');

async function createRestaurant(restaurantData) {
  const { name, address, phone, description } = restaurantData;

  if (!name || !address || !phone) {
    return {
      error: true,
      status: 400,
      message: 'name, address and phone are required'
    };
  }

  if (!isValidPhone(phone)) {
    return {
      error: true,
      status: 400,
      message: 'Phone must contain exactly 10 digits'
    };
  }

  const newRestaurant = new Restaurant({
    name,
    address,
    phone,
    description
  });

  const savedRestaurant = await restaurantRepository.createRestaurant(newRestaurant);

  return {
    error: false,
    status: 201,
    data: savedRestaurant
  };
}

async function getRestaurantById(id) {
  const restaurant = await restaurantRepository.findRestaurantById(id);

  if (!restaurant) {
    return {
      error: true,
      status: 404,
      message: 'Restaurant not found'
    };
  }

  return {
    error: false,
    status: 200,
    data: restaurant
  };
}

async function getAllRestaurants() {
  const restaurants = await restaurantRepository.getAllRestaurants();
  return {
    error: false,
    status: 200,
    data: restaurants
  };
}

async function updateRestaurant(id, restaurantData) {
  const restaurant = await restaurantRepository.findRestaurantById(id);

  if (!restaurant) {
    return {
      error: true,
      status: 404,
      message: 'Restaurant not found'
    };
  }

  if (
    restaurantData.name !== undefined &&
    !restaurantData.name
  ) {
    return {
      error: true,
      status: 400,
      message: 'Invalid restaurant name'
    };
  }

  if (
    restaurantData.phone !== undefined &&
    !isValidPhone(restaurantData.phone)
  ) {
    return {
      error: true,
      status: 400,
      message: 'Phone must contain exactly 10 digits'
    };
  }

  const updatedRestaurant = await restaurantRepository.updateRestaurant(
    id,
    restaurantData
  );

  return {
    error: false,
    status: 200,
    data: updatedRestaurant
  };
}

async function deleteRestaurant(id) {
  const restaurant = await restaurantRepository.findRestaurantById(id);

  if (!restaurant) {
    return {
      error: true,
      status: 404,
      message: 'Restaurant not found'
    };
  }

  await restaurantRepository.deleteRestaurant(id);

  return {
    error: false,
    status: 204
  };
}

module.exports = {
  createRestaurant,
  getRestaurantById,
  getAllRestaurants,
  updateRestaurant,
  deleteRestaurant
};

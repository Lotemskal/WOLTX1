const restaurantService = require('../services/restaurantService');

function createRestaurant(req, res) {
  const result = restaurantService.createRestaurant(req.body);

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  res.setHeader('Location', `/api/restaurants/${result.data.id}`);
  return res.status(result.status).end();
}

function getRestaurantById(req, res) {
  const result = restaurantService.getRestaurantById(req.params.id);

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

function getAllRestaurants(req, res) {
  const result = restaurantService.getAllRestaurants();

  return res.status(result.status).json(result.data);
}

function updateRestaurant(req, res) {
  const result = restaurantService.updateRestaurant(
    req.params.id,
    req.body
  );

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

function deleteRestaurant(req, res) {
  const result = restaurantService.deleteRestaurant(
    req.params.id
  );

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.sendStatus(result.status);
}

module.exports = {
  createRestaurant,
  getRestaurantById,
  getAllRestaurants,
  updateRestaurant,
  deleteRestaurant
};

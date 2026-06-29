const restaurantService = require('../services/restaurantService');

async function createRestaurant(req, res) {
  try {
    const result = await restaurantService.createRestaurant(req.body);

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    res.setHeader('Location', `/api/restaurants/${result.data.id}`);
    return res.status(result.status).end();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getRestaurantById(req, res) {
  try {
    const result = await restaurantService.getRestaurantById(req.params.id);

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getAllRestaurants(req, res) {
  try {
    const result = await restaurantService.getAllRestaurants();
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function updateRestaurant(req, res) {
  try {
    const result = await restaurantService.updateRestaurant(
      req.params.id,
      req.body
    );

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function deleteRestaurant(req, res) {
  try {
    const result = await restaurantService.deleteRestaurant(
      req.params.id
    );

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    return res.sendStatus(result.status);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}


module.exports = {
  createRestaurant,
  getRestaurantById,
  getAllRestaurants,
  updateRestaurant,
  deleteRestaurant
};

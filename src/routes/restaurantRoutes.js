const express = require('express');
const restaurantController =
  require('../controllers/restaurantController');

const router = express.Router();

router.get(
  '/restaurants',
  restaurantController.getAllRestaurants
);

router.post(
  '/restaurants',
  restaurantController.createRestaurant
);

router.get(
  '/restaurants/:id',
  restaurantController.getRestaurantById
);

router.patch(
  '/restaurants/:id',
  restaurantController.updateRestaurant
);

router.delete(
  '/restaurants/:id',
  restaurantController.deleteRestaurant
);

module.exports = router;
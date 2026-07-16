const express = require('express');
const restaurantController =
  require('../controllers/restaurantController');

const { verifyToken, requireAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get(
  '/restaurants',
  restaurantController.getAllRestaurants
);

router.post(
  '/restaurants',
  verifyToken,
  requireAdmin,
  restaurantController.createRestaurant
);

router.get(
  '/restaurants/:id',
  restaurantController.getRestaurantById
);

router.patch(
  '/restaurants/:id',
  verifyToken,
  requireAdmin,
  restaurantController.updateRestaurant
);

router.delete(
  '/restaurants/:id',
  verifyToken,
  requireAdmin,
  restaurantController.deleteRestaurant
);

module.exports = router;
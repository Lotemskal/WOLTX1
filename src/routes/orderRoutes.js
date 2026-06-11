const express = require('express');
const orderController =
  require('../controllers/orderController');

const router = express.Router();

router.post(
  '/orders',
  orderController.createOrder
);

router.get(
  '/orders',
  orderController.getOrders
);

router.get(
  '/orders/:id',
  orderController.getOrderById
);

router.patch(
  '/orders/:id',
  orderController.updateOrder
);

router.delete(
  '/orders/:id',
  orderController.deleteOrder
);

module.exports = router;
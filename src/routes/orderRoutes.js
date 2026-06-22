const express = require('express');
const orderController = require('../controllers/orderController');
const { verifyToken, requireAuth } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/orders', verifyToken, requireAuth, orderController.createOrder);
router.get('/orders', verifyToken, requireAuth, orderController.getOrders);
router.get('/orders/:id', verifyToken, requireAuth, orderController.getOrderById);
router.patch('/orders/:id', verifyToken, requireAuth, orderController.updateOrder);
router.delete('/orders/:id', verifyToken, requireAuth, orderController.deleteOrder);

module.exports = router;
/**
 * PRODUCT ROUTER
 * Purpose: This file defines the URL paths (endpoints) for products.
 * It listens to network requests and forwards them directly to the Product Controller.
 * It does not check data or run business logic.
 */

const express = require('express');
const { verifyToken, requireAdmin } = require('../middlewares/authMiddleware');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/restaurants/:id/products', productController.getProductsByRestaurant);
router.post('/restaurants/:id/products', verifyToken, requireAdmin, productController.createProductForRestaurant);
router.get('/restaurants/:id/products/:pId', verifyToken, productController.getProductById);
router.patch('/restaurants/:id/products/:pId', verifyToken, requireAdmin, productController.updateProduct);
router.delete('/restaurants/:id/products/:pId', verifyToken, requireAdmin, productController.deleteProduct);

module.exports = router;
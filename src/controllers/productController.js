/**
 * PRODUCT CONTROLLER
 * Purpose: This file acts as the bridge between the network and our business logic.
 * It takes the restaurant ID from the user's request URL, asks the Product Service to find the data,
 * and sends back the final response (200 OK with data, 404 if missing, or 500 for server errors).
 */


const productService = require('../services/productService');
const getProductsByRestaurant = (req, res) => {
    try {
        const restaurantId = req.params.id;
        const products = productService.getProductsByRestaurant(restaurantId);
        
        return res.status(200).json(products);
    } catch (error) {
        if (error.message === 'RESTAURANT_NOT_FOUND') {
            return res.status(404).json({ error: 'Restaurant not found' });
        }
        
        return res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    getProductsByRestaurant
};
/**
 * PRODUCT CONTROLLER
 * Purpose: This file acts as the bridge between the network and our business logic.
 * It takes the restaurant ID from the user's request URL, asks the Product Service to find the data,
 * and sends back the final response (200 OK with data, 404 if missing, or 500 for server errors).
 */


const productService = require('../services/productService');
const recommendationClient = require('../utils/recommendationClient');

const getProductsByRestaurant = async (req, res) => {
    try {
        const restaurantId = req.params.id;
        const products = await productService.getProductsByRestaurant(restaurantId);
        
        return res.status(200).json(products);
    } catch (error) {
        if (error.message === 'RESTAURANT_NOT_FOUND') {
            return res.status(404).json({ error: 'Restaurant not found' });
        }
        
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const createProductForRestaurant = async (req, res) => {
    try {
        const restaurantId = req.params.id;
        const productData = req.body;
        const product = await productService.createProduct(restaurantId, productData);

        res.setHeader(
            'Location',
            `/api/restaurants/${restaurantId}/products/${product.id}`
        );
        return res.status(201).end();
    } catch (error) {
        if (error.message === 'RESTAURANT_NOT_FOUND') {
            return res.status(404).json({ error: 'Restaurant not found' });
        }
        
        if (error.message === 'INVALID_PRODUCT_DATA') {
            return res.status(400).json({ error: 'Invalid product data' });
        }
        
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const getProductById = async (req, res) => {
    try {
        const restaurantId = req.params.id;
        const productId = req.params.pId;

        const product = await productService.getProductById(
            restaurantId,
            productId
        );

        const userId = req.headers['user-id'];

        if (userId) {
            recommendationClient
                .recordProductView(userId, productId)
                .catch(error => {
                    console.error(
                        'Failed to update EX2:',
                        error.message
                    );
                });
        }

        return res.status(200).json(product);

    } catch (error) {

        if (error.message === 'RESTAURANT_NOT_FOUND') {
            return res.status(404).json({
                error: 'Restaurant not found'
            });
        }

        if (error.message === 'PRODUCT_NOT_FOUND') {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const restaurantId = req.params.id;
        const productId = req.params.pId;
        const patchData = req.body;
        const product = await productService.updateProduct(restaurantId, productId, patchData);
        
        return res.status(200).json(product);
    } catch (error) {
        if (error.message === 'RESTAURANT_NOT_FOUND') {
            return res.status(404).json({ error: 'Restaurant not found' });
        }
        
        if (error.message === 'PRODUCT_NOT_FOUND') {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        if (error.message === 'INVALID_PRODUCT_DATA') {
            return res.status(400).json({ error: 'Invalid product data' });
        }
        
        return res.status(500).json({ error: 'Internal server error' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const restaurantId = req.params.id;
        const productId = req.params.pId;
        await productService.deleteProduct(restaurantId, productId);
        
        return res.sendStatus(204);
    } catch (error) {
        if (error.message === 'RESTAURANT_NOT_FOUND') {
            return res.status(404).json({ error: 'Restaurant not found' });
        }
        
        if (error.message === 'PRODUCT_NOT_FOUND') {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        return res.status(500).json({ error: 'Internal server error' });
    }
};


module.exports = {
    getProductsByRestaurant,
    createProductForRestaurant,
    getProductById,
    updateProduct,
    deleteProduct
};

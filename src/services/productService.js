        // Import the database memory storage layer
        const storage = require('../../api/storage');

        /**
         * Get all products for a specific restaurant
         */
        const getProductsByRestaurant = (restaurantId) => {
            // Check if the restaurant exists, if not throw a 404 error
            if (!storage.restaurantExists(restaurantId)) {
                throw new Error('RESTAURANT_NOT_FOUND');
            }
            // Return the list of products for this restaurant
            return storage.listProductsByRestaurant(restaurantId);
        };

        /**
         * Create and add a new product to a restaurant
         */
        const createProduct = (restaurantId, productData) => {
        // Check if the restaurant exists, if not throw a 404 error 
            if (!storage.restaurantExists(restaurantId)) {
                throw new Error('RESTAURANT_NOT_FOUND');
            }

            // Validate name: text must exist and be a string type (400 error)
            if (!productData.name || typeof productData.name !== 'string') {
                throw new Error('INVALID_PRODUCT_DATA');
            }

            // Validate price: must exist, must be a whole integer number, and cannot be negative (400 error)
            if (productData.priceCents === undefined || !Number.isInteger(productData.priceCents) || productData.priceCents < 0) {
                throw new Error('INVALID_PRODUCT_DATA');
            }

            // Save the new product to the storage and return it
            return storage.createProduct({
                restaurantId,
                name: productData.name,
                description: productData.description,
                priceCents: productData.priceCents,
                isAvailable: productData.isAvailable
            });
        };


        /**
         * Get a single specific product details
         */
        const getProductById = (restaurantId, productId) => {
            // Check if the restaurant exists, if not throw a 404 error
            if (!storage.restaurantExists(restaurantId)) {
                throw new Error('RESTAURANT_NOT_FOUND');
            }

            // Find the product inside the restaurant
            const product = storage.getProduct(restaurantId, productId);
            // If the product does not exist, throw a 404 error
            if (!product) {
                throw new Error('PRODUCT_NOT_FOUND');
            }

            // Return the found product details
            return product;
        };


        /**
         * Update product details (Partial update - PATCH)
         */
        const updateProduct = (restaurantId, productId, patchData) => {
            // Check if the restaurant exists, if not throw a 404 error
            if (!storage.restaurantExists(restaurantId)) {
                throw new Error('RESTAURANT_NOT_FOUND');
            }

            // Check if the product exists first before trying to update it
            const product = storage.getProduct(restaurantId, productId);
            if (!product) {
                throw new Error('PRODUCT_NOT_FOUND');
            }

            // If name is provided for update, validate that it is a correct string
            if (patchData.name !== undefined && (!patchData.name || typeof patchData.name !== 'string')) {
                throw new Error('INVALID_PRODUCT_DATA');
            }

            // If price is provided for update, validate that it is a valid positive integer
            if (patchData.priceCents !== undefined && (!Number.isInteger(patchData.priceCents) || patchData.priceCents < 0)) {
                throw new Error('INVALID_PRODUCT_DATA');
            }

            // Save changes to storage and return the updated product
            return storage.updateProduct(restaurantId, productId, patchData);
        };

        /**
         * Delete a product from a restaurant menu
         */
        const deleteProduct = (restaurantId, productId) => {
            // Check if the restaurant exists, if not throw a 404 error
            if (!storage.restaurantExists(restaurantId)) {
                throw new Error('RESTAURANT_NOT_FOUND');
            }

            // Check if the product exists first before trying to delete it
            const product = storage.getProduct(restaurantId, productId);
            if (!product) {
                throw new Error('PRODUCT_NOT_FOUND');
            }

            // Remove the product from storage permanently
            storage.deleteProduct(restaurantId, productId);
        };

        // Export all the functions so the controller layer can use them
        module.exports = {
            getProductsByRestaurant,
            createProduct,
            getProductById,
            updateProduct,
            deleteProduct
        };  

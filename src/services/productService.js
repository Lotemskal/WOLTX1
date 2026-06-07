const storage = require('../api/storage');

const getProductsByRestaurant = (restaurantId) => {
    if (!storage.restaurantExists(restaurantId)) {
        throw new Error('RESTAURANT_NOT_FOUND');
    }
    return storage.listProductsByRestaurant(restaurantId);
};

const createProduct = (restaurantId, productData) => {
    if (!storage.restaurantExists(restaurantId)) {
        throw new Error('RESTAURANT_NOT_FOUND');
    }

    if (!productData.name || typeof productData.name !== 'string') {
        throw new Error('INVALID_PRODUCT_DATA');
    }

    if (productData.priceCents === undefined || !Number.isInteger(productData.priceCents) || productData.priceCents < 0) {
        throw new Error('INVALID_PRODUCT_DATA');
    }

    return storage.createProduct({
        restaurantId,
        name: productData.name,
        priceCents: productData.priceCents,
        isAvailable: productData.isAvailable
    });
};

const getProductById = (restaurantId, productId) => {
    if (!storage.restaurantExists(restaurantId)) {
        throw new Error('RESTAURANT_NOT_FOUND');
    }

    const product = storage.getProduct(restaurantId, productId);
    if (!product) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    return product;
};

const updateProduct = (restaurantId, productId, patchData) => {
    if (!storage.restaurantExists(restaurantId)) {
        throw new Error('RESTAURANT_NOT_FOUND');
    }

    const product = storage.getProduct(restaurantId, productId);
    if (!product) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    if (patchData.name !== undefined && (!patchData.name || typeof patchData.name !== 'string')) {
        throw new Error('INVALID_PRODUCT_DATA');
    }

    if (patchData.priceCents !== undefined && (!Number.isInteger(patchData.priceCents) || patchData.priceCents < 0)) {
        throw new Error('INVALID_PRODUCT_DATA');
    }

    return storage.updateProduct(restaurantId, productId, patchData);
};

const deleteProduct = (restaurantId, productId) => {
    if (!storage.restaurantExists(restaurantId)) {
        throw new Error('RESTAURANT_NOT_FOUND');
    }

    const product = storage.getProduct(restaurantId, productId);
    if (!product) {
        throw new Error('PRODUCT_NOT_FOUND');
    }

    storage.deleteProduct(restaurantId, productId);
};
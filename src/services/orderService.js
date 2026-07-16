const Order = require('../models/orderModel');
const orderRepository = require('../repositories/orderRepository');
const productRepository = require('../repositories/productRepository');
const restaurantRepository = require('../repositories/restaurantRepository');

async function validateOrderData(orderData) {
  const { restaurantId, products } = orderData;

  if (
    !restaurantId ||
    !products ||
    !Array.isArray(products) ||
    products.length === 0
  ) {
    return 'restaurantId and products are required';
  }

  const restaurant = await restaurantRepository.findRestaurantById(restaurantId);
  if (!restaurant) {
    return 'Invalid order data';
  }

  const productChecks = await Promise.all(
    products.map(async (item) => {
      if (
        !item ||
        typeof item !== 'object' ||
        Array.isArray(item) ||
        typeof item.id !== 'string' ||
        item.id.trim() === '' ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        return true;
      }

      const product = await productRepository.findProductById(restaurantId, item.id);
      return !product;
    })
  );

  const hasInvalidProduct = productChecks.some((check) => check);

  return hasInvalidProduct ? 'Invalid order data' : null;
}

async function createOrder(orderData, userId) {
  const validationError = await validateOrderData(orderData);

  if (validationError) {
    return {
      error: true,
      status: 400,
      message: validationError
    };
  }

  const newOrder = new Order({
    userId,
    restaurantId: orderData.restaurantId,
    products: orderData.products
  });

  const savedOrder = await orderRepository.createOrder(newOrder);

  return {
    error: false,
    status: 201,
    data: savedOrder
  };
}

async function getOrdersByUserId(userId) {
  const orders = await orderRepository.getOrdersByUserId(userId);
  return {
    error: false,
    status: 200,
    data: orders
  };
}

async function getOrderById(id, userId) {
  const order = await orderRepository.findOrderById(id);

  if (!order || order.userId !== userId) {
    return {
      error: true,
      status: 404,
      message: 'Order not found'
    };
  }

  return {
    error: false,
    status: 200,
    data: order
  };
}

async function updateOrder(id, orderData, userId) {
  const order = await orderRepository.findOrderById(id);

  if (!order || order.userId !== userId) {
    return {
      error: true,
      status: 404,
      message: 'Order not found'
    };
  }

  if (orderData.isHidden !== undefined && typeof orderData.isHidden !== 'boolean') {
    return {
      error: true,
      status: 400,
      message: 'isHidden must be a boolean'
    };
  }

  const updatedFields = {};
  if (orderData.restaurantId !== undefined || orderData.products !== undefined) {
    const nextOrderData = {
      restaurantId: orderData.restaurantId ?? order.restaurantId,
      products: orderData.products ?? order.products
    };
    const validationError = await validateOrderData(nextOrderData);

    if (validationError) {
      return {
        error: true,
        status: 400,
        message: validationError
      };
    }

    updatedFields.restaurantId = nextOrderData.restaurantId;
    updatedFields.products = nextOrderData.products;
  }
  if (orderData.isHidden !== undefined) {
    updatedFields.isHidden = orderData.isHidden;
  }

  const updatedOrder = await orderRepository.updateOrder(
    id,
    updatedFields
  );

  return {
    error: false,
    status: 200,
    data: updatedOrder
  };
}

async function deleteOrder(id, userId) {
  const order = await orderRepository.findOrderById(id);

  if (!order || order.userId !== userId) {
    return {
      error: true,
      status: 404,
      message: 'Order not found'
    };
  }

  await orderRepository.deleteOrder(id);

  return {
    error: false,
    status: 204
  };
}

module.exports = {
  createOrder,
  getOrdersByUserId,
  getOrderById,
  updateOrder,
  deleteOrder
};

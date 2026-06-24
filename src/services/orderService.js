const Order = require('../models/orderModel');
const orderRepository = require('../repositories/orderRepository');
const productRepository = require('../repositories/productRepository');
const restaurantRepository = require('../repositories/restaurantRepository');

let nextOrderId = 1;

function validateOrderData(orderData) {
  const { restaurantId, products } = orderData;

  if (
    !restaurantId ||
    !products ||
    !Array.isArray(products) ||
    products.length === 0
  ) {
    return 'restaurantId and products are required';
  }

  if (!restaurantRepository.findRestaurantById(restaurantId)) {
    return 'Invalid order data';
  }

  const hasInvalidProduct = products.some((item) => {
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

    return !productRepository.findProductById(restaurantId, item.id);
  });

  return hasInvalidProduct ? 'Invalid order data' : null;
}

function createOrder(orderData, userId) {
  const validationError = validateOrderData(orderData);

  if (validationError) {
    return {
      error: true,
      status: 400,
      message: validationError
    };
  }

  const newOrder = new Order(
    String(nextOrderId++),
    userId,
    orderData.restaurantId,
    orderData.products
  );

  const savedOrder =
    orderRepository.createOrder(newOrder);

  return {
    error: false,
    status: 201,
    data: savedOrder
  };
}

function getOrdersByUserId(userId) {
  return {
    error: false,
    status: 200,
    data: orderRepository.getOrdersByUserId(userId)
  };
}

function getOrderById(id, userId) {
  const order =
    orderRepository.findOrderById(id);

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

function updateOrder(id, orderData, userId) {
  const order =
    orderRepository.findOrderById(id);

  if (!order || order.userId !== userId) {
    return {
      error: true,
      status: 404,
      message: 'Order not found'
    };
  }

  const nextOrderData = {
    restaurantId: orderData.restaurantId ?? order.restaurantId,
    products: orderData.products ?? order.products
  };
  const validationError = validateOrderData(nextOrderData);

  if (validationError) {
    return {
      error: true,
      status: 400,
      message: validationError
    };
  }

  const updatedOrder =
    orderRepository.updateOrder(
      id,
      {
        ...orderData,
        restaurantId: nextOrderData.restaurantId,
        products: nextOrderData.products
      }
    );

  return {
    error: false,
    status: 200,
    data: updatedOrder
  };
}

function deleteOrder(id, userId) {
  const order =
    orderRepository.findOrderById(id);

  if (!order || order.userId !== userId) {
    return {
      error: true,
      status: 404,
      message: 'Order not found'
    };
  }

  orderRepository.deleteOrder(id);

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

const Order = require('../models/orderModel');
const orderRepository = require('../repositories/orderRepository');

let nextOrderId = 1;

function createOrder(orderData, userId) {
  const { restaurantId, products } = orderData;

 if (
  !restaurantId ||
  !products ||
  !Array.isArray(products) ||
  products.length === 0
) {
  return {
    error: true,
    status: 400,
    message: 'restaurantId and products are required'
  };
  }

  const newOrder = new Order(
    String(nextOrderId++),
    userId,
    restaurantId,
    products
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

  const updatedOrder =
    orderRepository.updateOrder(
      id,
      orderData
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

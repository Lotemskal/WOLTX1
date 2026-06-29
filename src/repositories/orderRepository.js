const Order = require('../models/orderModel');

async function createOrder(order) {
  return await order.save();
}

async function findOrderById(id) {
  return await Order.findById(id);
}

async function getOrdersByUserId(userId) {
  return await Order.find({ userId });
}

async function updateOrder(id, updatedFields) {
  return await Order.findByIdAndUpdate(
    id,
    { $set: updatedFields },
    { new: true }
  );
}

async function deleteOrder(id) {
  const result = await Order.findByIdAndDelete(id);
  return result !== null;
}

module.exports = {
  createOrder,
  findOrderById,
  getOrdersByUserId,
  updateOrder,
  deleteOrder
};
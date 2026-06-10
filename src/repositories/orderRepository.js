const memoryStore = require('../data/memoryStore');

function createOrder(order) {
  memoryStore.orders.push(order);
  return order;
}

function findOrderById(id) {
  return memoryStore.orders.find(
    order => order.id === id
  );
}

function getOrdersByUserId(userId) {
  return memoryStore.orders.filter(
    order => order.userId === userId
  );
}

function updateOrder(id, updatedFields) {
  const order = findOrderById(id);

  if (!order) {
    return null;
  }

  Object.assign(order, updatedFields);

  return order;
}

function deleteOrder(id) {
  const index = memoryStore.orders.findIndex(
    order => order.id === id
  );

  if (index === -1) {
    return false;
  }

  memoryStore.orders.splice(index, 1);

  return true;
}

module.exports = {
  createOrder,
  findOrderById,
  getOrdersByUserId,
  updateOrder,
  deleteOrder
};
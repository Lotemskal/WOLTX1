const orderService = require('../services/orderService');

function getUserId(req, res) {
  const userId = req.headers['user-id'];

  if (!userId) {
    res.status(400).json({
      error: 'User id header is required'
    });
    return null;
  }

  return userId;
}

function createOrder(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  const result = orderService.createOrder(
    req.body,
    userId
  );

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

function getOrders(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  const result =
    orderService.getOrdersByUserId(userId);

  return res.status(result.status).json(result.data);
}

function getOrderById(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  const result =
    orderService.getOrderById(req.params.id, userId);

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

function updateOrder(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  const result = orderService.updateOrder(
    req.params.id,
    req.body,
    userId
  );

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

function deleteOrder(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  const result = orderService.deleteOrder(
    req.params.id,
    userId
  );

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.sendStatus(result.status);
}

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};

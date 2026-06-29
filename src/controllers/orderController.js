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

async function createOrder(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  try {
    const result = await orderService.createOrder(
      req.body,
      userId
    );

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getOrders(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  try {
    const result = await orderService.getOrdersByUserId(userId);
    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getOrderById(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  try {
    const result = await orderService.getOrderById(req.params.id, userId);

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function updateOrder(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  try {
    const result = await orderService.updateOrder(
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
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function deleteOrder(req, res) {
  const userId = getUserId(req, res);
  if (!userId) return;

  try {
    const result = await orderService.deleteOrder(
      req.params.id,
      userId
    );

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    return res.sendStatus(result.status);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}


module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};

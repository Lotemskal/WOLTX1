/*The controller receives the HTTP request, 
calls the service, and sends JSON response with the correct status.*/

const userService = require('../services/userService');

async function createUser(req, res) {
  try {
    const result = await userService.createUser(req.body);

    if (result.error) {
      return res.status(result.status).json({
        error: result.message
      });
    }

    res.setHeader('Location', `/api/users/${result.data.id}`);
    return res.status(result.status).end();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function getUserById(req, res) {
  try {
    const result = await userService.getUserById(req.params.id);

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


module.exports = {
  createUser,
  getUserById
};


/*The controller receives the HTTP request, 
calls the service, and sends JSON response with the correct status.*/

const userService = require('../services/userService');

function createUser(req, res) {
  const result = userService.createUser(req.body);

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  res.setHeader('Location', `/api/users/${result.data.id}`);
  return res.status(result.status).end();
}

function getUserById(req, res) {
  const result = userService.getUserById(req.params.id);

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

module.exports = {
  createUser,
  getUserById
};


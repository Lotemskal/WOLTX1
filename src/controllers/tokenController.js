const userService = require('../services/userService');

function createToken(req, res) {
  const { username, password } = req.body;

  const result = userService.validateLogin(username, password);

  if (result.error) {
    return res.status(result.status).json({
      error: result.message
    });
  }

  return res.status(result.status).json(result.data);
}

module.exports = {
  createToken
};
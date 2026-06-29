const userService = require('../services/userService');

async function createToken(req, res) {
  const { username, password } = req.body;

  try {
    const result = await userService.validateLogin(username, password);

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
  createToken
};
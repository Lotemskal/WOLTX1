const express = require('express');
const tokenController = require('../controllers/tokenController');

const router = express.Router();

router.post('/tokens', tokenController.createToken);

module.exports = router;
const express = require('express');
const searchController = require('../controllers/searchController');

const router = express.Router();

router.get('/search/:query', searchController.search);

module.exports = router;

const searchService = require('../services/searchService');

function search(req, res) {
  const results = searchService.search(req.params.query);

  return res.status(200).json(results);
}

module.exports = {
  search
};

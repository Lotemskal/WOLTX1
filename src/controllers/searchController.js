const searchService = require('../services/searchService');

async function search(req, res) {
  try {
    const results = await searchService.search(req.params.query);
    return res.status(200).json(results);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = {
  search
};

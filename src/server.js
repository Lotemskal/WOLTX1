const storage = require('../api/storage');

// Load data from db.json BEFORE initializing app
storage.load();

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`EX3 MVC Food Delivery API is running on port ${PORT}`);
});
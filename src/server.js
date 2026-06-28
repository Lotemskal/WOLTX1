const app = require('./app');
const { connectDB } = require('./data/db');

const PORT = process.env.PORT || 3000;

// Connect to MongoDB then start the server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`EX3 MVC Food Delivery API is running on port ${PORT}`);
  });
});


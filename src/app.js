const express = require('express');
const userRoutes = require('./routes/userRoutes');
const tokenRoutes = require('./routes/tokenRoutes');
const productRoutes = require('./routes/productRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();

/* allows the server to parse JSON request bodies, increased limit for Base64 images */
app.use(express.json({ limit: '20mb' }));

/* the route /users becomes available under the /api prefix (/api/users) */
app.use('/api', userRoutes);
app.use('/api', tokenRoutes);
app.use('/api', productRoutes);
app.use('/api', restaurantRoutes);
app.use('/api', orderRoutes);
app.use('/api', searchRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'EX3 MVC Food Delivery API is running'
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

module.exports = app;

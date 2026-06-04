const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();

/* allows the server to parse JSON request bodies */
app.use(express.json());

/* the route /users becomes available under the /api prefix (/api/users) */
app.use('/api', userRoutes);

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
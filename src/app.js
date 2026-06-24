const express = require('express');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const tokenRoutes = require('./routes/tokenRoutes');
const productRoutes = require('./routes/productRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();

/* allows the server to parse JSON request bodies, increased limit for Base64 images */
app.use(express.json({ limit: '20mb' }));

/* API routes */
app.use('/api', userRoutes);
app.use('/api', tokenRoutes);
app.use('/api', productRoutes);
app.use('/api', restaurantRoutes);
app.use('/api', orderRoutes);
app.use('/api', searchRoutes);

/*
 * API 404 route.
 * This only handles missing /api routes.
 * It must stay before the React fallback.
 */
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'API route not found'
  });
});

/*
 * Serve the React production build.
 * Before running the backend locally, build the frontend with:
 * cd frontend
 * npm run build
 */
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');

app.use(express.static(frontendDistPath));

/*
 * React Router fallback.
 * This allows direct navigation/refresh on React pages.
 * Do not use app.get('*') because this Express/router version throws an error.
 */
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

module.exports = app;
const express = require('express');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const tokenRoutes = require('./routes/tokenRoutes');
const productRoutes = require('./routes/productRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();

/*
 * Allows the server to parse JSON request bodies.
 * The limit is increased because registration may include a Base64 user image.
 */
app.use(express.json({ limit: '20mb' }));

/*
 * API routes.
 * These must stay before the React static files route.
 */
app.use('/api', userRoutes);
app.use('/api', tokenRoutes);
app.use('/api', productRoutes);
app.use('/api', restaurantRoutes);
app.use('/api', orderRoutes);
app.use('/api', searchRoutes);

/*
 * If an API route does not exist, return JSON 404.
 * This must be before the React fallback route.
 */
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

/*
 * Serve the React production build.
 * The frontend must be built first using:
 * cd frontend
 * npm run build
 */
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');

app.use(express.static(frontendDistPath, {
  setHeaders: (res, filePath) => {
    const contentType = res.getHeader('Content-Type');
    if (contentType && !contentType.includes('charset')) {
      res.setHeader('Content-Type', `${contentType}; charset=utf-8`);
    }
  }
}));

/*
 * React Router fallback.
 * This allows pages like /login, /register, /restaurants/1, etc.
 * to work when the user refreshes the browser.
 *
 * Do not use app.get('*') here because this Express/router version
 * throws "Missing parameter name" for '*'.
 */
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

module.exports = app;
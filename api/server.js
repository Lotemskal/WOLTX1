require('dotenv').config();
const express = require('express');
const storage = require('./storage');
const app = express();
app.use(express.json());
// Load data from the JSON file (or create an empty one)
storage.load();
// Add one demo restaurant if there is none yet
if (!storage._state().restaurants.length) {
  const { randomUUID } = require('crypto');
  storage._state().restaurants.push({ id: randomUUID(), name: 'Demo Resto' });
  storage.save();
}
// Health check route
app.get('/health', (_req, res) => res.json({ ok: true }));
// Start the server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('Server listening on', port);
});


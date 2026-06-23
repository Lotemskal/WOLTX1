const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'data', 'db.json');
let state = { restaurants: [], products: [] };
function load() {
  try {
    const txt = fs.readFileSync(DB_FILE, 'utf8');
    state = JSON.parse(txt);
  } catch {
    state = { restaurants: [], products: [] };
    save();
  }
}

function loadDemoDataIfRequested() {
  if (process.env.LOAD_DEMO_DATA !== 'true') {
    return;
  }
  try {
    const demoPath = path.join(__dirname, 'data', 'demoData.json');
    const demoText = fs.readFileSync(demoPath, 'utf8');
    const demoState = JSON.parse(demoText);
    if (Array.isArray(demoState.restaurants) && Array.isArray(demoState.products)) {
      state = demoState;
      save();
      console.log('Loaded demo data from api/data/demoData.json');
    }
  } catch (err) {
    console.warn('Failed to load demo data:', err.message);
  }
}
function save() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
  fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2));
}
function restaurantExists(id) {
  return state.restaurants.some(r => r.id === id);
}
function listProductsByRestaurant(restaurantId) {
  return state.products.filter(p => p.restaurantId === restaurantId);
}
function searchProducts(query) {
  if (typeof query !== 'string' || !query.trim()) {
    return [];
  }

  const normalizedQuery = query.trim().toLowerCase();

  return state.products.filter(product =>
    [product.name, product.description].some(
      value =>
        typeof value === 'string' &&
        value.toLowerCase().includes(normalizedQuery)
    )
  );
}
function getProduct(restaurantId, productId) {
  return state.products.find(p => p.restaurantId === restaurantId && p.id === productId) || null;
}
function createProduct({ restaurantId, name, description, priceCents, isAvailable = true }) {
  if (!restaurantExists(restaurantId)) throw new Error('restaurant_not_found');
  if (!name || typeof name !== 'string') throw new Error('invalid_name');
  if (!Number.isInteger(priceCents) || priceCents < 0) throw new Error('invalid_price');
  const now = new Date().toISOString();
  const prod = {
    id: randomUUID(),
    restaurantId,
    name,
    description,
    priceCents,
    isAvailable: Boolean(isAvailable),
    createdAt: now,
    updatedAt: now
  };
  state.products.push(prod);
  save();
  return prod;
}
function updateProduct(restaurantId, productId, patch) {
  const p = getProduct(restaurantId, productId);
  if (!p) throw new Error('product_not_found');
  if (patch.name !== undefined) {
    if (!patch.name || typeof patch.name !== 'string') throw new Error('invalid_name');
    p.name = patch.name;
  }
  if (patch.priceCents !== undefined) {
    if (!Number.isInteger(patch.priceCents) || patch.priceCents < 0) throw new Error('invalid_price');
    p.priceCents = patch.priceCents;
  }
  if (patch.description !== undefined) p.description = patch.description;
  if (patch.isAvailable !== undefined) p.isAvailable = Boolean(patch.isAvailable);
  p.updatedAt = new Date().toISOString();
  save();
  return p;
}
function deleteProduct(restaurantId, productId) {
  const i = state.products.findIndex(p => p.restaurantId === restaurantId && p.id === productId);
  if (i === -1) throw new Error('product_not_found');
  state.products.splice(i, 1);
  save();
}

// Automatically load database state when the storage module is required
load();
loadDemoDataIfRequested();

module.exports = {
  load,
  save,
  restaurantExists,
  listProductsByRestaurant,
  searchProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  _state: () => state
};

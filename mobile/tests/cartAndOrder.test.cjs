const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

// Helper to dynamically load CartContext.js with a mock React environment
function loadCartContext() {
  const filePath = path.join(__dirname, '..', 'src', 'context', 'CartContext.js');
  let content = fs.readFileSync(filePath, 'utf8');

  // Transpile ESM to CommonJS
  content = content.replace("import React, { createContext, useContext, useMemo, useState } from 'react';", "");
  content = content.replace("export function CartProvider({ children }) {", "function CartProvider({ children }) {");
  content = content.replace("export function useCart() {", "function useCart() {");
  content = content.replace(
    "return <CartContext.Provider value={value}>{children}</CartContext.Provider>;",
    "return value;"
  );
  content += "\nmodule.exports = { CartProvider };";

  // State mock
  const stateStore = { items: [] };
  const mockUseState = (initial) => {
    const setState = (updater) => {
      if (typeof updater === 'function') {
        stateStore.items = updater(stateStore.items);
      } else {
        stateStore.items = updater;
      }
    };
    return [stateStore.items, setState];
  };

  const mockUseMemo = (fn) => fn();
  const mockCreateContext = () => ({});

  const requireMock = (name) => {
    if (name === 'react') {
      return {
        createContext: mockCreateContext,
        useContext: () => {},
        useMemo: mockUseMemo,
        useState: mockUseState
      };
    }
    return {};
  };

  const m = { exports: {} };
  const fn = new Function('module', 'exports', 'require', 'useState', 'useMemo', 'createContext', content);
  fn(m, m.exports, requireMock, mockUseState, mockUseMemo, mockCreateContext);

  // Return helper to call CartProvider and get fresh state values
  const getCart = () => m.exports.CartProvider({ children: null });
  return { getCart, stateStore };
}

// Helper to dynamically load api.js with mock react-native Platform
function loadApi() {
  const filePath = path.join(__dirname, '..', 'src', 'services', 'api.js');
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace("import { Platform } from 'react-native';", "const Platform = { select: (obj) => obj.default || obj.ios || obj.android };");
  content = content.replace(/export\s+const\s+(\w+)/g, "const $1");
  content = content.replace(/export\s+async\s+function\s+(\w+)/g, "async function $1");
  content += "\nmodule.exports = { BASE_URL, createOrder, getOrders };";

  const m = { exports: {} };
  const fn = new Function('module', 'exports', 'require', content);
  fn(m, m.exports, require);
  return m.exports;
}

// ==========================================
// 1. WOLT-670: CART BEHAVIOR TESTS
// ==========================================

test('WOLT-671: Cart initializes empty', () => {
  const { getCart } = loadCartContext();
  const cart = getCart();
  assert.equal(cart.items.length, 0);
  assert.equal(cart.itemCount, 0);
  assert.equal(cart.subtotal, 0);
});

test('WOLT-672: Add menu item to cart', () => {
  const { getCart } = loadCartContext();
  let cart = getCart();
  
  const product = { id: 'p1', name: 'Margherita Pizza', price: 62 };
  const success = cart.addItem(product, '1', 'Pizza Palace');
  
  assert.ok(success);
  cart = getCart(); // Re-run to fetch updated state
  assert.equal(cart.items.length, 1);
  assert.equal(cart.items[0].name, 'Margherita Pizza');
  assert.equal(cart.items[0].quantity, 1);
});

test('WOLT-677: Increase and decrease quantity in cart', () => {
  const { getCart } = loadCartContext();
  let cart = getCart();
  
  const product = { id: 'p1', name: 'Margherita Pizza', price: 62 };
  cart.addItem(product, '1', 'Pizza Palace');
  
  // Increase quantity (1 + 1 = 2)
  cart = getCart();
  cart.changeQuantity('p1', 1);
  
  cart = getCart();
  assert.equal(cart.items[0].quantity, 2);
  assert.equal(cart.subtotal, 124);

  // Decrease quantity (2 - 1 = 1)
  cart.changeQuantity('p1', -1);
  cart = getCart();
  assert.equal(cart.items[0].quantity, 1);
  assert.equal(cart.subtotal, 62);
});

test('WOLT-678: Remove item and clear cart behavior', () => {
  const { getCart } = loadCartContext();
  let cart = getCart();
  
  const product = { id: 'p1', name: 'Margherita Pizza', price: 62 };
  cart.addItem(product, '1', 'Pizza Palace');
  
  // Remove item
  cart = getCart();
  cart.removeItem('p1');
  
  cart = getCart();
  assert.equal(cart.items.length, 0);

  // Clear cart
  cart.addItem(product, '1', 'Pizza Palace');
  cart = getCart();
  cart.clearCart();
  cart = getCart();
  assert.equal(cart.items.length, 0);
});

test('WOLT-670 Edge Case: Block adding items from a different restaurant', () => {
  const { getCart } = loadCartContext();
  let cart = getCart();
  
  const p1 = { id: 'p1', name: 'Pizza', price: 60 };
  const p2 = { id: 'p3', name: 'Sushi', price: 54 };
  
  // Add from restaurant 1
  const success1 = cart.addItem(p1, '1', 'Pizza Palace');
  assert.ok(success1);
  
  // Try adding from restaurant 2 (should be blocked)
  cart = getCart();
  const success2 = cart.addItem(p2, '2', 'Sushi Corner');
  assert.ok(!success2); // returns false
  
  cart = getCart();
  assert.equal(cart.items.length, 1);
  assert.equal(cart.items[0].id, 'p1');
});

test('WOLT-670: replaceCart replaces the entire cart', () => {
  const { getCart } = loadCartContext();
  let cart = getCart();
  
  const p1 = { id: 'p1', name: 'Pizza', price: 60 };
  const p2 = { id: 'p3', name: 'Sushi', price: 54 };
  
  cart.addItem(p1, '1', 'Pizza Palace');
  
  // replaceCart with item from restaurant 2
  cart = getCart();
  cart.replaceCart(p2, '2', 'Sushi Corner');
  
  cart = getCart();
  assert.equal(cart.items.length, 1);
  assert.equal(cart.items[0].id, 'p3');
  assert.equal(cart.items[0].restaurantId, '2');
});

// ==========================================
// 2. WOLT-682: ORDER SUBMISSION TESTS (MOCKED FETCH)
// ==========================================

test('WOLT-685 & WOLT-687: createOrder sends correct payload and headers (Mocked)', async () => {
  const api = loadApi();
  
  // Mock global fetch
  const originalFetch = global.fetch;
  let fetchCall = null;
  
  global.fetch = async (url, config) => {
    fetchCall = { url, config };
    return {
      ok: true,
      text: async () => JSON.stringify({ id: 'order_123', status: 'created' })
    };
  };

  try {
    const orderData = {
      restaurantId: '1',
      products: [{ id: 'p1', quantity: 2 }]
    };
    const token = 'mock_jwt_token';
    
    const response = await api.createOrder(orderData, token);
    
    assert.deepEqual(response, { id: 'order_123', status: 'created' });
    assert.ok(fetchCall);
    assert.equal(fetchCall.url, 'http://localhost:3000/api/orders');
    assert.equal(fetchCall.config.method, 'POST');
    assert.equal(fetchCall.config.headers['Authorization'], 'Bearer mock_jwt_token');
    assert.equal(fetchCall.config.headers['Content-Type'], 'application/json');
    assert.equal(fetchCall.config.body, JSON.stringify(orderData));
  } finally {
    global.fetch = originalFetch;
  }
});

test('WOLT-689: createOrder handles API error response correctly (Mocked)', async () => {
  const api = loadApi();
  
  const originalFetch = global.fetch;
  global.fetch = async () => {
    return {
      ok: false,
      status: 400,
      json: async () => ({ error: 'Invalid order data' }),
      text: async () => JSON.stringify({ error: 'Invalid order data' })
    };
  };

  try {
    const orderData = { restaurantId: '1', products: [] };
    await assert.rejects(
      async () => {
        await api.createOrder(orderData, 'token');
      },
      /Invalid order data/
    );
  } finally {
    global.fetch = originalFetch;
  }
});

// ==========================================
// 3. INTEGRATION TESTS (REAL BACKEND & DB)
// ==========================================

const runIntegration = process.env.RUN_INTEGRATION_TESTS === 'true';

test('WOLT-682 E2E: Real integration order submission and DB retrieval', { skip: !runIntegration }, async () => {
  const api = loadApi();
  
  // Verify if local backend server is up on port 3000
  let serverRunning = false;
  try {
    const res = await fetch('http://localhost:3000/api/restaurants');
    if (res.ok) {
      serverRunning = true;
    }
  } catch (e) {
    // Server is offline
  }

  if (!serverRunning) {
    throw new Error('E2E Integration Test failed: Local API server at http://localhost:3000 is not running, but RUN_INTEGRATION_TESTS=true was specified.');
  }

  const username = `mobile_e2e_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const password = 'StrongPass123!';
  let userId = null;
  let createdOrderId = null;

  try {
    // 1. Register a new user
    const registerRes = await fetch('http://localhost:3000/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username,
        password,
        fullName: 'Mobile Integration Tester',
        phone: '0501112222',
        address: 'Mobile E2E Lane 5'
      })
    });
    
    assert.equal(registerRes.status, 201);
    const location = registerRes.headers.get('Location') || registerRes.headers.get('location');
    userId = location ? location.split('/').pop() : null;
    assert.ok(userId);

    // 2. Log in that user to get the JWT token
    const loginRes = await fetch('http://localhost:3000/api/tokens', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    assert.equal(loginRes.status, 200);
    const loginData = await loginRes.json();
    assert.ok(loginData.token);
    const token = loginData.token;

    // 3. Place an order using the mobile api.js service function
    const orderData = {
      restaurantId: '1',
      products: [{ id: 'p1', quantity: 3 }]
    };
    
    const createdOrder = await api.createOrder(orderData, token);
    assert.ok(createdOrder);
    assert.equal(createdOrder.restaurantId, '1');
    assert.equal(createdOrder.products.length, 1);
    assert.equal(createdOrder.products[0].id, 'p1');
    assert.equal(createdOrder.products[0].quantity, 3);
    assert.ok(createdOrder.id);
    createdOrderId = createdOrder.id;

    // 4. Retrieve orders via api.js to ensure the order resides in MongoDB and matches
    const ordersList = await api.getOrders(token);
    assert.ok(Array.isArray(ordersList));
    assert.equal(ordersList.length, 1);
    assert.equal(ordersList[0].id, createdOrder.id);
    assert.equal(ordersList[0].restaurantId, '1');
    assert.equal(ordersList[0].products[0].id, 'p1');
    assert.equal(ordersList[0].products[0].quantity, 3);
  } finally {
    // Database Cleanup
    try {
      const mongoose = require('mongoose');
      if (mongoose.connection.readyState === 0) {
        await mongoose.connect('mongodb://127.0.0.1:27017/wolt', {
          serverSelectionTimeoutMS: 2000
        });
      }
      const db = mongoose.connection.db;
      if (userId) {
        await db.collection('users').deleteOne({ _id: userId });
        await db.collection('orders').deleteMany({ userId: userId });
      }
      if (createdOrderId) {
        await db.collection('orders').deleteOne({ _id: createdOrderId });
      }
      // Cleanup backup by username check
      await db.collection('users').deleteOne({ username });
      await mongoose.disconnect();
    } catch (cleanupError) {
      console.warn('   [Cleanup Warning] Could not clean up database records directly:', cleanupError.message);
    }
  }
});

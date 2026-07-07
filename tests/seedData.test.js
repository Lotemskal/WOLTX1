const request = require('supertest');
const app = require('../src/app');
const { seedDB } = require('../src/data/db');

const User = require('../src/models/userModel');
const Restaurant = require('../src/models/restaurantModel');
const Product = require('../src/models/productModel');
const Order = require('../src/models/orderModel');

describe('Demo seed data', () => {
  beforeEach(async () => {
    await seedDB();
  });

  test('seedDB inserts demo users, restaurants, products and orders into MongoDB', async () => {
    const userCount = await User.countDocuments();
    const restaurantCount = await Restaurant.countDocuments();
    const productCount = await Product.countDocuments();
    const orderCount = await Order.countDocuments();

    expect(userCount).toBeGreaterThanOrEqual(1);
    expect(restaurantCount).toBeGreaterThanOrEqual(3);
    expect(productCount).toBeGreaterThanOrEqual(6);
    expect(orderCount).toBeGreaterThanOrEqual(2);
  });

  test('seeded restaurants appear through the backend API', async () => {
    const response = await request(app).get('/api/restaurants');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    const restaurantNames = response.body.map(restaurant => restaurant.name);

    expect(restaurantNames).toContain('Pizza Palace');
    expect(restaurantNames).toContain('Sushi Corner');
    expect(restaurantNames).toContain('Burger Barn');
  });

  test('seeded products appear through the restaurant products API', async () => {
    const response = await request(app).get('/api/restaurants/1/products');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    const productNames = response.body.map(product => product.name);

    expect(productNames).toContain('Margherita Pizza');
    expect(productNames).toContain('Garlic Knots');
  });
});
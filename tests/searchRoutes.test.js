const request = require('supertest');

const memoryStore = require('../src/data/memoryStore');
const app = require('../src/app');
const jwt = require('../src/utils/jwt');

const adminToken = jwt.sign({ userId: 'search-admin', username: 'search-admin', isAdmin: true });

const pizzaRestaurant = {
  id: 'restaurant-1',
  name: 'Pizza Palace',
  description: 'Traditional Italian food'
};

const veganRestaurant = {
  id: 'restaurant-2',
  name: 'Green Bowl',
  description: 'Fresh vegan meals'
};

const pizzaProduct = {
  id: 'product-1',
  restaurantId: 'restaurant-1',
  name: 'Margherita Pizza',
  description: 'Tomato and mozzarella'
};

const veganProduct = {
  id: 'product-2',
  restaurantId: 'restaurant-2',
  name: 'Tofu Bowl',
  description: 'A vegan favorite'
};

const Restaurant = require('../src/models/restaurantModel');
const Product = require('../src/models/productModel');

beforeEach(async () => {
  await Restaurant.deleteMany({});
  await Product.deleteMany({});

  await Restaurant.create([
    {
      _id: pizzaRestaurant.id,
      name: pizzaRestaurant.name,
      description: pizzaRestaurant.description,
      address: 'Test Address 1',
      phone: '0501111111'
    },
    {
      _id: veganRestaurant.id,
      name: veganRestaurant.name,
      description: veganRestaurant.description,
      address: 'Test Address 2',
      phone: '0502222222'
    }
  ]);

  await Product.create([
    {
      _id: pizzaProduct.id,
      restaurantId: pizzaProduct.restaurantId,
      name: pizzaProduct.name,
      description: pizzaProduct.description,
      priceCents: 5000
    },
    {
      _id: veganProduct.id,
      restaurantId: veganProduct.restaurantId,
      name: veganProduct.name,
      description: veganProduct.description,
      priceCents: 6000
    }
  ]);
});

describe('GET /api/search/:query', () => {
  test('returns a restaurant matching its name', async () => {
    const response = await request(app).get('/api/search/PALACE');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([expect.objectContaining(pizzaRestaurant)]);
  });

  test('returns a product matching its name', async () => {
    const response = await request(app).get('/api/search/MARGHERITA');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([expect.objectContaining(pizzaProduct)]);
  });

  test('matches part of a restaurant name', async () => {
    const response = await request(app).get('/api/search/Pal');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([expect.objectContaining(pizzaRestaurant)]);
  });

  test('supports URL-encoded search queries containing spaces', async () => {
    const response = await request(app).get('/api/search/Green%20Bowl');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([expect.objectContaining(veganRestaurant)]);
  });

  test('returns restaurants and products matching their names', async () => {
    const response = await request(app).get('/api/search/PiZzA');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([
      expect.objectContaining(pizzaRestaurant),
      expect.objectContaining(pizzaProduct)
    ]);
  });

  test('returns restaurants and products matching their descriptions', async () => {
    const response = await request(app).get('/api/search/VEGAN');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([
      expect.objectContaining(veganRestaurant),
      expect.objectContaining(veganProduct)
    ]);
  });

  test('returns an empty JSON array when nothing matches', async () => {
    const response = await request(app).get('/api/search/sushi');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([]);
  });

  test('finds a restaurant created through the API by its description', async () => {
    const createResponse = await request(app)
      .post('/api/restaurants')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Morning Cafe',
        address: '1 Main Street',
        phone: '0501234567',
        description: 'Homemade breakfast and coffee'
      });

    expect(createResponse.status).toBe(201);

    const response = await request(app).get('/api/search/BREAKFAST');

    expect(response.status).toBe(200);
    expect(response.body).toContainEqual(
      expect.objectContaining({
        name: 'Morning Cafe',
        description: 'Homemade breakfast and coffee'
      })
    );
  });

  test('finds a product created through the API by its description', async () => {
    const createResponse = await request(app)
      .post('/api/restaurants/restaurant-1/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Garlic Bread',
        description: 'Crispy bread with fresh herbs',
        priceCents: 1800
      });

    expect(createResponse.status).toBe(201);

    const response = await request(app).get('/api/search/HERBS');

    expect(response.status).toBe(200);
    expect(response.body).toContainEqual(
      expect.objectContaining({
        name: 'Garlic Bread',
        description: 'Crispy bread with fresh herbs'
      })
    );
  });
});

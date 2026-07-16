const request = require('supertest');
const app = require('../src/app');
const jwt = require('../src/utils/jwt');

const adminToken = jwt.sign({ userId: 'admin1', username: 'admin', isAdmin: true });
const userToken = jwt.sign({ userId: 'user1', username: 'user', isAdmin: false });

const RESTAURANT_ID = '606802c5-246c-4b87-af76-b78d0aee3932';
const PRODUCT_ID = 'f1db1681-6444-4e5b-b654-c62b80b0a7f8';

const initialState = {
  restaurants: [
    {
      id: RESTAURANT_ID,
      name: 'Demo Resto'
    }
  ],
  products: [
    {
      id: PRODUCT_ID,
      restaurantId: RESTAURANT_ID,
      name: 'Pizza',
      priceCents: 4200,
      isAvailable: true,
      createdAt: '2026-06-04T09:22:22.770Z',
      updatedAt: '2026-06-04T09:22:22.770Z'
    }
  ]
};

const Restaurant = require('../src/models/restaurantModel');
const Product = require('../src/models/productModel');

beforeEach(async () => {
  await Restaurant.deleteMany({});
  await Product.deleteMany({});

  await Restaurant.create(
    initialState.restaurants.map(restaurant => ({
      _id: restaurant.id,
      name: restaurant.name,
      address: 'Test Address',
      phone: '0501234567'
    }))
  );

  await Product.create(
    initialState.products.map(product => ({
      _id: product.id,
      restaurantId: product.restaurantId,
      name: product.name,
      priceCents: product.priceCents,
      isAvailable: product.isAvailable,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt
    }))
  );
});

describe('Product endpoints', () => {
  const baseUrl = `/api/restaurants/${RESTAURANT_ID}/products`;
  const missingRestaurantUrl = '/api/restaurants/missing-restaurant/products';
  const missingProductUrl = `${baseUrl}/missing-product`;

  test('GET products returns restaurant menu', async () => {
    const response = await request(app).get(baseUrl);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(1);
    expect(response.body[0]).toMatchObject({
      id: initialState.products[0].id,
      name: 'Pizza',
      priceCents: 4200
    });
  });

  test('GET product by id returns product details', async () => {
    const response = await request(app)
      .get(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + userToken);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', PRODUCT_ID);
    expect(response.body).toMatchObject({
      restaurantId: RESTAURANT_ID,
      name: 'Pizza',
      priceCents: 4200
    });
  });

  test('POST product adds a new product (Admin)', async () => {
    const response = await request(app)
      .post(baseUrl)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Burger',
        priceCents: 5500,
        isAvailable: true
      });

    expect(response.status).toBe(201);
    expect(response.headers.location).toMatch(
      new RegExp(`^${baseUrl}/.+`)
    );
    expect(response.text).toBe('');

    const menuResponse = await request(app).get(baseUrl);
    expect(menuResponse.body).toHaveLength(2);
    expect(menuResponse.body).toContainEqual(
      expect.objectContaining({
        restaurantId: RESTAURANT_ID,
        name: 'Burger',
        priceCents: 5500,
        isAvailable: true
      })
    );
  });

  test('POST product defaults isAvailable to true (Admin)', async () => {
    const response = await request(app)
      .post(baseUrl)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Salad',
        priceCents: 2500
      });

    expect(response.status).toBe(201);
    const createdProduct = await request(app)
      .get(response.headers.location)
      .set('Authorization', 'Bearer ' + userToken);
    expect(createdProduct.body).toHaveProperty('isAvailable', true);
  });

  test('POST product accepts zero as a valid price (Admin)', async () => {
    const response = await request(app)
      .post(baseUrl)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Free Water',
        priceCents: 0
      });

    expect(response.status).toBe(201);
    const createdProduct = await request(app)
      .get(response.headers.location)
      .set('Authorization', 'Bearer ' + userToken);
    expect(createdProduct.body).toHaveProperty('priceCents', 0);
  });

  test('PATCH product updates product details (Admin)', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Pizza Margherita',
        priceCents: 4300
      });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      id: PRODUCT_ID,
      name: 'Pizza Margherita',
      priceCents: 4300
    });

    const productResponse = await request(app)
      .get(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + userToken);
    expect(productResponse.body).toMatchObject({
      name: 'Pizza Margherita',
      priceCents: 4300
    });
  });

  test('PATCH product updates description and availability (Admin)', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        description: 'Classic cheese pizza',
        isAvailable: false
      });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      description: 'Classic cheese pizza',
      isAvailable: false
    });
  });

  test('DELETE product removes the product (Admin)', async () => {
    const response = await request(app)
      .delete(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + adminToken);
    expect(response.status).toBe(204);

    const afterResponse = await request(app).get(baseUrl);
    expect(afterResponse.status).toBe(200);
    expect(afterResponse.body).toHaveLength(0);
  });

  test('POST invalid product returns 400 (Admin)', async () => {
    const response = await request(app)
      .post(baseUrl)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: '',
        priceCents: -100
      });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid product data');
  });

  test.each([
    ['missing price', { name: 'Burger' }],
    ['decimal price', { name: 'Burger', priceCents: 10.5 }],
    ['text price', { name: 'Burger', priceCents: '1000' }],
    ['non-text name', { name: 123, priceCents: 1000 }]
  ])('POST product returns 400 for %s (Admin)', async (_name, body) => {
    const response = await request(app)
      .post(baseUrl)
      .set('Authorization', 'Bearer ' + adminToken)
      .send(body);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid product data' });
  });

  test('PATCH invalid product data returns 400 without changing the product (Admin)', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ priceCents: -1 });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid product data' });

    const productResponse = await request(app)
      .get(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + userToken);
    expect(productResponse.body).toHaveProperty('priceCents', 4200);
  });

  test.each([
    ['GET menu', 'get', missingRestaurantUrl],
    ['GET product', 'get', `${missingRestaurantUrl}/${PRODUCT_ID}`],
  ])('%s returns 404 when the restaurant does not exist', async (_name, method, url) => {
    const response = await request(app)[method](url)
      .set('Authorization', 'Bearer ' + userToken)
      .send({
        name: 'Burger',
        priceCents: 5500
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Restaurant not found' });
  });

  test.each([
    ['POST product', 'post', missingRestaurantUrl],
  ])('%s returns 404 when the restaurant does not exist (Admin)', async (_name, method, url) => {
    const response = await request(app)[method](url)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Burger',
        priceCents: 5500
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Restaurant not found' });
  });

  test.each([
    ['GET', 'get'],
  ])('%s returns 404 when the product does not exist', async (_name, method) => {
    const response = await request(app)[method](missingProductUrl)
      .set('Authorization', 'Bearer ' + userToken)
      .send({
        name: 'Burger'
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Product not found' });
  });

  test.each([
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s returns 404 when the product does not exist (Admin)', async (_name, method) => {
    const response = await request(app)[method](missingProductUrl)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Burger'
      });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Product not found' });
  });

  // Security Authorization Tests for Products
  test('POST /api/restaurants/:id/products returns 401 for unauthenticated request', async () => {
    const response = await request(app)
      .post(baseUrl)
      .send({
        name: 'Burger',
        priceCents: 5500,
        isAvailable: true
      });

    expect(response.status).toBe(401);
  });

  test('POST /api/restaurants/:id/products returns 403 for non-admin request', async () => {
    const response = await request(app)
      .post(baseUrl)
      .set('Authorization', 'Bearer ' + userToken)
      .send({
        name: 'Burger',
        priceCents: 5500,
        isAvailable: true
      });

    expect(response.status).toBe(403);
    expect(response.body).toHaveProperty('error', 'Forbidden: Admin authorization required');
  });

  test('PATCH /api/restaurants/:id/products/:pId returns 401 for unauthenticated request', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
      .send({
        name: 'Burger'
      });

    expect(response.status).toBe(401);
  });

  test('PATCH /api/restaurants/:id/products/:pId returns 403 for non-admin request', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + userToken)
      .send({
        name: 'Burger'
      });

    expect(response.status).toBe(403);
  });

  test('DELETE /api/restaurants/:id/products/:pId returns 401 for unauthenticated request', async () => {
    const response = await request(app)
      .delete(`${baseUrl}/${PRODUCT_ID}`);

    expect(response.status).toBe(401);
  });

  test('DELETE /api/restaurants/:id/products/:pId returns 403 for non-admin request', async () => {
    const response = await request(app)
      .delete(`${baseUrl}/${PRODUCT_ID}`)
      .set('Authorization', 'Bearer ' + userToken);

    expect(response.status).toBe(403);
  });
});

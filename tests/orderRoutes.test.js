const request = require('supertest');
const Restaurant = require('../src/models/restaurantModel');
const Product = require('../src/models/productModel');
const Order = require('../src/models/orderModel');
const app = require('../src/app');

const RESTAURANT_ID = 'restaurant-1';
const OTHER_RESTAURANT_ID = 'restaurant-2';
const PRODUCT_ID = 'product-1';
const OTHER_PRODUCT_ID = 'product-2';

const validOrder = {
  restaurantId: RESTAURANT_ID,
  products: [{ id: PRODUCT_ID, quantity: 2 }]
};

beforeEach(async () => {
  await Restaurant.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});

  await Restaurant.create([
    {
      _id: RESTAURANT_ID,
      name: 'Order Test Restaurant',
      address: 'Test Address 1',
      phone: '0501111111'
    },
    {
      _id: OTHER_RESTAURANT_ID,
      name: 'Other Restaurant',
      address: 'Test Address 2',
      phone: '0502222222'
    }
  ]);

  await Product.create([
    {
      _id: PRODUCT_ID,
      restaurantId: RESTAURANT_ID,
      name: 'Order Test Product',
      priceCents: 4200,
      isAvailable: true
    },
    {
      _id: OTHER_PRODUCT_ID,
      restaurantId: OTHER_RESTAURANT_ID,
      name: 'Other Product',
      priceCents: 2500,
      isAvailable: true
    }
  ]);
});

describe('Order endpoints', () => {
  test('GET /api/orders returns an empty array when the user has no orders', async () => {
    const response = await request(app)
      .get('/api/orders')
      .set('user-id', 'user-with-no-orders');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([]);
  });

  test('POST /api/orders creates an order', async () => {
    const response = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    expect(response.status).toBe(201);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toMatchObject({
      userId: 'user-1',
      ...validOrder
    });
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/orders returns only the requesting user orders', async () => {
    const ownOrder = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);
    await request(app)
      .post('/api/orders')
      .set('user-id', 'user-2')
      .send(validOrder);

    const response = await request(app)
      .get('/api/orders')
      .set('user-id', 'user-1');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([ownOrder.body]);
  });

  test('GET /api/orders/:id returns an existing order', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);
    const response = await request(app)
      .get(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(created.body);
  });

  test('GET /api/orders/:id returns 400 without a user-id header', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const response = await request(app).get(`/api/orders/${created.body.id}`);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'User id header is required' });
  });

  test('GET /api/orders/:id does not expose another user order', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const response = await request(app)
      .get(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-2');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Order not found' });
  });

  test('PATCH /api/orders/:id updates an order', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);
    const updatedProducts = [{ id: PRODUCT_ID, quantity: 1 }];
    const response = await request(app)
      .patch(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1')
      .send({ products: updatedProducts });

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('products');
    expect(response.body.products).toEqual(updatedProducts);
  });

  test('PATCH /api/orders/:id persists hidden state across subsequent requests', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const hidden = await request(app)
      .patch(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1')
      .send({ isHidden: true });

    expect(hidden.status).toBe(200);
    expect(hidden.body.isHidden).toBe(true);

    const afterReload = await request(app)
      .get('/api/orders')
      .set('user-id', 'user-1');
    expect(afterReload.body).toHaveLength(1);
    expect(afterReload.body[0].isHidden).toBe(true);
  });

  test('PATCH /api/orders/:id rejects a non-boolean hidden state', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const response = await request(app)
      .patch(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1')
      .send({ isHidden: 'yes' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'isHidden must be a boolean' });
  });

  test('DELETE /api/orders/:id removes an order', async () => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);
    const response = await request(app)
      .delete(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1');

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});

    const afterDelete = await request(app)
      .get(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1');
    expect(afterDelete.status).toBe(404);

    const ordersAfterReload = await request(app)
      .get('/api/orders')
      .set('user-id', 'user-1');
    expect(ordersAfterReload.body).toEqual([]);
  });

  test.each([
    ['POST', 'post'],
    ['GET', 'get']
  ])('%s /api/orders returns 400 without a user-id header', async (_name, method) => {
    const response = await request(app)[method]('/api/orders').send(validOrder);

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'User id header is required' });
  });

  test.each([
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s /api/orders/:id returns 400 without a user-id header', async (_name, method) => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const response = await request(app)[method](`/api/orders/${created.body.id}`).send({
      products: validOrder.products
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'User id header is required' });
  });

  test.each([
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s /api/orders/:id does not allow another user order', async (_name, method) => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const response = await request(app)[method](`/api/orders/${created.body.id}`)
      .set('user-id', 'user-2')
      .send({ products: validOrder.products });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Order not found' });
  });

  test('POST /api/orders returns 400 for invalid order data', async () => {
    const response = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send({ restaurantId: 'restaurant-1', products: [] });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'restaurantId and products are required' });
  });

  test.each([
    ['missing restaurantId', { products: validOrder.products }],
    ['missing products', { restaurantId: validOrder.restaurantId }],
    ['products is not an array', { restaurantId: validOrder.restaurantId, products: 'product-1' }]
  ])('POST /api/orders returns 400 when %s', async (_name, body) => {
    const response = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(body);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'restaurantId and products are required' });
  });

  test.each([
    ['restaurantId does not exist', { restaurantId: 'missing-restaurant', products: validOrder.products }],
    ['product id does not exist', { restaurantId: RESTAURANT_ID, products: [{ id: 'missing-product', quantity: 1 }] }],
    ['product belongs to another restaurant', { restaurantId: RESTAURANT_ID, products: [{ id: OTHER_PRODUCT_ID, quantity: 1 }] }],
    ['quantity is missing', { restaurantId: RESTAURANT_ID, products: [{ id: PRODUCT_ID }] }],
    ['quantity is zero', { restaurantId: RESTAURANT_ID, products: [{ id: PRODUCT_ID, quantity: 0 }] }],
    ['quantity is negative', { restaurantId: RESTAURANT_ID, products: [{ id: PRODUCT_ID, quantity: -3 }] }],
    ['quantity is decimal', { restaurantId: RESTAURANT_ID, products: [{ id: PRODUCT_ID, quantity: 1.5 }] }],
    ['quantity is text', { restaurantId: RESTAURANT_ID, products: [{ id: PRODUCT_ID, quantity: '2' }] }],
    ['product uses productId instead of id', { restaurantId: RESTAURANT_ID, products: [{ productId: PRODUCT_ID, quantity: 1 }] }],
    ['product id is blank', { restaurantId: RESTAURANT_ID, products: [{ id: '   ', quantity: 1 }] }]
  ])('POST /api/orders returns 400 when %s', async (_name, body) => {
    const response = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(body);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid order data' });
    expect(await Order.countDocuments()).toBe(0);
  });

  test.each([
    ['product id does not exist', [{ id: 'missing-product', quantity: 1 }]],
    ['quantity is negative', [{ id: PRODUCT_ID, quantity: -1 }]],
    ['product uses productId instead of id', [{ productId: PRODUCT_ID, quantity: 1 }]]
  ])('PATCH /api/orders/:id returns 400 when %s', async (_name, products) => {
    const created = await request(app)
      .post('/api/orders')
      .set('user-id', 'user-1')
      .send(validOrder);

    const response = await request(app)
      .patch(`/api/orders/${created.body.id}`)
      .set('user-id', 'user-1')
      .send({ products });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid order data' });
    
    const savedOrder = await Order.findById(created.body.id);
    expect(savedOrder.products.map(p => ({ id: p.id, quantity: p.quantity }))).toEqual(validOrder.products);
  });

  test.each([
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s /api/orders/:id returns 404 for a missing order', async (_name, method) => {
    const response = await request(app)[method]('/api/orders/missing')
      .set('user-id', 'user-1')
      .send({ products: validOrder.products });

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Order not found' });
  });

  test('GET /api/orders/:id returns 404 for a missing order', async () => {
    const response = await request(app)
      .get('/api/orders/missing')
      .set('user-id', 'user-1');

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Order not found' });
  });
});

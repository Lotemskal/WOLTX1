const fs = require('fs');
const os = require('os');
const path = require('path');
const request = require('supertest');

const TEST_DB = path.join(os.tmpdir(), `wolt-product-routes-${process.pid}.json`);
process.env.DB_FILE = TEST_DB;

const storage = require('../api/storage');
const app = require('../src/app');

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

function resetDatabase() {
  fs.writeFileSync(TEST_DB, JSON.stringify(initialState, null, 2));
}

const memoryStore = require('../src/data/memoryStore');

beforeEach(() => {
  memoryStore.restaurants.length = 0;
  memoryStore.products.length = 0;

  memoryStore.restaurants.push(
    ...initialState.restaurants.map(restaurant => ({
      ...restaurant
    }))
  );

  memoryStore.products.push(
    ...initialState.products.map(product => ({
      ...product
    }))
  );
});

afterAll(() => {
  if (fs.existsSync(TEST_DB)) {
    try {
      fs.unlinkSync(TEST_DB);
    } catch {
      // A synchronized filesystem may briefly keep the test file locked.
    }
  }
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
    const response = await request(app).get(`${baseUrl}/${PRODUCT_ID}`);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', PRODUCT_ID);
    expect(response.body).toMatchObject({
      restaurantId: RESTAURANT_ID,
      name: 'Pizza',
      priceCents: 4200
    });
  });

  test('POST product adds a new product', async () => {
    const response = await request(app)
      .post(baseUrl)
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

  test('POST product defaults isAvailable to true', async () => {
    const response = await request(app)
      .post(baseUrl)
      .send({
        name: 'Salad',
        priceCents: 2500
      });

    expect(response.status).toBe(201);
    const createdProduct = await request(app).get(response.headers.location);
    expect(createdProduct.body).toHaveProperty('isAvailable', true);
  });

  test('POST product accepts zero as a valid price', async () => {
    const response = await request(app)
      .post(baseUrl)
      .send({
        name: 'Free Water',
        priceCents: 0
      });

    expect(response.status).toBe(201);
    const createdProduct = await request(app).get(response.headers.location);
    expect(createdProduct.body).toHaveProperty('priceCents', 0);
  });

  test('PATCH product updates product details', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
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

    const productResponse = await request(app).get(`${baseUrl}/${PRODUCT_ID}`);
    expect(productResponse.body).toMatchObject({
      name: 'Pizza Margherita',
      priceCents: 4300
    });
  });

  test('PATCH product updates description and availability', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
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

  test('DELETE product removes the product', async () => {
    const response = await request(app).delete(`${baseUrl}/${PRODUCT_ID}`);
    expect(response.status).toBe(204);

    const afterResponse = await request(app).get(baseUrl);
    expect(afterResponse.status).toBe(200);
    expect(afterResponse.body).toHaveLength(0);
  });

  test('POST invalid product returns 400', async () => {
    const response = await request(app)
      .post(baseUrl)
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
  ])('POST product returns 400 for %s', async (_name, body) => {
    const response = await request(app).post(baseUrl).send(body);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid product data' });
  });

  test('PATCH invalid product data returns 400 without changing the product', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/${PRODUCT_ID}`)
      .send({ priceCents: -1 });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid product data' });

    const productResponse = await request(app).get(`${baseUrl}/${PRODUCT_ID}`);
    expect(productResponse.body).toHaveProperty('priceCents', 4200);
  });

  test.each([
    ['GET menu', 'get', missingRestaurantUrl],
    ['POST product', 'post', missingRestaurantUrl],
    ['GET product', 'get', `${missingRestaurantUrl}/${PRODUCT_ID}`],
    ['PATCH product', 'patch', `${missingRestaurantUrl}/${PRODUCT_ID}`],
    ['DELETE product', 'delete', `${missingRestaurantUrl}/${PRODUCT_ID}`]
  ])('%s returns 404 when the restaurant does not exist', async (_name, method, url) => {
    const response = await request(app)[method](url).send({
      name: 'Burger',
      priceCents: 5500
    });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Restaurant not found' });
  });

  test.each([
    ['GET', 'get'],
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s returns 404 when the product does not exist', async (_name, method) => {
    const response = await request(app)[method](missingProductUrl).send({
      name: 'Burger'
    });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'Product not found' });
  });
});

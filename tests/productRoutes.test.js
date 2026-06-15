const fs = require('fs');
const path = require('path');
const request = require('supertest');
const storage = require('../api/storage');

const TEST_DB = path.join(__dirname, 'test-db.json');
process.env.DB_FILE = TEST_DB;

const app = require('../src/app');

const initialState = {
  restaurants: [
    {
      id: '606802c5-246c-4b87-af76-b78d0aee3932',
      name: 'Demo Resto'
    }
  ],
  products: [
    {
      id: 'f1db1681-6444-4e5b-b654-c62b80b0a7f8',
      restaurantId: '606802c5-246c-4b87-af76-b78d0aee3932',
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

beforeEach(() => {
  resetDatabase();
  storage.load();
});

afterAll(() => {
  if (fs.existsSync(TEST_DB)) {
    fs.unlinkSync(TEST_DB);
  }
});

describe('Product endpoints', () => {
  const baseUrl = '/api/restaurants/606802c5-246c-4b87-af76-b78d0aee3932/products';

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
    const response = await request(app).get(`${baseUrl}/f1db1681-6444-4e5b-b654-c62b80b0a7f8`);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('id', 'f1db1681-6444-4e5b-b654-c62b80b0a7f8');
    expect(response.body).toMatchObject({
      restaurantId: '606802c5-246c-4b87-af76-b78d0aee3932',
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
    expect(response.body).toHaveProperty('id');
    expect(response.body).toMatchObject({
      restaurantId: '606802c5-246c-4b87-af76-b78d0aee3932',
      name: 'Burger',
      priceCents: 5500,
      isAvailable: true
    });
  });

  test('PATCH product updates product details', async () => {
    const response = await request(app)
      .patch(`${baseUrl}/f1db1681-6444-4e5b-b654-c62b80b0a7f8`)
      .send({
        name: 'Pizza Margherita',
        priceCents: 4300
      });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      id: 'f1db1681-6444-4e5b-b654-c62b80b0a7f8',
      name: 'Pizza Margherita',
      priceCents: 4300
    });
  });

  test('DELETE product removes the product', async () => {
    const response = await request(app).delete(`${baseUrl}/f1db1681-6444-4e5b-b654-c62b80b0a7f8`);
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
});
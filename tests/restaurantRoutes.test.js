const request = require('supertest');
const memoryStore = require('../src/data/memoryStore');
const app = require('../src/app');

const validRestaurant = {
  name: 'Morning Cafe',
  address: '1 Main Street',
  phone: '0501234567',
  description: 'Breakfast and coffee'
};

beforeEach(() => {
  memoryStore.restaurants.length = 0;
});

describe('Restaurant endpoints', () => {
  test('GET /api/restaurants returns a JSON array', async () => {
    const response = await request(app).get('/api/restaurants');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual([]);
  });

  test('POST and GET /api/restaurants create and return a restaurant', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);

    expect(created.status).toBe(201);
    expect(created.headers['content-type']).toMatch(/json/);
    expect(created.body).toMatchObject(validRestaurant);

    const response = await request(app).get(`/api/restaurants/${created.body.id}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual(created.body);
  });

  test('PATCH /api/restaurants/:id updates a restaurant', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);
    const response = await request(app)
      .patch(`/api/restaurants/${created.body.id}`)
      .send({ name: 'Evening Cafe' });

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('name', 'Evening Cafe');
  });

  test('PATCH /api/restaurants/:id updates phone and description', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);
    const response = await request(app)
      .patch(`/api/restaurants/${created.body.id}`)
      .send({
        phone: '0521234567',
        description: 'Dinner and desserts'
      });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      phone: '0521234567',
      description: 'Dinner and desserts'
    });
  });

  test('POST /api/restaurants allows an omitted optional description', async () => {
    const { description, ...restaurantWithoutDescription } = validRestaurant;
    const response = await request(app)
      .post('/api/restaurants')
      .send(restaurantWithoutDescription);

    expect(response.status).toBe(201);
    expect(response.body).not.toHaveProperty('error');
  });

  test('DELETE /api/restaurants/:id removes a restaurant', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);
    const response = await request(app)
      .delete(`/api/restaurants/${created.body.id}`);

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});

    const afterDelete = await request(app)
      .get(`/api/restaurants/${created.body.id}`);
    expect(afterDelete.status).toBe(404);
  });

  test('POST /api/restaurants returns 400 for missing required data', async () => {
    const response = await request(app)
      .post('/api/restaurants')
      .send({ name: 'Incomplete Restaurant' });

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });

  test('PATCH /api/restaurants/:id returns 400 for an invalid name', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);
    const response = await request(app)
      .patch(`/api/restaurants/${created.body.id}`)
      .send({ name: '' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid restaurant name' });
  });

  test.each([
    ['too short', '123456789'],
    ['too long', '12345678901'],
    ['letters', '05012abc67'],
    ['a number instead of text', 501234567]
  ])('POST /api/restaurants returns 400 when phone is %s', async (_name, phone) => {
    const response = await request(app)
      .post('/api/restaurants')
      .send({ ...validRestaurant, phone });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Phone must contain exactly 10 digits'
    });
  });

  test('PATCH /api/restaurants/:id returns 400 for an invalid phone', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);
    const response = await request(app)
      .patch(`/api/restaurants/${created.body.id}`)
      .send({ phone: '123' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Phone must contain exactly 10 digits'
    });
  });

  test.each([
    ['GET', 'get'],
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s /api/restaurants/:id returns 404 for a missing restaurant', async (_name, method) => {
    const response = await request(app)[method]('/api/restaurants/missing').send({
      name: 'Updated Restaurant'
    });

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Restaurant not found' });
  });
});

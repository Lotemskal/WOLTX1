const request = require('supertest');
const memoryStore = require('../src/data/memoryStore');
const app = require('../src/app');
const jwt = require('../src/utils/jwt');

const adminToken = jwt.sign({ userId: 'admin1', username: 'admin', isAdmin: true });
const userToken = jwt.sign({ userId: 'user1', username: 'user', isAdmin: false });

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

  test('POST and GET /api/restaurants create and return a restaurant (Admin)', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);

    expect(created.status).toBe(201);
    expect(created.headers.location).toMatch(/^\/api\/restaurants\/.+/);
    expect(created.text).toBe('');

    const response = await request(app).get(created.headers.location);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject(validRestaurant);
  });

  test('PATCH /api/restaurants/:id updates a restaurant (Admin)', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .patch(created.headers.location)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ name: 'Evening Cafe' });

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('name', 'Evening Cafe');
  });

  test('PATCH /api/restaurants/:id updates phone and description (Admin)', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .patch(created.headers.location)
      .set('Authorization', 'Bearer ' + adminToken)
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

  test('POST /api/restaurants allows an omitted optional description (Admin)', async () => {
    const { description, ...restaurantWithoutDescription } = validRestaurant;
    const response = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(restaurantWithoutDescription);

    expect(response.status).toBe(201);
    expect(response.headers.location).toMatch(/^\/api\/restaurants\/.+/);
    expect(response.text).toBe('');
  });

  test('DELETE /api/restaurants/:id removes a restaurant (Admin)', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .delete(created.headers.location)
      .set('Authorization', 'Bearer ' + adminToken);

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});

    const afterDelete = await request(app)
      .get(created.headers.location);
    expect(afterDelete.status).toBe(404);
  });

  test('POST /api/restaurants returns 400 for missing required data (Admin)', async () => {
    const response = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ name: 'Incomplete Restaurant' });

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });

  test('PATCH /api/restaurants/:id returns 400 for an invalid name (Admin)', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .patch(created.headers.location)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ name: '' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Invalid restaurant name' });
  });

  test.each([
    ['too short', '123456789'],
    ['too long', '12345678901'],
    ['letters', '05012abc67'],
    ['a number instead of text', 501234567]
  ])('POST /api/restaurants returns 400 when phone is %s (Admin)', async (_name, phone) => {
    const response = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ ...validRestaurant, phone });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Phone must contain exactly 10 digits'
    });
  });

  test('PATCH /api/restaurants/:id returns 400 for an invalid phone (Admin)', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .patch(created.headers.location)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ phone: '123' });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Phone must contain exactly 10 digits'
    });
  });

  test.each([
    ['GET', 'get'],
  ])('%s /api/restaurants/:id returns 404 for a missing restaurant', async (_name, method) => {
    const response = await request(app)[method]('/api/restaurants/missing').send({
      name: 'Updated Restaurant'
    });

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Restaurant not found' });
  });

  test.each([
    ['PATCH', 'patch'],
    ['DELETE', 'delete']
  ])('%s /api/restaurants/:id returns 404 for a missing restaurant (Admin)', async (_name, method) => {
    const response = await request(app)[method]('/api/restaurants/missing')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        name: 'Updated Restaurant'
      });

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Restaurant not found' });
  });

  // Authorization Security Tests
  test('POST /api/restaurants returns 401 for unauthenticated request', async () => {
    const response = await request(app)
      .post('/api/restaurants')
      .send(validRestaurant);

    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('error');
  });

  test('POST /api/restaurants returns 403 for non-admin request', async () => {
    const response = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + userToken)
      .send(validRestaurant);

    expect(response.status).toBe(403);
    expect(response.body).toHaveProperty('error', 'Forbidden: Admin authorization required');
  });

  test('PATCH /api/restaurants/:id returns 401 for unauthenticated request', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .patch(created.headers.location)
      .send({ name: 'Evening Cafe' });

    expect(response.status).toBe(401);
  });

  test('PATCH /api/restaurants/:id returns 403 for non-admin request', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .patch(created.headers.location)
      .set('Authorization', 'Bearer ' + userToken)
      .send({ name: 'Evening Cafe' });

    expect(response.status).toBe(403);
  });

  test('DELETE /api/restaurants/:id returns 401 for unauthenticated request', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .delete(created.headers.location);

    expect(response.status).toBe(401);
  });

  test('DELETE /api/restaurants/:id returns 403 for non-admin request', async () => {
    const created = await request(app)
      .post('/api/restaurants')
      .set('Authorization', 'Bearer ' + adminToken)
      .send(validRestaurant);
    const response = await request(app)
      .delete(created.headers.location)
      .set('Authorization', 'Bearer ' + userToken);

    expect(response.status).toBe(403);
  });
});

const request = require('supertest');
const memoryStore = require('../src/data/memoryStore');
const app = require('../src/app');

const validUser = {
  username: 'lotem',
  password: 'secret123',
  fullName: 'Lotem User',
  phone: '0501234567',
  address: '1 Main Street'
};

beforeEach(() => {
  memoryStore.users.length = 0;
});

describe('User and login endpoints', () => {
  test('POST /api/users creates a user and does not return the password', async () => {
    const response = await request(app).post('/api/users').send(validUser);

    expect(response.status).toBe(201);
    expect(response.headers.location).toMatch(/^\/api\/users\/.+/);
    expect(response.text).toBe('');

    const createdUser = await request(app).get(response.headers.location);
    expect(createdUser.status).toBe(200);
    expect(createdUser.body).toMatchObject({
      username: validUser.username,
      fullName: validUser.fullName,
      phone: validUser.phone,
      address: validUser.address
    });
    expect(createdUser.body).toHaveProperty('id');
    expect(createdUser.body).not.toHaveProperty('password');
  });

  test('GET /api/users/:id returns an existing user', async () => {
    const created = await request(app).post('/api/users').send(validUser);
    const response = await request(app).get(created.headers.location);

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toMatchObject({
      username: validUser.username,
      fullName: validUser.fullName,
      phone: validUser.phone,
      address: validUser.address
    });
  });

  test('POST /api/tokens logs in with valid credentials', async () => {
    const created = await request(app).post('/api/users').send(validUser);
    const createdUser = await request(app).get(created.headers.location);
    const response = await request(app).post('/api/tokens').send({
      username: validUser.username,
      password: validUser.password
    });

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('token');
    expect(response.body.userId).toBe(createdUser.body.id);
  });

  test('POST /api/users returns 400 when required data is missing', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ username: 'lotem' });

    expect(response.status).toBe(400);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });

  test('POST /api/users returns 400 for a duplicate username', async () => {
    await request(app).post('/api/users').send(validUser);
    const response = await request(app).post('/api/users').send(validUser);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: 'Username already exists' });
  });

  test.each([
    ['too short', '123456789'],
    ['too long', '12345678901'],
    ['letters', '05012abc67'],
    ['a number instead of text', 501234567]
  ])('POST /api/users returns 400 when phone is %s', async (_name, phone) => {
    const response = await request(app)
      .post('/api/users')
      .send({ ...validUser, username: `user-${_name}`, phone });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: 'Phone must contain exactly 10 digits'
    });
  });

  test('GET /api/users/:id returns 404 for a missing user', async () => {
    const response = await request(app).get('/api/users/missing-user');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'User not found' });
  });

  test.each([
    ['all credentials missing', {}, 400],
    ['username missing', { password: 'secret123' }, 400],
    ['password missing', { username: 'lotem' }, 400],
    ['invalid credentials', { username: 'lotem', password: 'wrong' }, 401]
  ])('POST /api/tokens rejects %s', async (_name, body, status) => {
    await request(app).post('/api/users').send(validUser);
    const response = await request(app).post('/api/tokens').send(body);

    expect(response.status).toBe(status);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toHaveProperty('error');
  });

  test('POST /api/tokens does not return the user password', async () => {
    await request(app).post('/api/users').send(validUser);
    const response = await request(app).post('/api/tokens').send({
      username: validUser.username,
      password: validUser.password
    });

    expect(response.status).toBe(200);
    expect(response.body).not.toHaveProperty('password');
  });
});

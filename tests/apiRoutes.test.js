const request = require('supertest');
const app = require('../src/app');

describe('API edge cases', () => {
  test('returns a JSON 404 response for an unknown route', async () => {
    const response = await request(app).get('/api/unknown');

    expect(response.status).toBe(404);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body).toEqual({ error: 'Route not found' });
  });
});

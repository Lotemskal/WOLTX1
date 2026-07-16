const request = require('supertest');
const app = require('../src/app');
const memoryStore = require('../src/data/memoryStore');
const User = require('../src/models/userModel');

//This test checks the full restaurant and order flow.
//It creates a new test user, logs in, creates a restaurant, adds a product to the restaurant menu, loads the restaurant menu, calculates the expected cart total, places an order with quantity 2, and then checks that the order appears in the user's previous orders.
//The purpose of this test is to make sure that the restaurant, menu, cart/order, and order history parts work together as one complete system.

describe('E2E restaurant, menu, cart, and order flow', () => {
  beforeEach(() => {
    memoryStore.users.length = 0;
    memoryStore.restaurants.length = 0;
    memoryStore.products.length = 0;
    memoryStore.orders.length = 0;
  });

  test('user browses restaurants, opens menu, places order, and sees previous orders', async () => {
    const userData = {
      username: 'e2e_tester',
      password: 'StrongPass123',
      fullName: 'E2E Tester',
      phone: '0501234567',
      address: 'Test Street 1'
    };

    const registration = await request(app)
      .post('/api/users')
      .send(userData);

    expect(registration.status).toBe(201);

    // Secure promotion of the E2E user to admin directly in the database
    await User.updateOne({ username: userData.username }, { isAdmin: true });
    const memUser = memoryStore.users.find(u => u.username === userData.username);
    if (memUser) {
      memUser.isAdmin = true;
    }

    const login = await request(app)
      .post('/api/tokens')
      .send({
        username: userData.username,
        password: userData.password
      });

    expect(login.status).toBe(200);
    expect(login.body).toHaveProperty('token');

    const restaurantCreation = await request(app)
      .post('/api/restaurants')
      .set('Authorization', `Bearer ${login.body.token}`)
      .send({
        name: 'E2E Pizza',
        address: 'Flow Avenue 10',
        phone: '0521234567',
        description: 'Restaurant used by the full order flow test'
      });

    expect(restaurantCreation.status).toBe(201);
    expect(restaurantCreation.headers.location).toMatch(/^\/api\/restaurants\/.+/);

    const restaurantDetails = await request(app)
      .get(restaurantCreation.headers.location);

    expect(restaurantDetails.status).toBe(200);
    expect(restaurantDetails.body).toMatchObject({
      name: 'E2E Pizza',
      address: 'Flow Avenue 10'
    });

    const productCreation = await request(app)
      .post(`${restaurantCreation.headers.location}/products`)
      .set('Authorization', `Bearer ${login.body.token}`)
      .send({
        name: 'Margherita Slice',
        description: 'A product used by the full order flow test',
        priceCents: 4200,
        isAvailable: true
      });

    expect(productCreation.status).toBe(201);
    expect(productCreation.headers.location).toMatch(
      new RegExp(`^${restaurantCreation.headers.location}/products/.+`)
    );

    const menu = await request(app)
      .get(`${restaurantCreation.headers.location}/products`);

    expect(menu.status).toBe(200);
    expect(menu.body).toHaveLength(1);
    expect(menu.body[0]).toMatchObject({
      name: 'Margherita Slice',
      priceCents: 4200,
      isAvailable: true
    });

    const expectedCartTotalCents = menu.body[0].priceCents * 2;
    expect(expectedCartTotalCents).toBe(8400);

    const orderCreation = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${login.body.token}`)
      .send({
        restaurantId: restaurantDetails.body.id,
        products: [
          {
            id: menu.body[0].id,
            quantity: 2
          }
        ]
      });

    expect(orderCreation.status).toBe(201);
    expect(orderCreation.body).toMatchObject({
      userId: login.body.userId,
      restaurantId: restaurantDetails.body.id,
      products: [
        {
          id: menu.body[0].id,
          quantity: 2
        }
      ]
    });

    const previousOrders = await request(app)
      .get('/api/orders')
      .set('Authorization', `Bearer ${login.body.token}`);

    expect(previousOrders.status).toBe(200);
    expect(previousOrders.body).toEqual([orderCreation.body]);
  });
});

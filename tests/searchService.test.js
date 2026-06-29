const Restaurant = require('../src/models/restaurantModel');
const Product = require('../src/models/productModel');
const searchService = require('../src/services/searchService');

const restaurants = [
  {
    id: 'restaurant-1',
    name: 'Pizza Palace',
    description: 'Traditional Italian food'
  },
  {
    id: 'restaurant-2',
    name: 'Green Bowl',
    description: 'Fresh VEGAN meals'
  }
];

const products = [
  {
    id: 'product-1',
    restaurantId: 'restaurant-1',
    name: 'Margherita Pizza',
    description: 'Tomato and mozzarella'
  },
  {
    id: 'product-2',
    restaurantId: 'restaurant-2',
    name: 'Tofu Bowl',
    description: 'A vegan favorite'
  }
];

beforeEach(async () => {
  await Restaurant.deleteMany({});
  await Product.deleteMany({});

  await Restaurant.create([
    {
      _id: restaurants[0].id,
      name: restaurants[0].name,
      description: restaurants[0].description,
      address: 'Test Address 1',
      phone: '0501111111'
    },
    {
      _id: restaurants[1].id,
      name: restaurants[1].name,
      description: restaurants[1].description,
      address: 'Test Address 2',
      phone: '0502222222'
    }
  ]);

  await Product.create([
    {
      _id: products[0].id,
      restaurantId: products[0].restaurantId,
      name: products[0].name,
      description: products[0].description,
      priceCents: 5000
    },
    {
      _id: products[1].id,
      restaurantId: products[1].restaurantId,
      name: products[1].name,
      description: products[1].description,
      priceCents: 6000
    }
  ]);
});

describe('searchService', () => {
  test('searches restaurant names case-insensitively', async () => {
    const results = await searchService.search('pIzZa');
    expect(results).toContainEqual(expect.objectContaining(restaurants[0]));
  });

  test('searches restaurant descriptions case-insensitively', async () => {
    const results = await searchService.search('vegan');
    expect(results).toContainEqual(expect.objectContaining(restaurants[1]));
  });

  test('searches product names case-insensitively', async () => {
    const results = await searchService.search('MARGHERITA');
    expect(results).toContainEqual(expect.objectContaining(products[0]));
  });

  test('searches product descriptions case-insensitively', async () => {
    const results = await searchService.search('VEGAN');
    expect(results).toContainEqual(expect.objectContaining(products[1]));
  });

  test('returns matching restaurants and products together', async () => {
    const results = await searchService.search('pizza');
    expect(results).toEqual([
      expect.objectContaining(restaurants[0]),
      expect.objectContaining(products[0])
    ]);
  });

  test('returns an empty array when nothing matches', async () => {
    const results = await searchService.search('sushi');
    expect(results).toEqual([]);
  });

  test('returns an empty array for an empty query', async () => {
    const results = await searchService.search('   ');
    expect(results).toEqual([]);
  });
});


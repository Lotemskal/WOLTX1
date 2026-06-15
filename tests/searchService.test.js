const os = require('os');
const path = require('path');

process.env.DB_FILE = path.join(
  os.tmpdir(),
  `wolt-search-service-${process.pid}.json`
);

const storage = require('../api/storage');
const memoryStore = require('../src/data/memoryStore');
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

beforeEach(() => {
  memoryStore.restaurants.length = 0;
  memoryStore.restaurants.push(...restaurants);

  const state = storage._state();
  state.restaurants = [];
  state.products = products;
});

afterAll(() => {
  delete process.env.DB_FILE;
});

describe('searchService', () => {
  test('searches restaurant names case-insensitively', () => {
    expect(searchService.search('pIzZa')).toContain(restaurants[0]);
  });

  test('searches restaurant descriptions case-insensitively', () => {
    expect(searchService.search('vegan')).toContain(restaurants[1]);
  });

  test('searches product names case-insensitively', () => {
    expect(searchService.search('MARGHERITA')).toContain(products[0]);
  });

  test('searches product descriptions case-insensitively', () => {
    expect(searchService.search('VEGAN')).toContain(products[1]);
  });

  test('returns matching restaurants and products together', () => {
    expect(searchService.search('pizza')).toEqual([
      restaurants[0],
      products[0]
    ]);
  });

  test('returns an empty array when nothing matches', () => {
    expect(searchService.search('sushi')).toEqual([]);
  });

  test('returns an empty array for an empty query', () => {
    expect(searchService.search('   ')).toEqual([]);
  });
});

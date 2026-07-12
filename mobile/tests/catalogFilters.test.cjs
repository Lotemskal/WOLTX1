const test = require('node:test');
const assert = require('node:assert/strict');
const { filterRestaurants, filterProducts } = require('../src/utils/catalogFilters');

const restaurants = [
  { id: '1', name: 'Pizza Palace', category: 'Italian', description: 'Stone-baked pizza', address: 'Herzl' },
  { id: '2', name: 'Green Bowl', category: 'Healthy', description: 'Fresh salads', address: 'Dizengoff' },
  { id: '3', name: 'Sushi Corner', category: 'Japanese' },
];

test('empty search returns the full restaurant list', () => {
  assert.equal(filterRestaurants(restaurants, '').length, 3);
});

test('search matches restaurant name', () => {
  assert.deepEqual(filterRestaurants(restaurants, 'pizza').map((item) => item.id), ['1']);
});

test('search matches category and other available fields', () => {
  assert.deepEqual(filterRestaurants(restaurants, 'healthy').map((item) => item.id), ['2']);
  assert.deepEqual(filterRestaurants(restaurants, 'Herzl').map((item) => item.id), ['1']);
});

test('category filter narrows the list', () => {
  assert.deepEqual(filterRestaurants(restaurants, '', 'Japanese').map((item) => item.id), ['3']);
});

test('missing fields and invalid restaurant data do not crash search', () => {
  assert.doesNotThrow(() => filterRestaurants([null, { id: '4' }], 'pizza'));
  assert.deepEqual(filterRestaurants(undefined, 'pizza'), []);
});

test('no match returns an empty list', () => {
  assert.deepEqual(filterRestaurants(restaurants, 'tacos'), []);
});

test('dish search returns matching products from allowed restaurants', () => {
  const products = [{ id: 'p1', restaurantId: '1', name: 'Pizza' }, { id: 'p2', restaurantId: '2', name: 'Salad' }];
  assert.deepEqual(filterProducts(products, 'salad', ['2']).map((item) => item.id), ['p2']);
});

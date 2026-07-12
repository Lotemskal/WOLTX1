// Add or replace food imagery here. Every screen consumes this shared catalog,
// so changing an image requires editing only its `require(...)` below.
export const PRODUCTS = [
  { id: 'p1', name: 'Margherita Pizza', price: 45, description: 'Tomato, mozzarella and fresh basil', image: require('../../assets/food/margherita.png') },
  { id: 'p2', name: 'Garlic Bread', price: 18, description: 'Crispy bread with garlic and herbs', image: require('../../assets/food/garlic-bread.png') },
  { id: 'p3', name: 'Salmon Roll', price: 52, description: 'Fresh salmon, avocado and cucumber', image: require('../../assets/food/salmon-roll.png') },
];

export const RESTAURANTS = [
  { id: '1', name: 'Pizza Palace', description: 'Stone-baked pizza and Italian favorites', address: '5 Herzl St', image: require('../../assets/food/margherita.png') },
  { id: '2', name: 'Sushi Corner', description: 'Fresh rolls, bowls and Japanese sides', address: '12 Dizengoff St', image: require('../../assets/food/salmon-roll.png') },
  { id: '3', name: 'Burger Barn', description: 'Comfort food and crispy golden sides', address: '8 Rothschild Blvd', image: require('../../assets/food/garlic-bread.png') },
];

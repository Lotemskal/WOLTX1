// Add or replace food imagery here. Every screen consumes this shared catalog,
// so changing an image requires editing only its `require(...)` below.
export const PRODUCTS = [
  { id: 'p1', restaurantId: '1', name: 'Margherita Pizza', price: 62, description: 'Tomato, mozzarella and fresh basil', image: require('../../assets/food/margherita.jpg') },
  { id: 'p2', restaurantId: '1', name: 'Garlic Knots', price: 25, description: 'Soft knots topped with garlic butter and herbs', image: require('../../assets/food/garlic-bread.jpg') },
  { id: 'p2_alt', restaurantId: '1', name: 'Garlic Bread', price: 25, description: 'Crispy bread with garlic and herbs', image: require('../../assets/food/garlic-bread.jpg') },
  { id: 'p3', restaurantId: '2', name: 'Salmon Roll', price: 54, description: 'Fresh salmon, avocado and cucumber', image: require('../../assets/food/salmon-roll.jpg') },
  { id: 'p4', restaurantId: '2', name: 'California Roll', price: 49, description: 'Crab, avocado, cucumber and sesame', image: require('../../assets/food/california-roll.jpg') },
  { id: 'p5', restaurantId: '3', name: 'Classic Cheeseburger', price: 56, description: 'Beef, cheddar, lettuce, tomato and pickles', image: require('../../assets/food/cheeseburger.jpg') },
  { id: 'p6', restaurantId: '3', name: 'Sweet Potato Fries', price: 27, description: 'Crispy fries served with a creamy dip', image: require('../../assets/food/sweet-potato-fries.jpg') },
  { id: 'p7', restaurantId: '4', name: 'Creamy Mushroom Pasta', price: 58, description: 'Fresh pasta with mushrooms and parmesan', image: require('../../assets/food/mushroom-pasta.jpg') },
  { id: 'p8', restaurantId: '4', name: 'Herb Focaccia', price: 24, description: 'Warm focaccia with olive oil and herbs', image: require('../../assets/food/herb-focaccia.jpg') },
  { id: 'p9', restaurantId: '5', name: 'Salmon Poke Bowl', price: 59, description: 'Salmon, rice, avocado and fresh vegetables', image: require('../../assets/food/salmon-poke-bowl.jpg') },
  { id: 'p10', restaurantId: '5', name: 'Mediterranean Bowl', price: 46, description: 'Quinoa, vegetables, chickpeas and tahini', image: require('../../assets/food/mediterranean-bowl.jpg') },
  { id: 'p11', restaurantId: '5', name: 'Mediterranean Salad', price: 42, description: 'Lettuce, cucumber, tomatoes, olives and feta', image: require('../../assets/food/mediterranean-salad.jpg') },
];

export const RESTAURANTS = [
  { id: '1', name: 'Pizza Palace', category: 'Italian', description: 'Stone-baked pizza and Italian favorites', address: '5 Herzl St', image: require('../../assets/food/margherita.jpg') },
  { id: '2', name: 'Sushi Corner', category: 'Japanese', description: 'Fresh rolls, bowls and Japanese sides', address: '12 Dizengoff St', image: require('../../assets/food/salmon-roll.jpg') },
  { id: '3', name: 'Burger Barn', category: 'Burgers', description: 'Comfort food and crispy golden sides', address: '8 Rothschild Blvd', image: require('../../assets/food/cheeseburger.jpg') },
  { id: '4', name: 'Pasta Fresca', category: 'Italian', description: 'Fresh Italian pasta, sauces and warm focaccia', address: '20 Ibn Gabirol St', image: require('../../assets/food/mushroom-pasta.jpg') },
  { id: '5', name: 'Green Bowl', category: 'Healthy', description: 'Colorful poke bowls and healthy Mediterranean meals', address: '14 Ben Yehuda St', image: require('../../assets/food/mediterranean-bowl.jpg') },
];

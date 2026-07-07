# WOLT-537 Demo Seed Data

This user story adds safe demo seed data for local development, QA testing, and final project demonstration.

## Seed data includes

- 3 demo restaurants: Pizza Palace, Sushi Corner, Burger Barn
- 6 demo products/menu items
- 1 safe demo user
- 2 demo orders

No real private information, real passwords, API keys, tokens, or sensitive data were added.

## Run the full system

```bash
docker compose up --build
```
## verify seeded resturants 

```bash
curl http://localhost:3000/api/restaurants
```
expected result includes:
Pizza Palace
Sushi Corner
Burger Barn

## verify seeded products 

```bash
curl http://localhost:3000/api/restaurants/1/products
```

expected result includes:
Margherita Pizza
Garlic Knots

## run automated seed tests

```bash
npm test -- --runTestsByPath tests/seedData.test.js --verbose
```

expected result: 
PASS tests/seedData.test.js
Tests: 3 passed, 3 total
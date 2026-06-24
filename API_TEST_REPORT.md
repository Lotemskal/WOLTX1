# WOLT Automatic API Test Report

## 1. Current Result

Command used:

```powershell
npm test
```

Result:

```text
Test Suites: 8 passed, 8 total
Tests:       110 passed, 110 total
Failed:      0
```

**Overall Status: PASS**

Latest run: 2026-06-24.

## 2. Users and Login Tests

Test file: `tests/userRoutes.test.js`

### Test 2.1: Create a Valid User

- Checks: A user can be created with all required information.
- Expected: Status `201`, an empty response body, and a `Location` Header.
- Also checks: A follow-up `GET` returns the created user without the password.
- Status: **PASS**

### Test 2.2: Get an Existing User

- Checks: A user can be found by ID.
- Expected: Status `200` and the correct JSON user.
- Status: **PASS**

### Test 2.3: Valid Login

- Checks: Correct username and password allow login.
- Expected: Status `200` and JSON containing `userId`.
- Status: **PASS**

### Test 2.4: Missing User Information

- Checks: A user cannot be created when required information is missing.
- Expected: Status `400` and a JSON error.
- Status: **PASS**

### Test 2.5: Duplicate Username

- Checks: Two users cannot use the same username.
- Expected: Status `400` and `Username already exists`.
- Status: **PASS**

### Test 2.6: Missing User

- Checks: Requesting a user that does not exist returns an error.
- Expected: Status `404` and `User not found`.
- Status: **PASS**

### Test 2.7: Missing Login Information

- Checks: Login requires both username and password.
- Expected: Status `400` and a JSON error.
- Status: **PASS**

### Test 2.8: Wrong Password

- Checks: Login rejects an incorrect password.
- Expected: Status `401` and a JSON error.
- Status: **PASS**

### Test 2.9: Username Missing During Login

- Checks: Login rejects a request that only contains a password.
- Expected: Status `400` and a JSON error.
- Status: **PASS**

### Test 2.10: Password Missing During Login

- Checks: Login rejects a request that only contains a username.
- Expected: Status `400` and a JSON error.
- Status: **PASS**

### Test 2.11: Login Does Not Return Password

- Checks: A successful login response does not expose the user password.
- Expected: Status `200` and no `password` field.
- Status: **PASS**

### User Phone Edge Cases

These tests check that user phone numbers must be text containing exactly 10
digits.

1. Phone has 9 digits.
   - Expected: `400`
   - Status: **PASS**

2. Phone has 11 digits.
   - Expected: `400`
   - Status: **PASS**

3. Phone contains letters.
   - Expected: `400`
   - Status: **PASS**

4. Phone is sent as a JSON number instead of text.
   - Expected: `400`
   - Status: **PASS**

## 3. Restaurant Tests

Test file: `tests/restaurantRoutes.test.js`

### Test 3.1: List Restaurants

- Checks: The API returns all restaurants.
- Expected: Status `200` and a JSON array.
- Status: **PASS**

### Test 3.2: Create and Get a Restaurant

- Checks: A restaurant can be created and then found by ID.
- Expected: Create returns `201`, an empty body, and a `Location` Header; Get returns `200`.
- Status: **PASS**

### Test 3.3: Update a Restaurant

- Checks: Restaurant information can be updated.
- Expected: Status `200` and updated JSON.
- Status: **PASS**

### Test 3.4: Delete a Restaurant

- Checks: A restaurant can be deleted.
- Expected: Delete returns `204`; getting it later returns `404`.
- Status: **PASS**

### Test 3.5: Missing Required Restaurant Information

- Checks: Name, address, and phone are required.
- Expected: Status `400` and a JSON error.
- Status: **PASS**

### Test 3.6: Empty Restaurant Name

- Checks: Updating the restaurant name to an empty value is rejected.
- Expected: Status `400`.
- Status: **PASS**

### Test 3.7: Update Restaurant Phone and Description

- Checks: A valid phone and description can be updated together.
- Expected: Status `200` and updated JSON values.
- Status: **PASS**

### Test 3.8: Optional Restaurant Description

- Checks: A restaurant can be created without a description.
- Expected: Status `201`.
- Status: **PASS**

### Restaurant Phone Edge Cases

1. Phone has 9 digits.
   - Expected: `400`
   - Status: **PASS**

2. Phone has 11 digits.
   - Expected: `400`
   - Status: **PASS**

3. Phone contains letters.
   - Expected: `400`
   - Status: **PASS**

4. Phone is a JSON number instead of text.
   - Expected: `400`
   - Status: **PASS**

5. Update restaurant with an invalid phone.
   - Expected: `400`
   - Status: **PASS**

### Missing Restaurant Edge Cases

1. Get a missing restaurant.
   - Expected: `404`
   - Status: **PASS**

2. Update a missing restaurant.
   - Expected: `404`
   - Status: **PASS**

3. Delete a missing restaurant.
   - Expected: `404`
   - Status: **PASS**

## 4. Product Tests

Test file: `tests/productRoutes.test.js`

### Test 4.1: List Products

- Checks: The restaurant menu is returned.
- Expected: Status `200` and a JSON array.
- Status: **PASS**

### Test 4.2: Get One Product

- Checks: A product can be found by its ID.
- Expected: Status `200` and the correct JSON product.
- Status: **PASS**

### Test 4.3: Create Product

- Checks: A valid product can be created and saved.
- Expected: Status `201`, an empty body, and a `Location` Header.
- Status: **PASS**

### Test 4.4: Update Product

- Checks: Product information can be changed and saved.
- Expected: Status `200`.
- Status: **PASS**

### Test 4.5: Delete Product

- Checks: A product can be removed.
- Expected: Status `204`; the product no longer appears in the menu.
- Status: **PASS**

### Test 4.6: Default Product Availability

- Checks: A product created without `isAvailable` defaults to `true`.
- Expected: Create returns `201`; a follow-up `GET` returns `"isAvailable": true`.
- Status: **PASS**

### Test 4.7: Zero Product Price

- Checks: Zero is accepted as a valid non-negative product price.
- Expected: Create returns `201`; a follow-up `GET` returns `"priceCents": 0`.
- Status: **PASS**

### Test 4.8: Update Product Description and Availability

- Checks: Product description and availability can be updated.
- Expected: Status `200` and updated JSON values.
- Status: **PASS**

### Product Error and Edge Cases

1. Create a product with an empty name and negative price.
   - Expected: `400`
   - Status: **PASS**

2. Update a product with a negative price.
   - Expected: `400`; original product stays unchanged.
   - Status: **PASS**

3. Use a missing restaurant for a product request.
   - Expected: `404`
   - Status: **PASS**

4. Get a missing product.
   - Expected: `404`
   - Status: **PASS**

5. Update a missing product.
   - Expected: `404`
   - Status: **PASS**

6. Delete a missing product.
   - Expected: `404`
   - Status: **PASS**

7. Create a product without a price.
   - Expected: `400`
   - Status: **PASS**

8. Create a product with a decimal price.
   - Expected: `400`
   - Status: **PASS**

9. Create a product with a text price.
   - Expected: `400`
   - Status: **PASS**

10. Create a product with a non-text name.
    - Expected: `400`
    - Status: **PASS**

## 5. Order Tests

Test file: `tests/orderRoutes.test.js`

### Test 5.1: Create Order

- Checks: An order can be created with a `user-id` Header and valid Body.
- Expected: Status `201` and JSON order.
- Status: **PASS**

### Test 5.2: List User Orders

- Checks: Only orders belonging to the user in the Header are returned.
- Expected: Status `200` and a JSON array.
- Status: **PASS**

### Test 5.3: Get One Order

- Checks: An order can be found by ID when the same `user-id` Header is sent.
- Expected: Status `200`.
- Status: **PASS**

### Test 5.4: Update Order

- Checks: Order products can be updated when the same `user-id` Header is sent.
- Expected: Status `200`.
- Status: **PASS**

### Test 5.5: Delete Order

- Checks: An order can be deleted when the same `user-id` Header is sent.
- Expected: Delete returns `204`; getting it later returns `404`.
- Status: **PASS**

### Test 5.6: User with No Orders

- Checks: Listing orders for a user with no orders returns an empty array.
- Expected: Status `200` and `[]`.
- Status: **PASS**

### Order Error and Edge Cases

1. Create order without `user-id`.
   - Expected: `400`
   - Status: **PASS**

2. List orders without `user-id`.
   - Expected: `400`
   - Status: **PASS**

3. Get order by ID without `user-id`.
   - Expected: `400`
   - Status: **PASS**

4. Get another user's order by ID.
   - Expected: `404`
   - Status: **PASS**

5. Update order by ID without `user-id`.
   - Expected: `400`
   - Status: **PASS**

6. Delete order by ID without `user-id`.
   - Expected: `400`
   - Status: **PASS**

7. Update another user's order.
   - Expected: `404`
   - Status: **PASS**

8. Delete another user's order.
   - Expected: `404`
   - Status: **PASS**

9. Create order with an empty products array.
   - Expected: `400`
   - Status: **PASS**

10. Get a missing order.
   - Expected: `404`
   - Status: **PASS**

11. Update a missing order.
   - Expected: `404`
   - Status: **PASS**

12. Delete a missing order.
   - Expected: `404`
   - Status: **PASS**

13. Create an order without `restaurantId`.
   - Expected: `400`
   - Status: **PASS**

14. Create an order without `products`.
   - Expected: `400`
   - Status: **PASS**

15. Create an order when `products` is not an array.
   - Expected: `400`
   - Status: **PASS**

16. Create an order with a missing restaurant ID.
   - Expected: `400`
   - Status: **PASS**

17. Create an order with a missing product ID.
   - Expected: `400`
   - Status: **PASS**

18. Create an order with a product from another restaurant.
   - Expected: `400`
   - Status: **PASS**

19. Create an order with missing, zero, negative, decimal, or text quantity.
   - Expected: `400`
   - Status: **PASS**

20. Create an order using `productId` instead of `id`.
   - Expected: `400`
   - Status: **PASS**

21. Update an order with invalid products or invalid quantity.
   - Expected: `400`
   - Status: **PASS**

## 6. Search Tests

Test files:

- `tests/searchRoutes.test.js`
- `tests/searchService.test.js`

### Search Behaviors

1. Search a restaurant by name.
   - Expected: Matching restaurant.
   - Status: **PASS**

2. Search a product by name.
   - Expected: Matching product.
   - Status: **PASS**

3. Search a restaurant by description.
   - Expected: Matching restaurant.
   - Status: **PASS**

4. Search a product by description.
   - Expected: Matching product.
   - Status: **PASS**

5. Search a word that matches both restaurants and products.
   - Expected: Combined JSON array.
   - Status: **PASS**

6. Search using uppercase and lowercase letters.
   - Expected: Same matching results.
   - Status: **PASS**

7. Search with no matching result.
   - Expected: Empty JSON array `[]`.
   - Status: **PASS**

8. Search with an empty service query.
   - Expected: Empty array `[]`.
   - Status: **PASS**

9. Find a restaurant created through the API by its description.
   - Expected: Matching restaurant.
   - Status: **PASS**

10. Find a product created through the API by its description.
    - Expected: Matching product.
    - Status: **PASS**

11. Search using part of a restaurant name.
    - Expected: Matching restaurant.
    - Status: **PASS**

12. Search using a URL-encoded query containing a space.
    - Expected: Matching restaurant.
    - Status: **PASS**

## 7. General API Edge Case

Test file: `tests/apiRoutes.test.js`

### Unknown API URL

- Checks: An unknown route returns a clear JSON error.
- Expected: Status `404` and:

```json
{
  "error": "Route not found"
}
```

- Status: **PASS**

## 8. End-to-End API Flow

Test file: `tests/e2eRestaurantCartOrderFlow.test.js`

### Test 8.1: Restaurant, Menu, Cart, and Order Flow

- Checks: A user can complete the main food-ordering flow through the API.
- Simple task: Create a user, log in, create a restaurant, create a menu product, load the menu, calculate the expected order total, place an order, and view the user's previous orders.
- Expected: Every step succeeds and the created order appears in the user's order history.
- Status: **PASS**

This test supports the Exercise 4 requirement that the app works as a complete
system and not only as separate endpoints.

## 9. Acceptance Criteria

1. Users and Login endpoints are tested.
   - Evidence: `userRoutes.test.js`
   - Status: **COVERED**

2. Restaurant endpoints are tested.
   - Evidence: `restaurantRoutes.test.js`
   - Status: **COVERED**

3. Product endpoints are tested.
   - Evidence: `productRoutes.test.js`
   - Status: **COVERED**

4. Order endpoints are tested.
   - Evidence: `orderRoutes.test.js`
   - Status: **COVERED**

5. Search endpoint is tested.
   - Evidence: `searchRoutes.test.js` and `searchService.test.js`
   - Status: **COVERED**

6. Edge cases are tested.
   - Evidence: Error and edge-case sections above.
   - Status: **COVERED**

7. Status codes are checked.
   - Evidence: Tests check `200`, `201`, `204`, `400`, `401`, and `404`.
   - Status: **COVERED**

8. JSON response format is checked.
   - Evidence: Tests check JSON content type and response Bodies.
   - Status: **COVERED**

9. Full restaurant-to-order flow is tested.
   - Evidence: `e2eRestaurantCartOrderFlow.test.js`
   - Status: **COVERED**

## 10. Validation Status and Known Gaps

### 10.1 Recently Resolved Gaps

The following validation gaps were fixed:

1. User and restaurant phone numbers must now be text containing exactly 10
   digits.
2. Phone numbers with fewer or more than 10 digits are rejected.
3. Phone numbers containing letters are rejected.
4. Phone values sent as JSON numbers instead of text are rejected.
5. Invalid restaurant phone updates are rejected.
6. Weak passwords are rejected by the backend.
7. Orders with missing or invalid product IDs are rejected.
8. Orders with products from a different restaurant are rejected.
9. Orders with missing, zero, negative, decimal, or non-numeric quantities are
   rejected.
10. Orders using `productId` instead of the required `id` field are rejected.

All resolved cases return status `400` and are covered by automatic tests.

### 10.2 Validation That Is Implemented and Tested

1. Required user fields are checked.
2. Duplicate usernames are rejected.
3. Missing or incorrect login information is rejected.
4. Required restaurant fields are checked.
5. Empty restaurant name updates are rejected.
6. Product names must be text and cannot be empty.
7. Product prices are required, must be whole numbers, and cannot be negative.
8. Product price `0` is accepted.
9. Orders require `restaurantId` and a non-empty products array.
10. All order routes require the correct `user-id` Header where applicable.
11. Missing users, restaurants, products, orders, and API URLs return `404`.
12. Weak passwords are rejected.
13. Order products must use the required `id` field.
14. Order quantities must be positive integers.
15. Order products must exist and belong to the selected restaurant.

### 10.3 Remaining Validation Gaps

These cases are not validated yet.

#### Gap 1: Names Containing Only Spaces

The API currently accepts values such as `"name": "   "`.

#### Gap 2: Very Long Text

The API currently accepts very long names, descriptions, addresses, usernames,
and passwords.

#### Gap 3: Incorrect User Field Types

The API may accept non-text values for username, full name, and address.

#### Gap 4: Incorrect Restaurant Field Types

The API may accept non-text values for restaurant name, address, and
description.

#### Gap 5: Incorrect Product Description Type

The API currently accepts a product description that is not text.

#### Gap 6: Incorrect Product Availability Type

The API currently converts non-Boolean `isAvailable` values to `true` or
`false`.

#### Gap 7: Invalid Order Update Fields

The API currently accepts unrelated fields when updating an order.

#### Gap 8: Invalid Restaurant Update Fields

The API currently accepts unrelated fields when updating a restaurant.

These gaps must not be reported as handled validation until the code and tests
are added.

## 11. Keeping This Report Updated

After changing the code:

1. Run `npm test`.
2. Update the total test count if it changed.
3. Change a test status to **FAIL** when its automatic test fails.
4. Add new edge cases when new validation rules are implemented.

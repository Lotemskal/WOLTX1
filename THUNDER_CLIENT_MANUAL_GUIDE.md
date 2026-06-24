# WOLT Thunder Client Manual Testing Guide

This guide teaches a beginner how to test the WOLT API manually with the free
version of Thunder Client.

This guide contains requests that you send yourself. It does not contain the
automatic tests.

Automatic test details and results are documented in `API_TEST_REPORT.md`.

Current final QA note:

- The automatic API suite currently passes with `97` tests.
- A full restaurant/menu/order/history E2E API test was added.


## 1. Start the Server

**Purpose:** Start the WOLT application so it can receive API requests.

Thunder Client sends requests to the server. If the server is not running,
Thunder Client cannot connect and the test will fail.

Open a terminal in the `WOLT` folder:

```powershell
npm start
```

Keep the terminal open while testing.

When the server is ready, the terminal displays:

```text
EX3 MVC Food Delivery API is running on port 3000
```

## 2. Send a Request in Thunder Client

**Purpose:** Learn how to create and send one manual API request.

Every request needs a Method and URL. Some requests also need a Body or
Header.

1. Open Thunder Client.
2. Click **New Request**.
3. Select the Method: `GET`, `POST`, `PATCH`, or `DELETE`.
4. Paste the full URL into **Enter request URL**.
5. For `POST` or `PATCH`, open **Body**, select **JSON**, and paste the Body.
6. Add a Header only when the test asks for one.
7. Click **Send**.
8. Check the returned status code, Headers, and JSON when the request returns
   JSON.

The status code tells you whether the request worked. Some create requests
return an empty Body and put the new resource URL in the `Location` response
Header.

If Thunder Client shows `Connection was refused by the server`, the API server
is not running. Start it again with `npm start` and keep that terminal open.
If the terminal returns to the PowerShell prompt immediately, the server is no
longer running.

## 3. Important Values

**Purpose:** Understand the IDs and phone format used by later requests.

Create requests usually return a new resource URL in the `Location` response
Header. Later requests use the ID from that URL to find, update, or delete the
same item.

Example:

```text
Location: /api/restaurants/ffc76e45-2353-4265-9e6a-29760a01f408
```

In this example, the restaurant ID is:

```text
ffc76e45-2353-4265-9e6a-29760a01f408
```

Replace these words with IDs returned by create requests:

- `USER_ID`
- `RESTAURANT_ID`
- `PRODUCT_ID`
- `ORDER_ID`

Valid phone numbers must be text containing exactly 10 digits:

```json
"phone": "0501234567"
```

## 4. Users and Login

**Purpose:** Check that users can register, be found by ID, and log in.

These tests also confirm that a wrong password is rejected.

### Create User

Creates a new account. The response should return `201 Created`, an empty
Body, and a `Location` Header with the new user URL.

```text
POST http://localhost:3000/api/users
```

Body:

```json
{
  "username": "lotem",
  "password": "secret",
  "fullName": "Lotem User",
  "phone": "0501234567",
  "address": "Main Street"
}
```

Expected:

- Status: `201`
- Body: empty
- Response Header: `Location: /api/users/USER_ID`

Copy the `USER_ID` from the `Location` Header.

### Get User

Checks that the server saved the user and can find it by ID.

```text
GET http://localhost:3000/api/users/USER_ID
```

Expected: `200`.

### Valid Login

Checks that the correct username and password allow login.

```text
POST http://localhost:3000/api/tokens
```

Body:

```json
{
  "username": "lotem",
  "password": "secret"
}
```

Expected: `200`.

### Invalid Login

Checks that the server rejects an incorrect password.

Send the login request with `"password": "wrong"`.

Expected: `401`.

## 5. Restaurants

**Purpose:** Check the main restaurant operations: create, list, get, and
update.

The restaurant ID returned by Create Restaurant is reused in the Get, Update,
Search, and Delete requests.

### Create Restaurant

Creates a restaurant and saves its name, address, phone, and description.

```text
POST http://localhost:3000/api/restaurants
```

Body:

```json
{
  "name": "Morning Cafe",
  "address": "Main Street",
  "phone": "0501234567",
  "description": "Breakfast and coffee"
}
```

Expected:

- Status: `201`
- Body: empty
- Response Header: `Location: /api/restaurants/RESTAURANT_ID`

Copy the `RESTAURANT_ID` from the `Location` Header.

### List Restaurants

Checks that the API returns all created restaurants.

```text
GET http://localhost:3000/api/restaurants
```

Expected: `200`.

### Get Restaurant

Checks that one restaurant can be found using its ID.

```text
GET http://localhost:3000/api/restaurants/RESTAURANT_ID
```

Expected: `200`.

### Update Restaurant

Changes the name of the created restaurant.

```text
PATCH http://localhost:3000/api/restaurants/RESTAURANT_ID
```

Body:

```json
{
  "name": "Evening Cafe"
}
```

Expected: `200`.

## 6. Products

**Purpose:** Check the main product operations for one existing restaurant.

Products belong to a restaurant, so every product URL contains a restaurant
ID. The product ID returned by Create Product is reused in later requests.

Use the `RESTAURANT_ID` copied from the Create Restaurant `Location` Header.
For example, if the Header is:

```text
Location: /api/restaurants/1
```

then use `1` instead of `RESTAURANT_ID`.

### Create Product

Creates a product with a name, description, price, and availability value.

```text
POST http://localhost:3000/api/restaurants/RESTAURANT_ID/products
```

Body:

```json
{
  "name": "Garlic Bread",
  "description": "Crispy bread with fresh herbs",
  "priceCents": 1800,
  "isAvailable": true
}
```

Expected:

- Status: `201`
- Body: empty
- Response Header:
  `Location: /api/restaurants/RESTAURANT_ID/products/PRODUCT_ID`

Copy the `PRODUCT_ID` from the `Location` Header.

### List Products

Checks that the restaurant menu contains its products.

```text
GET http://localhost:3000/api/restaurants/RESTAURANT_ID/products
```

Expected: `200`.

### Get Product

Checks that one product can be found using its ID.

```text
GET http://localhost:3000/api/restaurants/RESTAURANT_ID/products/PRODUCT_ID
```

Expected: `200`.

### Update Product

Changes the name and price of the created product.

```text
PATCH http://localhost:3000/api/restaurants/RESTAURANT_ID/products/PRODUCT_ID
```

Body:

```json
{
  "name": "Updated Garlic Bread",
  "priceCents": 2000
}
```

Expected: `200`.

## 7. Orders

**Purpose:** Check that a user can create and read orders.

Order requests use the `user-id` Header to identify the user. The order Body
contains the restaurant ID and the selected products.

Use the product field name `id` inside order items. This matches the frontend
order history page.

### Create Order

Creates an order for the user and returns a new order ID in the JSON Body.

```text
POST http://localhost:3000/api/orders
```

Header:

```text
user-id: USER_ID
```

Body:

```json
{
  "restaurantId": "RESTAURANT_ID",
  "products": [
    {
      "id": "PRODUCT_ID",
      "quantity": 2
    }
  ]
}
```

Expected: `201`. Copy the returned order ID from the JSON Body.

### List User Orders

Checks that the server returns orders belonging to the user in the Header.

```text
GET http://localhost:3000/api/orders
```

Add Header:

```text
user-id: USER_ID
```

Expected: `200`.

### Get Order

Checks that one order can be found using its ID and the same `user-id`
Header that created it.

```text
GET http://localhost:3000/api/orders/ORDER_ID
```

Add Header:

```text
user-id: USER_ID
```

Expected: `200`.

### Update Order

Changes the products of an existing order. Use the same `user-id` Header that
created the order.

```text
PATCH http://localhost:3000/api/orders/ORDER_ID
```

Header:

```text
user-id: USER_ID
```

Body:

```json
{
  "products": [
    {
      "id": "PRODUCT_ID",
      "quantity": 1
    }
  ]
}
```

Expected: `200`.

### Known Bug: Invalid Order Is Accepted

This manual check documents the open backend validation bug. Do not mark this
as fixed until the actual result changes.

```text
POST http://localhost:3000/api/orders
```

Header:

```text
user-id: USER_ID
```

Body:

```json
{
  "restaurantId": "missing-restaurant",
  "products": [
    {
      "id": "missing-product",
      "quantity": -3
    }
  ]
}
```

Expected after the bug is fixed: `400`, and no order should be saved.

Current actual result: `201`, and the invalid order is saved.

Bug name: `BUG-ORDER-VALIDATION-01`.

## 8. Search

**Purpose:** Check that users can find restaurants and products by name or
description.

The uppercase requests confirm that search works the same with uppercase and
lowercase letters. The `sushi` request confirms that no matches return an
empty array.

All search requests use Method `GET`.

```text
http://localhost:3000/api/search/evening
http://localhost:3000/api/search/BREAKFAST
http://localhost:3000/api/search/garlic
http://localhost:3000/api/search/HERBS
http://localhost:3000/api/search/sushi
```

Expected:

- Search requests return `200`.
- `sushi` returns `[]`.
- Uppercase searches also work.

## 9. Basic Error Checks

**Purpose:** Confirm that the API returns clear error status codes instead of
accepting invalid information or crashing.

### Invalid Phone

Checks that a phone number with fewer than 10 digits is rejected.

Use Create User with:

```json
"phone": "123"
```

Expected: `400`.

### Invalid Product Price

Checks that a negative product price is rejected.

Use Create Product with:

```json
{
  "name": "Invalid Product",
  "priceCents": -1
}
```

Expected: `400`.

### Missing Item

Checks that requests for IDs or URLs that do not exist return `404`.

```text
GET http://localhost:3000/api/users/missing
GET http://localhost:3000/api/restaurants/missing
GET http://localhost:3000/api/unknown
```

Expected: `404`.

For a missing order, add the `user-id` Header. Without this Header the server
correctly returns `400` because the request is missing required information.

```text
GET http://localhost:3000/api/orders/missing
```

Header:

```text
user-id: USER_ID
```

Expected: `404`.

## 10. Delete Tests

**Purpose:** Confirm that created orders, products, and restaurants can be
removed successfully.

Run these requests last because deleted items cannot be used by later tests.

Run these last:

```text
DELETE http://localhost:3000/api/orders/ORDER_ID
DELETE http://localhost:3000/api/restaurants/RESTAURANT_ID/products/PRODUCT_ID
DELETE http://localhost:3000/api/restaurants/RESTAURANT_ID
```

For deleting an order, add Header:

```text
user-id: USER_ID
```

Expected: `204`.

# WOLT — Food Delivery REST API (Exercise 3)

> A RESTful web server built with **Node.js + Express** in an **MVC architecture**, serving as the backend for a Wolt-style food delivery application.

---

## Table of Contents

* [Project Overview](#project-overview)
* [Architecture](#architecture)
* [Project Structure](#project-structure)
* [Data Models](#data-models)
* [API Reference](#api-reference)

  * [Users](#users)
  * [Tokens Login](#tokens-login)
  * [Restaurants](#restaurants)
  * [Products Menu](#products-menu)
  * [Orders](#orders)
  * [Search](#search)
* [Authentication](#authentication)
* [HTTP Status Codes](#http-status-codes)
* [Running the Project](#running-the-project)

  * [Running with Docker Recommended](#running-with-docker-recommended)
  * [Running Locally Without Docker](#running-locally-without-docker)
* [Integration with EX2 Server](#integration-with-ex2-server)
* [Example Session curl](#example-session-curl)
* [Testing and Verification](#testing-and-verification)
* [Notes and Limitations](#notes-and-limitations)
* [Branch Structure](#branch-structure)

---

## Project Overview

This project implements the server-side backend of a food delivery application similar to Wolt.

The server exposes a **RESTful JSON API** that supports:

* User registration and login
* Restaurant management: create, list, update, and delete
* Product/menu management per restaurant
* Order placement and tracking
* Full-text search across restaurants and products
* Integration with the EX2 recommendation server through a TCP socket to track product views

All EX3 application data is stored **in memory**. Restarting the EX3 server clears all users, restaurants, products, and orders. No database or file-system persistence is used for EX3, according to the assignment requirements.

The project also includes Docker support for running:

* `ex2` — the C++ recommendation TCP server
* `ex3` — the Node.js REST API server

These services run separately and communicate through Docker Compose.

---

## Architecture

The EX3 web server follows an MVC-style layered architecture.

```text
HTTP Request
    |
    v
Routes
    |
    v
Controllers
    |
    v
Services
    |
    v
Repositories
    |
    v
Memory Store
```

### Layers

* **Routes** define the URL paths and connect each endpoint to the correct controller.
* **Controllers** parse HTTP requests, call the relevant service, and return HTTP responses.
* **Services** contain the business logic and validation rules.
* **Repositories** handle access to the in-memory data store.
* **Memory Store** contains the temporary in-memory arrays for users, restaurants, products, and orders.
* **Recommendation Client** opens a TCP socket from EX3 to EX2 when product views need to be recorded.

### Design Principles

The project was designed with clean code and SOLID principles in mind:

* **Single Responsibility Principle** — each file and layer has one clear role.
* **Loose Coupling** — controllers do not directly access the data store.
* **Separation of Concerns** — routing, validation, business logic, and storage are separated.
* **Extensibility** — new endpoints and features can be added without rewriting the whole project.

---

## Project Structure

```text
WOLT/
├── src/
│   ├── server.js                   # Entry point for the EX3 Node.js HTTP server
│   ├── app.js                      # Express app setup and route mounting
│   │
│   ├── routes/                     # EX3 routing layer
│   │   ├── userRoutes.js
│   │   ├── tokenRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── searchRoutes.js
│   │
│   ├── controllers/                # EX3 HTTP request/response layer
│   │   ├── userController.js
│   │   ├── tokenController.js
│   │   ├── restaurantController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── searchController.js
│   │
│   ├── services/                   # EX3 business logic layer
│   │   ├── userService.js
│   │   ├── restaurantService.js
│   │   ├── productService.js
│   │   ├── orderService.js
│   │   └── searchService.js
│   │
│   ├── repositories/               # EX3 in-memory data access layer
│   │   ├── userRepository.js
│   │   ├── restaurantRepository.js
│   │   ├── productRepository.js
│   │   └── orderRepository.js
│   │
│   ├── models/                     # EX3 data model classes
│   │   ├── userModel.js
│   │   ├── restaurantModel.js
│   │   ├── productModel.js
│   │   └── orderModel.js
│   │
│   ├── data/
│   │   └── memoryStore.js          # Shared EX3 in-memory storage
│   │
│   ├── utils/
│   │   ├── validation.js           # Shared validation helpers
│   │   └── recommendationClient.js # TCP client for EX2 recommendation server
│   │
│   ├── server.cpp                  # EX2 C++ TCP recommendation server
│   ├── main.cpp                    # EX1/EX2 C++ entry point
│   ├── Product.cpp / Product.h
│   ├── User.cpp / User.h
│   ├── Recommender.cpp / Recommender.h
│   ├── CommandHandler.cpp / CommandHandler.h
│   └── CommandProcessor.cpp / CommandProcessor.h
│
├── tests/
│   ├── userRoutes.test.js
│   ├── restaurantRoutes.test.js
│   ├── productRoutes.test.js
│   ├── orderRoutes.test.js
│   ├── searchRoutes.test.js
│   ├── searchService.test.js
│   ├── apiRoutes.test.js
│   ├── UNIT_TESTS.cpp
│   └── processor_test.cpp
│
├── api/
│   ├── server.js                   # Legacy/EX2-facing API files kept from earlier work
│   └── storage.js
│
├── client/
│   └── client.py                   # Client utility from earlier exercise
│
├── data/
│   └── watched_products.txt
│
├── CMakeLists.txt                  # Builds the EX2 C++ recommendation server
├── Dockerfile                      # Dockerfile for EX2 C++ recommendation server
├── Dockerfile.ex3                  # Dockerfile for EX3 Node.js API server
├── docker-compose.yml              # Runs EX2 and EX3 as separate services
├── API_TEST_REPORT.md              # API verification report
├── THUNDER_CLIENT_MANUAL_GUIDE.md  # Manual API testing guide
├── package.json
├── package-lock.json
├── .dockerignore
├── .gitignore
├── details.txt
└── README.md
```

---

## Data Models

### User

| Field       | Type       | Notes                                                 |
| ----------- | ---------- | ----------------------------------------------------- |
| `id`        | string     | Auto-incremented integer stored as string             |
| `username`  | string     | Required and unique                                   |
| `password`  | string     | Stored internally and never returned in API responses |
| `fullName`  | string     | Required                                              |
| `phone`     | string     | Required, exactly 10 digits                           |
| `address`   | string     | Required                                              |
| `createdAt` | ISO string | Created automatically                                 |

### Restaurant

| Field         | Type       | Notes                                     |
| ------------- | ---------- | ----------------------------------------- |
| `id`          | string     | Auto-incremented integer stored as string |
| `name`        | string     | Required                                  |
| `address`     | string     | Required                                  |
| `phone`       | string     | Required, exactly 10 digits               |
| `description` | string     | Optional                                  |
| `createdAt`   | ISO string | Created automatically                     |

### Product

| Field          | Type       | Notes                                     |
| -------------- | ---------- | ----------------------------------------- |
| `id`           | string     | Auto-incremented integer stored as string |
| `restaurantId` | string     | Parent restaurant ID                      |
| `name`         | string     | Required                                  |
| `description`  | string     | Optional                                  |
| `priceCents`   | integer    | Required, non-negative integer            |
| `isAvailable`  | boolean    | Defaults to `true`                        |
| `createdAt`    | ISO string | Created automatically                     |
| `updatedAt`    | ISO string | Updated on PATCH                          |

### Order

| Field          | Type   | Notes                                     |
| -------------- | ------ | ----------------------------------------- |
| `id`           | string | Auto-incremented integer stored as string |
| `userId`       | string | Taken from the `user-id` HTTP header      |
| `restaurantId` | string | Required                                  |
| `products`     | array  | Required, at least one product            |

---

## API Reference

All EX3 endpoints are under the `/api` prefix.

All requests and responses use JSON.

```text
Content-Type: application/json
```

Endpoints that require a logged-in user expect a `user-id` header.

---

## Users

### Register a New User

```http
POST /api/users
```

Request body:

```json
{
  "username": "john",
  "password": "pass",
  "fullName": "John Doe",
  "phone": "0501234567",
  "address": "Tel Aviv"
}
```

Responses:

| Status            | Meaning                   |
| ----------------- | ------------------------- |
| `201 Created`     | User created successfully |
| `400 Bad Request` | Missing or invalid fields |
| `400 Bad Request` | Username already exists   |

Example:

```bash
curl -i -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass","fullName":"John Doe","phone":"0501234567","address":"Tel Aviv"}'
```

Example response:

```json
{
  "id": "1",
  "username": "john",
  "fullName": "John Doe",
  "phone": "0501234567",
  "address": "Tel Aviv",
  "createdAt": "2025-06-01T10:00:00.000Z"
}
```

Passwords are never returned in user API responses.

---

### Get User by ID

```http
GET /api/users/:id
```

Responses:

| Status          | Meaning             |
| --------------- | ------------------- |
| `200 OK`        | User found          |
| `404 Not Found` | User does not exist |

Example:

```bash
curl -i http://localhost:3000/api/users/1
```

---

## Tokens Login

### Login

```http
POST /api/tokens
```

Validates the username and password. If the credentials are valid, the server returns the user ID.

Request body:

```json
{
  "username": "john",
  "password": "pass"
}
```

Responses:

| Status             | Meaning                      |
| ------------------ | ---------------------------- |
| `200 OK`           | Credentials are valid        |
| `400 Bad Request`  | Missing username or password |
| `401 Unauthorized` | Invalid credentials          |

Example:

```bash
curl -i -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass"}'
```

Example response:

```json
{
  "userId": "1"
}
```

---

## Restaurants

### List All Restaurants

```http
GET /api/restaurants
```

Responses:

| Status   | Meaning                 |
| -------- | ----------------------- |
| `200 OK` | Returns all restaurants |

Example:

```bash
curl -i http://localhost:3000/api/restaurants
```

---

### Create a Restaurant

```http
POST /api/restaurants
```

Request body:

```json
{
  "name": "Pizza Palace",
  "address": "5 Herzl St",
  "phone": "0521234567",
  "description": "Best pizza in town"
}
```

Responses:

| Status            | Meaning                   |
| ----------------- | ------------------------- |
| `201 Created`     | Restaurant created        |
| `400 Bad Request` | Missing or invalid fields |

Example:

```bash
curl -i -X POST http://localhost:3000/api/restaurants \
  -H "Content-Type: application/json" \
  -d '{"name":"Pizza Palace","address":"5 Herzl St","phone":"0521234567","description":"Best pizza in town"}'
```

---

### Get Restaurant by ID

```http
GET /api/restaurants/:id
```

Responses:

| Status          | Meaning                   |
| --------------- | ------------------------- |
| `200 OK`        | Restaurant found          |
| `404 Not Found` | Restaurant does not exist |

---

### Update a Restaurant

```http
PATCH /api/restaurants/:id
```

Partial update. Only the fields sent in the request body are updated.

Request body example:

```json
{
  "name": "New Name",
  "address": "New Address",
  "phone": "0529876543",
  "description": "Updated description"
}
```

Responses:

| Status            | Meaning                   |
| ----------------- | ------------------------- |
| `200 OK`          | Restaurant updated        |
| `400 Bad Request` | Invalid field value       |
| `404 Not Found`   | Restaurant does not exist |

---

### Delete a Restaurant

```http
DELETE /api/restaurants/:id
```

Responses:

| Status           | Meaning                   |
| ---------------- | ------------------------- |
| `204 No Content` | Restaurant deleted        |
| `404 Not Found`  | Restaurant does not exist |

---

## Products Menu

### Get All Products for a Restaurant

```http
GET /api/restaurants/:id/products
```

Responses:

| Status          | Meaning                                 |
| --------------- | --------------------------------------- |
| `200 OK`        | Returns all products for the restaurant |
| `404 Not Found` | Restaurant does not exist               |

Example:

```bash
curl -i http://localhost:3000/api/restaurants/1/products
```

---

### Add a Product to a Restaurant

```http
POST /api/restaurants/:id/products
```

Request body:

```json
{
  "name": "Margherita",
  "description": "Classic tomato and mozzarella",
  "priceCents": 4500,
  "isAvailable": true
}
```

`priceCents` is the price in cents. For example, `4500` means 45.00.

Responses:

| Status            | Meaning                   |
| ----------------- | ------------------------- |
| `201 Created`     | Product created           |
| `400 Bad Request` | Missing or invalid fields |
| `404 Not Found`   | Restaurant does not exist |

Example:

```bash
curl -i -X POST http://localhost:3000/api/restaurants/1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Margherita","description":"Classic tomato and mozzarella","priceCents":4500}'
```

---

### Get Product by ID

```http
GET /api/restaurants/:id/products/:pId
```

When a `user-id` header is provided, this endpoint also records a product view in the EX2 recommendation server.

Responses:

| Status          | Meaning                              |
| --------------- | ------------------------------------ |
| `200 OK`        | Product found                        |
| `404 Not Found` | Restaurant or product does not exist |

Example:

```bash
curl -i http://localhost:3000/api/restaurants/1/products/1 \
  -H "user-id: 1"
```

---

### Update a Product

```http
PATCH /api/restaurants/:id/products/:pId
```

Partial update. Only the fields sent in the request body are updated.

Request body example:

```json
{
  "name": "Margherita XL",
  "description": "Bigger size",
  "priceCents": 5500,
  "isAvailable": false
}
```

Responses:

| Status            | Meaning                              |
| ----------------- | ------------------------------------ |
| `200 OK`          | Product updated                      |
| `400 Bad Request` | Invalid field value                  |
| `404 Not Found`   | Restaurant or product does not exist |

---

### Delete a Product

```http
DELETE /api/restaurants/:id/products/:pId
```

Responses:

| Status           | Meaning                              |
| ---------------- | ------------------------------------ |
| `204 No Content` | Product deleted                      |
| `404 Not Found`  | Restaurant or product does not exist |

---

## Orders

All order endpoints require the `user-id` header.

### Create an Order

```http
POST /api/orders
```

Headers:

```text
user-id: <userId>
```

Request body:

```json
{
  "restaurantId": "1",
  "products": ["1", "2"]
}
```

Responses:

| Status            | Meaning                                          |
| ----------------- | ------------------------------------------------ |
| `201 Created`     | Order created                                    |
| `400 Bad Request` | Missing `user-id`, `restaurantId`, or `products` |

Example:

```bash
curl -i -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "user-id: 1" \
  -d '{"restaurantId":"1","products":["1","2"]}'
```

---

### Get All Orders for the Logged-In User

```http
GET /api/orders
```

Headers:

```text
user-id: <userId>
```

Responses:

| Status            | Meaning                             |
| ----------------- | ----------------------------------- |
| `200 OK`          | Returns the logged-in user's orders |
| `400 Bad Request` | Missing `user-id` header            |

---

### Get Order by ID

```http
GET /api/orders/:id
```

Responses:

| Status          | Meaning              |
| --------------- | -------------------- |
| `200 OK`        | Order found          |
| `404 Not Found` | Order does not exist |

---

### Update an Order

```http
PATCH /api/orders/:id
```

Request body example:

```json
{
  "products": ["1", "3"]
}
```

Responses:

| Status          | Meaning              |
| --------------- | -------------------- |
| `200 OK`        | Order updated        |
| `404 Not Found` | Order does not exist |

---

### Delete an Order

```http
DELETE /api/orders/:id
```

Responses:

| Status           | Meaning              |
| ---------------- | -------------------- |
| `204 No Content` | Order deleted        |
| `404 Not Found`  | Order does not exist |

---

## Search

### Search Restaurants and Products

```http
GET /api/search/:query
```

Returns restaurants and products whose name or description contains the search query. Search is case-insensitive.

Responses:

| Status   | Meaning                                   |
| -------- | ----------------------------------------- |
| `200 OK` | Returns matching restaurants and products |

Example:

```bash
curl -i http://localhost:3000/api/search/pizza
```

---

## Authentication

The server currently uses a simplified header-based user identification system.

When a user logs in through:

```http
POST /api/tokens
```

the server returns:

```json
{
  "userId": "1"
}
```

This ID should be sent as an HTTP header in requests that require a logged-in user:

```text
user-id: 1
```

Endpoints that require or use this header:

* `POST /api/orders`
* `GET /api/orders`
* `GET /api/restaurants/:id/products/:pId` — used to record a product view in EX2

Full authentication enforcement is planned for the next exercise.

---

## HTTP Status Codes

| Code                        | Meaning                         | Used For                  |
| --------------------------- | ------------------------------- | ------------------------- |
| `200 OK`                    | Successful request              | GET and successful PATCH  |
| `201 Created`               | Resource created                | POST                      |
| `204 No Content`            | Successful request with no body | DELETE                    |
| `400 Bad Request`           | Invalid input                   | Missing or invalid fields |
| `401 Unauthorized`          | Authentication failed           | Invalid login credentials |
| `404 Not Found`             | Resource missing                | ID does not exist         |
| `500 Internal Server Error` | Unexpected failure              | Unhandled server error    |

---

## Running the Project

## Running with Docker Recommended

### Prerequisites

* Docker installed
* Docker Compose installed

### Step 1 — Clone the Repository and Switch to the EX-3 Branch

```bash
git clone https://github.com/AmitRothschild1/WOLT.git
cd WOLT
git checkout EX-3
```

### Step 2 — Build and Start Both Servers

```bash
docker-compose up --build
```

This starts two separate services:

* `ex2` — the C++ recommendation TCP server on port `5555`
* `ex3` — the Node.js REST API server on port `3000`

The EX3 service starts after the EX2 service and connects to it using Docker Compose environment variables:

```text
EX2_HOST=ex2
EX2_PORT=5555
```

### Step 3 — Verify the EX3 Server Is Running

Open a second terminal and run:

```bash
curl http://localhost:3000/
```

Expected response:

```json
{
  "message": "EX3 MVC Food Delivery API is running"
}
```

### Step 4 — Stop the Servers

To stop both services, press:

```text
CTRL + C
```

Then run:

```bash
docker-compose down
```

---

## Running Locally Without Docker

### Prerequisites

* Node.js v18 or higher
* npm
* `g++`, `cmake`, and `make` installed if you want to build and run the EX2 C++ server locally

### Step 1 — Clone the Repository and Switch to the EX-3 Branch

```bash
git clone https://github.com/AmitRothschild1/WOLT.git
cd WOLT
git checkout EX-3
```

### Step 2 — Build and Start the EX2 C++ Recommendation Server

Run this in the project root:

```bash
mkdir -p build
cd build
cmake ..
make
cd ..
./build/server 5555
```

Leave this terminal running. The EX2 server is now listening on port `5555`.

### Step 3 — Install Node.js Dependencies

Open a new terminal in the project root:

```bash
npm install
```

### Step 4 — Start the EX3 Server

```bash
npm start
```

The EX3 server starts on port `3000` by default.

To use demo data from `api/data/demoData.json`, set the environment variable before starting:

```bash
LOAD_DEMO_DATA=true npm start
```

To use a different port:

```bash
PORT=4000 npm start
```

### Step 5 — Verify

```bash
curl http://localhost:3000/api/restaurants
```

Expected response:

```json
[]
```

---

## Integration with EX2 Server

When a user views a product through:

```http
GET /api/restaurants/:id/products/:pId
```

and includes a `user-id` header, EX3 opens a TCP socket connection to the EX2 recommendation server and sends:

```text
PATCH <userId> <productId>
```

This is handled by:

```text
src/utils/recommendationClient.js
```

The EX2 server connection is configured through environment variables:

| Variable   | Default     | Meaning                    |
| ---------- | ----------- | -------------------------- |
| `EX2_HOST` | `127.0.0.1` | Hostname of the EX2 server |
| `EX2_PORT` | `5555`      | Port of the EX2 server     |

When running with Docker Compose, EX3 connects to EX2 using:

| Setting | Value  |
| ------- | ------ |
| Host    | `ex2`  |
| Port    | `5555` |

When running locally without Docker, EX3 connects to:

| Setting | Value       |
| ------- | ----------- |
| Host    | `127.0.0.1` |
| Port    | `5555`      |

If the EX2 server is not running, the product view request still succeeds. The EX2 call fails in a non-blocking way and logs a warning to the console.

---

## Example Session curl

The following example demonstrates a full flow from registration to placing an order.

### 1. Register a User

```bash
curl -s -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"1234","fullName":"Alice Cohen","phone":"0501112233","address":"5 Dizengoff, Tel Aviv"}'
```

### 2. Login

```bash
curl -s -X POST http://localhost:3000/api/tokens \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"1234"}'
```

Expected response:

```json
{
  "userId": "1"
}
```

### 3. Create a Restaurant

```bash
curl -s -X POST http://localhost:3000/api/restaurants \
  -H "Content-Type: application/json" \
  -d '{"name":"Sushi Spot","address":"10 Rothschild Blvd","phone":"0521234567","description":"Fresh sushi daily"}'
```

### 4. Add a Product to the Restaurant

```bash
curl -s -X POST http://localhost:3000/api/restaurants/1/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Salmon Roll","description":"6 pieces","priceCents":5500}'
```

### 5. View the Product and Record a View in EX2

```bash
curl -s http://localhost:3000/api/restaurants/1/products/1 \
  -H "user-id: 1"
```

### 6. Place an Order

```bash
curl -s -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "user-id: 1" \
  -d '{"restaurantId":"1","products":["1"]}'
```

### 7. List the User's Orders

```bash
curl -s http://localhost:3000/api/orders \
  -H "user-id: 1"
```

### 8. Search for Restaurants or Products

```bash
curl -s http://localhost:3000/api/search/sushi
```

### 9. Delete the Restaurant

```bash
curl -s -X DELETE http://localhost:3000/api/restaurants/1
```

---

## Testing and Verification

The project uses Jest and Supertest for EX3 integration tests.

Run:

```bash
npm test
```

The tests cover:

* User registration and retrieval
* Login and token creation
* Restaurant CRUD operations
* Product CRUD operations
* Order creation and management
* Search functionality
* Main API route behavior

Additional verification files are included:

| File                             | Purpose                                                |
| -------------------------------- | ------------------------------------------------------ |
| `API_TEST_REPORT.md`             | Documents API testing and verification                 |
| `THUNDER_CLIENT_MANUAL_GUIDE.md` | Provides manual API testing steps using Thunder Client |
| `EXERCISE_4_TEST_PLAN.md`        | Defines the complete Exercise 4 application test plan  |

Docker verification command:

```bash
docker-compose up --build
```

Expected result:

* EX2 starts and listens on port `5555`
* EX3 starts and listens on port `3000`
* Product view requests from EX3 can be sent to EX2 through the TCP socket connection

### Manual API Testing Screenshots

Manual API testing was also performed using Thunder Client. The screenshots document successful and failed API requests, including:

- Starting the EX3 server
- Creating and retrieving users
- Valid and invalid login
- Creating, listing, retrieving, updating, and deleting restaurants
- Creating, listing, retrieving, updating, and deleting products
- Creating, listing, retrieving, updating, and deleting orders
- Searching restaurants and products
- Invalid input tests, including invalid phone number and invalid product price
- Missing item tests, including missing user, restaurant, product, and order cases

The screenshots are saved in the project documentation file:

WOLT/docs/screenshots-for-README

---


## Notes and Limitations

* EX3 uses in-memory storage only. All EX3 data is lost when the server restarts.
* Passwords are stored in plain text for this exercise and are never returned in API responses.
* Authentication is simplified to passing `user-id` as a header.
* Full session/token authentication is planned for the next exercise.
* `node_modules` is excluded from Git. Run `npm install` after cloning.
* Runtime dependency: `express`.
* Development and testing dependencies: `jest` and `supertest`.
* EX2 connection is best-effort. If EX2 is offline, EX3 product view requests still succeed and a warning is logged.
* No real private, sensitive, or production credentials are included anywhere in the project.
* The EX3 branch contains a Docker-compatible version of the EX2 recommendation server only so EX3 can integrate with it during this exercise.

---

## Exercise 4 UI Screenshots

This section documents the main UI flows implemented in the React Wolt-like application.

The screenshots show that the application supports user authentication, registration validation, profile image preview, restaurant browsing, search, menu viewing, product selection, cart management, order placement, order history, light/dark theme switching, and Docker Compose execution.

The screenshots were taken after running the project locally and through Docker Compose. They demonstrate the main required user flows: logging in, registering a user, validating forms, previewing a selected profile image, browsing restaurants from the backend, searching restaurants, viewing menus, adding products to the cart, placing an order, viewing previous orders, and switching between light and dark mode.

### Login Page

![Login Page](docs/screenshots-EX-4/login-page.png)

### Invalid Login Validation

![Invalid Login Validation](docs/screenshots-EX-4/register-validation.png)

### Register Page

![Register Page](docs/screenshots-EX-4/register-page.png)

### Register Image Preview

![Register Image Preview](docs/screenshots-EX-4/register-image-preview.png)

### Home Page with Restaurants

![Home Page with Restaurants](docs/screenshots-EX-4/home-page-with-restaurants.png)

### Search Results

![Search Results](docs/screenshots-EX-4/search-result.png)

### Restaurant Menu

![Restaurant Menu](docs/screenshots-EX-4/restaurant-menu.png)

### Product Modal and Add to Order

![Product Modal and Add to Order](docs/screenshots-EX-4/product-modal-add-to-order.png)

### Cart and Order Summary

![Cart and Order Summary](docs/screenshots-EX-4/cart-order.png)

### Successful Order Placement

![Successful Order Placement](docs/screenshots-EX-4/successful-order-placed.png)

### Previous Orders

![Previous Orders](docs/screenshots-EX-4/previous-orders.png)

### Light Mode

![Light Mode](docs/screenshots-EX-4/light-mode.png)

### Dark Mode

![Dark Mode](docs/screenshots-EX-4/dark-mode.png)

### Docker Compose Running

![Docker Compose Running](docs/screenshots-EX-4/docker-compose-running.png)


## Branch Structure

| Branch | Contents                                                              |
| ------ | --------------------------------------------------------------------- |
| `EX-3` | Exercise 3 — this project and the Docker-compatible integration setup |
| `EX-2` | Exercise 2 — preserved branch for the previous submission             |

The locked Exercise 2 branch is preserved for checking the previous submission. The EX3 branch contains the current Exercise 3 implementation and the Docker setup needed to run EX2 and EX3 separately.

# WOLT - Wolt App : EX-4

## Project Overview

This project is a Wolt-like full-stack application built for Exercise 4.  
The application includes authentication, restaurant browsing, menu display, cart/order flow, theme support, and documentation of the development workflow.

The React frontend connects to the Exercise 3 backend and allows users to interact with dynamic data through the application UI.

## Technologies Used

### Frontend
- React
- JavaScript
- HTML
- CSS
- React Router
- useState
- useRef
- localStorage for temporary client session storage

### Backend
- Node.js
- Express
- REST API from Exercise 3
- In-memory storage for users, restaurants, products, and orders
- JWT-based authentication for protected actions

### Previous Exercise Integration
- C++ recommendation server from Exercise 2
- TCP communication between the backend and recommendation server

### Development Tools
- Git
- GitHub
- Pull Requests
- Jira
- Docker
- Docker Compose

## Team Roles

- Scrum Master / documentation / final validation: Pillar Ghandour
- Testing: Lotem Skaletzky
- Main Developer: Amit Rothchild

## Team Definition of Done

A task is considered Done only when:

1. The implementation or documentation is completed.
2. The Jira issue has progress comments.
3. If code was changed, a feature branch was created.
4. The branch name includes the Jira issue key.
5. If code was changed, a Pull Request was opened.
6. The issue was moved to Review Code after the PR was opened.
7. The PR was reviewed by the other team members.
8. Review comments were fixed.
9. The PR was merged into main.
10. The feature was tested locally.
11. Any bugs found were opened in Jira.
12. The Jira issue was moved to Done only after testing and review.

## Git and Jira Workflow

All coding work is done on feature branches.

Branch naming convention:
- feature/WOLT-ISSUE-ID-short-description

Example:
- feature/WOLT-240-protected-routes
- feature/WOLT-377-restaurant-menu-flow

Each branch name includes the Jira issue key.
Each Pull Request is linked in the matching Jira issue.
Issues are moved to Review Code only after a Pull Request is opened.
Issues are moved to Done only after the Pull Request is approved, merged, and tested.

## Running the Backend Locally

From the root project folder:
npm install
npm start

The backend server runs on:
- http://localhost:3000

Useful backend endpoints:
- POST /api/users
- POST /api/tokens
- GET /api/restaurants
- GET /api/restaurants/:id
- GET /api/restaurants/:id/products
- POST /api/orders
- GET /api/orders
- GET /api/search/:query

To run backend tests:
npm test

Expected result:
All backend tests should pass.

## Running the Frontend Locally

From the project root, enter the frontend folder:

cd frontend
npm install
npm run dev

The React app runs through Vite 
Open the URL printed in the terminal, usually:
- http://localhost:5173

The frontend sends API requests to the backend under:
- /api

Before testing the frontend, make sure the backend is already running on:
- http://localhost:3000

To build the frontend:
- npm run build

To preview the production build:
- npm run preview 

## Security and Sensitive Data

The repository should not include passwords, private keys, tokens, `.env` files, or other sensitive information.

The `node_modules` folder should not be committed.

## Protected Routes and Logout

The application protects authenticated pages using a `ProtectedRoute` component.

The `/home` page is only accessible after login.  
If a user tries to access `/home` without being logged in, the app redirects the user to the login page.

After a successful login, the app stores the user session data in local storage:

- `user-token`
- `user-id`
- `user-info`

The navbar displays the logged-in user's name or username when user information is available.

When the user clicks the logout button:

1. The JWT/user token is removed from local storage.
2. The saved user ID is removed.
3. The saved user information is removed.
4. The user is redirected back to the login page.
5. Protected pages cannot be accessed again until the user logs in.

## Restaurant and Menu Management Flow

The React frontend connects to the Exercise 3 backend for restaurant and menu data.  
Restaurant and menu information is loaded dynamically from backend API requests and is not hard-coded in the React UI.

### Backend-supported restaurant actions

| Action | Endpoint | Supported by backend |
|---|---|---|
| List restaurants | GET /api/restaurants | Yes |
| Create restaurant | POST /api/restaurants | Yes |
| View restaurant details | GET /api/restaurants/:id | Yes |
| Update restaurant | PATCH /api/restaurants/:id | Yes |
| Delete restaurant | DELETE /api/restaurants/:id | Yes |

### Backend-supported menu/product actions

| Action | Endpoint | Supported by backend |
|---|---|---|
| List menu items for a restaurant | GET /api/restaurants/:id/products | Yes |
| Create menu item | POST /api/restaurants/:id/products | Yes |
| View one menu item | GET /api/restaurants/:id/products/:pId | Yes |
| Update menu item | PATCH /api/restaurants/:id/products/:pId | Yes |
| Delete menu item | DELETE /api/restaurants/:id/products/:pId | Yes |

### Verified React UI flow

The following flow was verified using real backend data:

1. A test restaurant was created through `POST /api/restaurants`.
2. The created restaurant appeared on the React home page through `GET /api/restaurants`.
3. Clicking the restaurant opened the restaurant details page.
4. A test menu item was created through `POST /api/restaurants/:id/products`.
5. The menu item appeared on the restaurant page through `GET /api/restaurants/:id/products`.
6. Clicking the menu item opened a product details modal.
7. The product view was recorded in the C++ recommendation server.
8. Category filtering was tested and works according to the available restaurant data.

### Current limitations

The backend supports create, update, and delete actions for restaurants and menu items.  
The current React UI mainly exposes the customer-facing flow for viewing restaurants, viewing menus, and opening product details.

If management screens are not implemented in the React UI, the following actions remain backend-supported but not fully available through the frontend interface:

- Create restaurant
- Update restaurant
- Delete restaurant
- Create menu item
- Update menu item
- Delete menu item

The frontend does not fake unsupported management actions. Actions are documented according to the real backend/frontend support.

The Add to Order button is visible in the product modal, but the current UI message says that cart functionality is handled in the next story. Therefore, the full cart/order flow should be verified separately.

## Final Submission Checklist

Before submission, verify that:

- README exists.
- details.txt exists and is written in English only.
- details.txt includes submitters' names, IDs, and GitHub link in the required format.
- GitHub repository link is correct.
- GitHub repository is private.
- Checker email has access to GitHub and Jira.
- node_modules is not committed.
- No passwords, tokens, keys, or private data are committed.
- Frontend and backend run correctly.
- Login/register flow works.
- Home page loads restaurants.
- Restaurant page and menu work.
- Cart/order flow works.
- Theme toggle works.
- Screenshots are added to README.
# WOLT - Wolt App : EX-4
 
A full-stack Wolt-inspired food delivery web application built with **React + Vite** (frontend) and **Node.js + Express** (backend, Exercise 3 server). The C++ recommendation engine from Exercise 2 is integrated as well. Also build with REST API architecture, Docker support, automated testing, Jira workflow, and GitHub Pull Request documentation.

---

## Project Overview

This project is a Wolt-like full-stack food delivery application built for Exercise 4.

The application includes:

- User registration
- User login
- Protected pages after login
- Restaurant browsing
- Restaurant details page
- Menu/product display
- Product modal
- Add-to-order/cart flow
- Order placement
- Previous orders page
- Search functionality
- Light/dark theme support
- React frontend connected to the Exercise 3 backend
- Backend validation and automated tests
- Docker Compose support
- GitHub Pull Request workflow
- Jira issue tracking and task documentation

The React frontend connects to the Exercise 3 REST API backend and loads restaurant, product, and order data dynamically from the backend.

The backend uses in-memory storage, so data is reset when the server restarts.

---

## Team Members

See `details.txt` for names and IDs.

---

## Architecture Overview

```
┌─────────────────────────────────────────┐
│  Browser (React SPA)                    │
│  • Login / Register                     │
│  • Home (restaurants, search, filters)  │
│  • Restaurant page + Cart               │
│  • Order history                        │
│  • Admin panel (restaurant/menu CRUD)   │
└────────────────┬────────────────────────┘
                 │ HTTP /api/*  (JWT)
┌────────────────▼────────────────────────┐
│  EX3  Node.js / Express  (port 3000)   │
│  • Serves React build at /             │
│  • REST API: users, tokens, restaurants│
│    products, orders, search            │
│  • JWT authentication (custom HS256)   │
└────────────────┬────────────────────────┘
                 │ TCP (port 5555)
┌────────────────▼────────────────────────┐
│  EX2  C++ Recommendation Server        │
│  • Records product views per user      │
│  • Returns personalised recommendations│
└─────────────────────────────────────────┘
```

---

## Prerequisites

| Tool | Version |
|------|---------|
| Docker | 20+ |
| Docker Compose | v2 |

No local Node.js or C++ toolchain is needed — everything runs inside Docker.

---

## Quick Start (Docker Compose)

```bash
# 1. Clone the repository
git clone <YOUR_GITHUB_LINK>
cd WOLT

# 2. Build and start all services
docker compose up --build

# 3. Open the app
# → http://localhost:3000
```

The first build takes ~2–3 minutes (downloads base images, installs npm packages, builds React).

---

## Service Details

| Service | Port | Description |
|---------|------|-------------|
| `ex2`   | 5555 | C++ recommendation engine |
| `ex3`   | 3000 | Express API + serves React SPA |

The React app is served directly by the Express server at `http://localhost:3000`.
All API calls go to `/api/*` on the same origin (no CORS issues).

---

## Development (without Docker)

### Backend (EX3)

```bash
# Install dependencies
npm install

# Start server (port 3000)
npm start
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Dev server with hot-reload (port 5173)
npm run dev

# Production build
npm run build
```

> The Vite dev server proxies `/api` requests to `http://localhost:3000`
> (configured in `frontend/vite.config.js`).

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Express server port |
| `EX2_HOST` | `localhost` | C++ server hostname |
| `EX2_PORT` | `5555` | C++ server port |
| `JWT_SECRET` | *(dev default)* | JWT signing secret — **set a real value in production** |

---

## API Reference

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/users` | — | Register a new user |
| POST | `/api/tokens` | — | Login → returns JWT |
| GET | `/api/restaurants` | — | List all restaurants |
| POST | `/api/restaurants` | JWT | Create restaurant |
| GET | `/api/restaurants/:id` | — | Get one restaurant |
| PATCH | `/api/restaurants/:id` | JWT | Update restaurant |
| DELETE | `/api/restaurants/:id` | JWT | Delete restaurant |
| GET | `/api/restaurants/:id/products` | — | Get menu |
| POST | `/api/restaurants/:id/products` | JWT | Add menu item |
| PATCH | `/api/restaurants/:id/products/:pId` | JWT | Update menu item |
| DELETE | `/api/restaurants/:id/products/:pId` | JWT | Delete menu item |
| POST | `/api/orders` | JWT | Place order |
| GET | `/api/orders` | JWT | Get user's orders |
| GET | `/api/search/:query` | — | Search restaurants & products |

---

## Development Process

We worked in sprints managed in JIRA:

- **Sprint 1** — Project setup, routing, auth (login/register), JWT integration
- **Sprint 2** — Home page, restaurant page, search, cart
- **Sprint 3** — Orders, admin panel, dark mode, Docker integration, validation

All work was done via feature branches and pull requests. Every PR required review and approval from the other team member before merging to `main`.

---

## Running Tests

```bash
# Backend tests
npm test

# Frontend tests
cd frontend && npm test
```

---

## Main Features

### Frontend Features

- Login page
- Register page
- Required field validation
- Password validation
- Confirm password validation
- Profile image selection and preview
- Protected home page
- Logout flow
- Navbar with logged-in user information
- Restaurant list loaded from backend
- Restaurant cards with relevant information
- Restaurant details page
- Menu/product display
- Product details modal
- Add product to cart/order
- Cart and order summary
- Successful order placement
- Previous orders page
- Search restaurants/products
- Light mode and dark mode

### Backend Features

- RESTful JSON API
- MVC-style architecture
- User registration and login
- Restaurant CRUD operations
- Product/menu CRUD operations
- Order creation, update, listing, and deletion
- Search across restaurants and products
- Validation for users, restaurants, products, and orders
- Integration with the C++ recommendation server from Exercise 2
- Automated Jest + Supertest backend tests

---

## Features

### Authentication
- Registration with full validation (username ≥ 3 chars, password ≥ 8 chars with letters + digits, phone 10 digits, etc.)
- Profile image upload with drag-to-reposition
- JWT stored in localStorage; attached to every protected request
- Protected routes — unauthenticated users are redirected to login

### Home Page
- Restaurants grouped into **Promoted**, **Nearby**, and **All** sections
- Category chips (Pizza, Burgers, Salads, Desserts, Spicy)
- Real-time search via backend `/api/search/:query`
- Matching dishes shown inline with product cards

### Restaurant Page
- Full menu display
- Add to cart — cross-restaurant cart protection
- Product view recorded in C++ recommendation server
- Modal product detail view

### Cart & Orders
- Persistent cart (localStorage)
- Place order sends to backend
- Order history page with enriched restaurant/product names

### Admin Panel (`/admin`)
- Create, edit, delete restaurants
- Add, edit, delete menu items with category, description, price (agorot)
- Accessible from the navbar (✏️ icon)

### Theme
- Dark / Light mode toggle in navbar
- Theme resets to light on logout

---

## Technologies Used

### Frontend

- React
- JavaScript
- HTML
- CSS
- React Router
- Vite
- useState
- useRef
- localStorage

### Backend

- Node.js
- Express
- REST API
- MVC-style structure
- In-memory storage
- Jest
- Supertest

### Previous Exercise Integration

- C++ recommendation server from Exercise 2
- TCP communication between the backend and the recommendation server

### Development Tools

- Git
- GitHub
- Pull Requests
- Jira
- Docker
- Docker Compose
- Thunder Client

---

## Architecture

The project follows a layered MVC-style architecture.

```text
Frontend React App
        |
        v
Backend REST API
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

### Backend Layers

- **Routes** define the URL paths and connect requests to controllers.
- **Controllers** receive HTTP requests and send HTTP responses.
- **Services** contain business logic and validation rules.
- **Repositories** handle access to the in-memory data store.
- **Memory Store** stores users, restaurants, products, and orders.
- **Recommendation Client** connects the backend to the Exercise 2 C++ recommendation server.

### Design Principles

The project was designed with clean code principles:

- Separation of concerns
- Single responsibility per file/layer
- Clear API structure
- Reusable validation logic
- Testable backend services and routes
- Feature work separated by Git branches and Pull Requests

---

## Project Structure

```text
WOLT/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   ├── server.js
│   ├── app.js
│   │
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── tokenRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   └── searchRoutes.js
│   │
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── tokenController.js
│   │   ├── restaurantController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   └── searchController.js
│   │
│   ├── services/
│   │   ├── userService.js
│   │   ├── restaurantService.js
│   │   ├── productService.js
│   │   ├── orderService.js
│   │   └── searchService.js
│   │
│   ├── repositories/
│   │   ├── userRepository.js
│   │   ├── restaurantRepository.js
│   │   ├── productRepository.js
│   │   └── orderRepository.js
│   │
│   ├── models/
│   │   ├── userModel.js
│   │   ├── restaurantModel.js
│   │   ├── productModel.js
│   │   └── orderModel.js
│   │
│   ├── data/
│   │   └── memoryStore.js
│   │
│   ├── utils/
│   │   ├── validation.js
│   │   └── recommendationClient.js
│   │
│   ├── server.cpp
│   ├── main.cpp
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
├── docs/
│   └── screenshots-EX-4/
│
├── API_TEST_REPORT.md
├── THUNDER_CLIENT_MANUAL_GUIDE.md
├── EXERCISE_4_TEST_PLAN.md
├── CMakeLists.txt
├── Dockerfile
├── Dockerfile.ex3
├── docker-compose.yml
├── package.json
├── package-lock.json
├── details.txt
├── .gitignore
├── .dockerignore
└── README.md
```

---

## Team Roles

- **Pillar Ghandour** — Scrum Master, documentation, Jira management, final validation
- **Lotem Skaletzky** — Testing, validation, bug reports, QA checks
- **Amit Rothchild** — Main developer, backend/frontend implementation, code fixes

---

## Team Definition of Done

A task is considered Done only when:

1. The implementation or documentation is completed.
2. The Jira issue has progress comments.
3. If code was changed, a feature branch was created.
4. The branch name includes the Jira issue key.
5. If code was changed, a Pull Request was opened.
6. The issue was moved to Review Code after the Pull Request was opened.
7. The Pull Request was reviewed by the other team members.
8. Review comments were fixed.
9. The Pull Request was merged.
10. The feature was tested locally.
11. Any bugs found were opened in Jira.
12. The Jira issue was moved to Done only after testing and review.

---

## Git and Jira Workflow

All coding work is done on feature branches.

Branch naming convention:

```text
feature/WOLT-ISSUE-ID-short-description
```

Examples:

```text
feature/WOLT-240-protected-routes
feature/WOLT-377-restaurant-menu-flow
feature/WOLT-556-bug-order-validation-01
```

Workflow:

1. Create or select a Jira issue.
2. Create a branch with the Jira issue key.
3. Implement the feature or bug fix.
4. Commit the changes.
5. Push the branch to GitHub.
6. Open a Pull Request.
7. Link the Pull Request in the matching Jira issue.
8. Move the Jira issue to Review Code.
9. Review the Pull Request.
10. Fix review comments if needed.
11. Merge the Pull Request.
12. Test the feature.
13. Move the Jira issue to Done.

---

## Running the Project

The project can be run with Docker Compose or locally.

---

## Running with Docker Compose

### Prerequisites

- Docker installed
- Docker Compose installed

### Step 1 — Clone the Repository

```bash
git clone https://github.com/AmitRothschild1/WOLT.git
cd WOLT
git checkout EX-4
```

### Step 2 — Build and Start the Services

```bash
docker-compose up --build
```

This starts the project services, including:

- Exercise 2 C++ recommendation server
- Exercise 3/4 Node.js backend API
- Frontend support, depending on the Docker Compose configuration

### Step 3 — Verify the Backend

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

### Step 4 — Stop the Services

Press:

```text
CTRL + C
```

Then run:

```bash
docker-compose down
```

---

## Running Backend Locally

### Prerequisites

- Node.js v18 or higher
- npm

### Step 1 — Install Dependencies

From the project root:

```bash
npm install
```

### Step 2 — Start the Backend

```bash
npm start
```

The backend runs on:

```text
http://localhost:3000
```

### Useful Backend Endpoints

```text
POST   /api/users
POST   /api/tokens
GET    /api/restaurants
GET    /api/restaurants/:id
GET    /api/restaurants/:id/products
POST   /api/orders
GET    /api/orders
GET    /api/search/:query
```

### Run Backend Tests

```bash
npm test
```

Expected result:

```text
All backend tests should pass.
```

---

## Running Frontend Locally

### Step 1 — Enter the Frontend Folder

```bash
cd frontend
```

### Step 2 — Install Frontend Dependencies

```bash
npm install
```

### Step 3 — Start the React App

```bash
npm run dev
```

The React app runs through Vite.

Open the URL printed in the terminal, usually:

```text
http://localhost:5173
```

Before testing the frontend, make sure the backend is already running on:

```text
http://localhost:3000
```

### Build the Frontend

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

---

# Backend API Reference

All backend endpoints are under the `/api` prefix.

All requests and responses use JSON.

```text
Content-Type: application/json
```

Endpoints that require a logged-in user expect the following header:

```text
user-id: <userId>
```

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

| Status | Meaning |
|---|---|
| `201 Created` | User created successfully |
| `400 Bad Request` | Missing or invalid fields |
| `400 Bad Request` | Username already exists |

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

| Status | Meaning |
|---|---|
| `200 OK` | User found |
| `404 Not Found` | User does not exist |

---

## Tokens Login

### Login

```http
POST /api/tokens
```

Request body:

```json
{
  "username": "john",
  "password": "pass"
}
```

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Credentials are valid |
| `400 Bad Request` | Missing username or password |
| `401 Unauthorized` | Invalid credentials |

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

| Status | Meaning |
|---|---|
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

| Status | Meaning |
|---|---|
| `201 Created` | Restaurant created |
| `400 Bad Request` | Missing or invalid fields |

---

### Get Restaurant by ID

```http
GET /api/restaurants/:id
```

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Restaurant found |
| `404 Not Found` | Restaurant does not exist |

---

### Update a Restaurant

```http
PATCH /api/restaurants/:id
```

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

| Status | Meaning |
|---|---|
| `200 OK` | Restaurant updated |
| `400 Bad Request` | Invalid field value |
| `404 Not Found` | Restaurant does not exist |

---

### Delete a Restaurant

```http
DELETE /api/restaurants/:id
```

Responses:

| Status | Meaning |
|---|---|
| `204 No Content` | Restaurant deleted |
| `404 Not Found` | Restaurant does not exist |

---

## Products Menu

### Get All Products for a Restaurant

```http
GET /api/restaurants/:id/products
```

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Returns all products for the restaurant |
| `404 Not Found` | Restaurant does not exist |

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

Responses:

| Status | Meaning |
|---|---|
| `201 Created` | Product created |
| `400 Bad Request` | Missing or invalid fields |
| `404 Not Found` | Restaurant does not exist |

---

### Get Product by ID

```http
GET /api/restaurants/:id/products/:pId
```

When a `user-id` header is provided, this endpoint also records a product view in the Exercise 2 recommendation server.

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Product found |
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

| Status | Meaning |
|---|---|
| `200 OK` | Product updated |
| `400 Bad Request` | Invalid field value |
| `404 Not Found` | Restaurant or product does not exist |

---

### Delete a Product

```http
DELETE /api/restaurants/:id/products/:pId
```

Responses:

| Status | Meaning |
|---|---|
| `204 No Content` | Product deleted |
| `404 Not Found` | Restaurant or product does not exist |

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
  "products": [
    {
      "id": "1",
      "quantity": 2
    },
    {
      "id": "2",
      "quantity": 1
    }
  ]
}
```

Responses:

| Status | Meaning |
|---|---|
| `201 Created` | Order created |
| `400 Bad Request` | Missing user ID, restaurant ID, products, product ID, invalid quantity, missing product, or product from another restaurant |

Example:

```bash
curl -i -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "user-id: 1" \
  -d '{"restaurantId":"1","products":[{"id":"1","quantity":2}]}'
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

| Status | Meaning |
|---|---|
| `200 OK` | Returns the logged-in user's orders |
| `400 Bad Request` | Missing `user-id` header |

---

### Get Order by ID

```http
GET /api/orders/:id
```

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Order found |
| `404 Not Found` | Order does not exist |

---

### Update an Order

```http
PATCH /api/orders/:id
```

Request body example:

```json
{
  "products": [
    {
      "id": "1",
      "quantity": 1
    },
    {
      "id": "3",
      "quantity": 2
    }
  ]
}
```

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Order updated |
| `400 Bad Request` | Invalid order data |
| `404 Not Found` | Order does not exist |

---

### Delete an Order

```http
DELETE /api/orders/:id
```

Responses:

| Status | Meaning |
|---|---|
| `204 No Content` | Order deleted |
| `404 Not Found` | Order does not exist |

---

## Search

### Search Restaurants and Products

```http
GET /api/search/:query
```

Returns restaurants and products whose name or description contains the search query.

Search is case-insensitive.

Responses:

| Status | Meaning |
|---|---|
| `200 OK` | Returns matching restaurants and products |

Example:

```bash
curl -i http://localhost:3000/api/search/pizza
```

---

# Order Validation Rules

Order validation was improved in Exercise 4 as part of the order validation bug fix.

Orders are validated before they are created or updated.

A valid order must include:

- `restaurantId`
- `products`
- `products` must be a non-empty array
- Each product must include an `id`
- Each product must include a `quantity`
- `quantity` must be a positive integer
- The product ID must exist
- The product must belong to the selected restaurant
- The field must be called `id`, not `productId`

Valid order body example:

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "id": "product-1",
      "quantity": 2
    }
  ]
}
```

Invalid order examples:

### Empty products array

```json
{
  "restaurantId": "restaurant-1",
  "products": []
}
```

### Product uses `productId` instead of `id`

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "productId": "product-1",
      "quantity": 1
    }
  ]
}
```

### Quantity is zero

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "id": "product-1",
      "quantity": 0
    }
  ]
}
```

### Quantity is negative

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "id": "product-1",
      "quantity": -3
    }
  ]
}
```

### Quantity is decimal

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "id": "product-1",
      "quantity": 1.5
    }
  ]
}
```

### Quantity is text

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "id": "product-1",
      "quantity": "two"
    }
  ]
}
```

### Product does not exist

```json
{
  "restaurantId": "restaurant-1",
  "products": [
    {
      "id": "missing-product",
      "quantity": 1
    }
  ]
}
```

Invalid order requests return:

```json
{
  "error": "Invalid order data"
}
```

or:

```json
{
  "error": "restaurantId and products are required"
}
```

Expected status code:

```text
400 Bad Request
```

Invalid orders should not be saved in memory.

---

# Authentication and Protected Routes

The application uses a simplified authentication flow.

When a user logs in through:

```http
POST /api/tokens
```

the backend returns:

```json
{
  "userId": "1"
}
```

The frontend stores the logged-in user session in local storage:

```text
user-token
user-id
user-info
```

The application protects authenticated pages using a `ProtectedRoute` component.

The `/home` page is only accessible after login.

If a user tries to access `/home` without being logged in, the app redirects the user to the login page.

When the user clicks logout:

1. The saved user token is removed from local storage.
2. The saved user ID is removed.
3. The saved user information is removed.
4. The user is redirected back to the login page.
5. Protected pages cannot be accessed again until the user logs in again.

---

# Restaurant and Menu Flow

The React frontend connects to the backend for restaurant and menu data.

Restaurant and menu information is loaded dynamically from backend API requests and is not hard-coded in the React UI.

### Backend-supported restaurant actions

| Action | Endpoint | Supported by backend |
|---|---|---|
| List restaurants | `GET /api/restaurants` | Yes |
| Create restaurant | `POST /api/restaurants` | Yes |
| View restaurant details | `GET /api/restaurants/:id` | Yes |
| Update restaurant | `PATCH /api/restaurants/:id` | Yes |
| Delete restaurant | `DELETE /api/restaurants/:id` | Yes |

### Backend-supported menu/product actions

| Action | Endpoint | Supported by backend |
|---|---|---|
| List menu items for a restaurant | `GET /api/restaurants/:id/products` | Yes |
| Create menu item | `POST /api/restaurants/:id/products` | Yes |
| View one menu item | `GET /api/restaurants/:id/products/:pId` | Yes |
| Update menu item | `PATCH /api/restaurants/:id/products/:pId` | Yes |
| Delete menu item | `DELETE /api/restaurants/:id/products/:pId` | Yes |

### Verified React UI Flow

The following flow was verified:

1. User can log in.
2. User can access the protected home page.
3. Home page loads restaurants from the backend.
4. Restaurant cards are displayed.
5. User can search/filter restaurants where available.
6. Clicking a restaurant opens the restaurant details page.
7. Restaurant details are displayed.
8. Menu/products are displayed.
9. Product information appears correctly.
10. Clicking a product opens the product modal.
11. Product can be selected for the order flow.
12. The page remains functional after refresh/reload.

---

# Cart and Order Flow

The following order flow was verified:

1. User can add menu items to the cart/order.
2. Cart displays selected items correctly.
3. Quantity and total behavior were checked where supported.
4. User can submit/place an order.
5. Order request is sent through the backend.
6. Backend validates the order before saving it.
7. Invalid orders are rejected with `400 Bad Request`.
8. Valid orders are saved.
9. User receives a clear success message after placing an order.
10. User can view previous orders.

---

# Testing and Verification

The project uses Jest and Supertest for backend tests.

Run:

```bash
npm test
```

The backend tests cover:

- User registration and retrieval
- Login and token creation
- Restaurant CRUD operations
- Product CRUD operations
- Order creation and management
- Order validation
- Search functionality
- Main API route behavior

### Order Validation Tests

The automated test suite verifies that invalid orders are rejected.

The following invalid order cases are covered:

- Missing restaurant ID
- Missing products array
- Empty products array
- Product ID does not exist
- Product belongs to another restaurant
- Missing product ID
- Using `productId` instead of the required `id` field
- Missing quantity
- Quantity equal to zero
- Negative quantity
- Decimal quantity
- Non-numeric/text quantity

Expected result:

```text
Invalid order requests return 400 Bad Request.
Invalid orders are not saved in memory.
```

Current automatic API test result:

```text
8 test suites passed
110 tests passed
110 tests total
```

Additional verification files:

| File | Purpose |
|---|---|
| `API_TEST_REPORT.md` | Documents API testing and verification |
| `THUNDER_CLIENT_MANUAL_GUIDE.md` | Provides manual API testing steps using Thunder Client |
| `EXERCISE_4_TEST_PLAN.md` | Defines the complete Exercise 4 application test plan |

---

# Exercise 4 UI Screenshots

This section documents the main UI flows implemented in the React Wolt-like application.

The screenshots show that the application supports:

- User login
- User registration
- Form validation
- Profile image preview
- Restaurant browsing
- Search
- Restaurant menu viewing
- Product selection
- Cart/order management
- Order placement
- Previous orders
- Light/dark theme switching
- Docker Compose execution

### Login Page

![Login Page](docs/screenshots-EX-4/login-page.png)

### Invalid Login Validation

![Invalid Login Validation](docs/screenshots-EX-4/invalid-login-validation.png)

### Register Page

![Register Page](docs/screenshots-EX-4/register-page.png)

### Register Validation

![Register Validation](docs/screenshots-EX-4/register-validation.png)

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

---

# Security and Sensitive Data

The repository should not include:

- Passwords
- Private keys
- Real tokens
- `.env` files
- Private credentials
- Sensitive personal data
- `node_modules`

The `.gitignore` file should exclude unnecessary generated files and dependency folders.

Passwords are not returned in user API responses.

For this exercise, authentication is simplified and should not be considered production-level security.

---

# Notes and Limitations

- Backend data is stored in memory only.
- Data is cleared when the backend server restarts.
- Authentication is simplified for the exercise.
- The backend supports create, update, and delete actions for restaurants and menu items.
- The React UI mainly focuses on the customer-facing flow.
- Some admin/management actions may be backend-supported but not fully exposed in the frontend UI.
- The Exercise 2 recommendation server connection is best-effort.
- If the Exercise 2 server is offline, product view requests still succeed and a warning may be logged.
- No real payment system is implemented.
- No production database is used.
- No real private credentials are included.

---

# Branch Structure

| Branch | Contents |
|---|---|
| `EX-4` | Exercise 4 — React frontend, backend integration, UI flows, cart/order flow, testing, Jira/PR workflow, and validation fixes |
| `EX-3` | Exercise 3 — REST API backend and Docker-compatible Exercise 2 integration |
| `EX-2` | Exercise 2 — preserved branch for the previous recommendation server submission |

The Exercise 2 branch is preserved for checking the previous submission.

The Exercise 3 branch contains the REST API backend and Docker-compatible integration setup.

The Exercise 4 branch contains the current full-stack Wolt application and the latest validation/testing updates.

---

# Final Submission Checklist

Before submission, verify that:

- README exists.
- README is updated for Exercise 4.
- details.txt exists.
- details.txt is written in English only.
- details.txt includes submitters' names, IDs, and GitHub link in the required format.
- GitHub repository link is correct.
- GitHub repository is private.
- Checker email has access to GitHub and Jira.
- `node_modules` is not committed.
- No passwords, tokens, keys, `.env` files, or private data are committed.
- Backend runs correctly.
- Frontend runs correctly.
- Docker Compose runs correctly.
- Login works.
- Register page works.
- Required field validation works.
- Password validation works.
- Confirm password validation works.
- Image preview works.
- Protected routes work.
- Logout works.
- Home page loads restaurants from backend.
- Restaurant cards display expected information.
- Search/filter behavior works where available.
- Restaurant page opens correctly.
- Menu/products are displayed.
- Product modal works.
- Cart/order flow works.
- Order validation rejects invalid orders.
- Order placement works.
- Previous orders page works.
- Theme toggle works.
- Backend tests pass.
- API test report is updated.
- Thunder Client manual guide is updated.
- Screenshots are added to README.
- Jira issues include progress comments.
- Pull Requests were reviewed and merged.


## Notes

- No real sensitive data is stored in this repository.
- Passwords are stored as plain text (in-memory JSON store) — acceptable per course requirements.
- The app uses only permitted libraries: React, React Router, Vite, Express, Bootstrap-compatible CSS variables.

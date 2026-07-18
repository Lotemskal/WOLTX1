# Management and CRUD Operations

This page documents the supported Exercise 5 management operations for restaurants, products, and orders.

Restaurant and product management operations are restricted to authenticated administrator users. Normal users cannot enable Management Mode or access administrator controls.

Only safe demo data should be used when testing these operations.

## Management Mode

### Steps

1. Log in using an authorized administrator account.
2. Open the Profile screen.
3. Locate the **Management Mode (Admin)** switch.
4. Enable Management Mode.
5. Return to the Home screen.

### Expected Result

Management Mode becomes available only for an administrator account. Restaurant creation controls and restaurant edit/delete buttons become visible.

A normal user does not receive the Management Mode switch or administrator controls.

### Evidence

![Administrator Management Mode](images/admin-management-mode.png)

## Create a Restaurant

### Steps

1. Log in using an administrator account.
2. Enable Management Mode from the Profile screen.
3. Return to the restaurant Home screen.
4. Press the control for adding a new restaurant.
5. Enter a valid restaurant name, address, phone number, and optional description.
6. Submit the form.

### Expected Result

The application sends an authenticated request to:

```text
POST /api/restaurants
```

The backend creates the restaurant, the restaurant appears in the restaurant list, and the data persists in MongoDB.

Invalid or missing required data produces a validation error instead of creating an incomplete restaurant.

### Evidence

![Create restaurant](images/create-restaurant.png)

## Edit a Restaurant

### Steps

1. Remain in administrator Management Mode.
2. Locate an existing safe demo restaurant.
3. Press its edit control.
4. Change one or more supported fields.
5. Save the changes.

### Expected Result

The application sends an authenticated request to:

```text
PATCH /api/restaurants/:id
```

The updated restaurant information appears in the application and persists after refreshing or restarting the application.

### Evidence

![Edit restaurant](images/edit-restaurant.png)

## Delete a Restaurant

### Steps

1. Remain in administrator Management Mode.
2. Locate a safe demo restaurant created for testing.
3. Press its delete control.
4. Review the confirmation message.
5. Confirm the deletion.

### Expected Result

The application sends an authenticated request to:

```text
DELETE /api/restaurants/:id
```

The restaurant is removed from the restaurant list and from persistent storage.

Only safe temporary demo data should be deleted during testing.

### Evidence

![Delete restaurant confirmation](images/delete-restaurant.png)

## Create a Product

### Steps

1. Log in using an administrator account.
2. Enable Management Mode.
3. Open a restaurant.
4. Press the control for adding a product.
5. Enter a valid product name, description, price, and supported availability information.
6. Submit the form.

### Expected Result

The application sends an authenticated request to:

```text
POST /api/restaurants/:id/products
```

The new product appears in the selected restaurant's menu and persists in MongoDB.

Invalid product data is rejected with a validation error.

### Evidence

![Create product](images/create-product.png)

## Edit a Product

### Steps

1. Open a restaurant while administrator Management Mode is enabled.
2. Locate a safe demo product.
3. Press its edit control.
4. Change one or more supported fields.
5. Save the changes.

### Expected Result

The application sends an authenticated request to:

```text
PATCH /api/restaurants/:id/products/:productId
```

The updated product details appear in the restaurant menu and remain updated after the data is reloaded.

### Evidence

![Edit product](images/edit-product.png)

## Delete a Product

### Steps

1. Open a restaurant while administrator Management Mode is enabled.
2. Locate a temporary safe demo product.
3. Press its delete control.
4. Confirm the deletion.

### Expected Result

The application sends an authenticated request to:

```text
DELETE /api/restaurants/:id/products/:productId
```

The product is removed from the selected restaurant's menu and from persistent storage.

### Evidence

![Delete product confirmation](images/delete-product.png)

## Update an Order

The application supports updating an authenticated user's order where exposed by the order-management interface.

### Steps

1. Log in with a safe demo account.
2. Open the Previous Orders screen.
3. Open an order that supports editing.
4. Change a supported quantity or order item.
5. Save the changes.

### Expected Result

The application sends an authenticated request to:

```text
PATCH /api/orders/:id
```

The updated order is returned by the backend and displayed in Previous Orders.

An order must contain at least one item. To remove the entire order, the permanent-delete operation must be used.

### Evidence

![Update order](images/update-order.png)

## Delete an Order

### Steps

1. Open an order that the authenticated user is permitted to manage.
2. Press **Delete order permanently**.
3. Review the confirmation message.
4. Confirm the deletion.

### Expected Result

The application sends an authenticated request to:

```text
DELETE /api/orders/:id
```

The order is removed and no longer appears in the user's Previous Orders list.

### Evidence

![Delete order](images/delete-order.png)

## Administrator Authorization

Restaurant and product modification endpoints require:

1. A valid authentication token.
2. An authenticated user with `isAdmin: true`.

Protected restaurant endpoints:

```text
POST   /api/restaurants
PATCH  /api/restaurants/:id
DELETE /api/restaurants/:id
```

Protected product endpoints:

```text
POST   /api/restaurants/:id/products
PATCH  /api/restaurants/:id/products/:productId
DELETE /api/restaurants/:id/products/:productId
```

A non-administrator request to these endpoints is rejected with:

```text
403 Forbidden: Admin authorization required
```

## Normal-User Verification

### Steps

1. Log out of the administrator account.
2. Log in using a normal safe demo user.
3. Open the Profile screen.
4. Check for Management Mode.
5. Open the Home screen and a restaurant menu.
6. Check for restaurant and product management controls.

### Expected Result

A normal user cannot enable Management Mode and cannot see restaurant or product creation, editing, or deletion controls.

Even if a normal user manually attempts to call a protected management endpoint, the backend rejects the request with HTTP status `403`.

### Evidence

![Normal user without management controls](images/non-admin-view.png)

## Persistence Verification

After a successful create or update operation:

1. Refresh the application data.
2. Restart the mobile application if necessary.
3. Confirm that the change still appears.
4. Inspect MongoDB using MongoDB Compass if additional verification is required.

Local MongoDB connection:

```text
mongodb://localhost:27017/wolt
```

The verified MongoDB collections include:

- `restaurants`
- `products`
- `orders`
- `users`

## Automated CRUD Coverage

The backend automated suite covers:

- Restaurant creation, update, and deletion
- Product creation, update, and deletion
- Valid and invalid restaurant data
- Valid and invalid product data
- Missing restaurant and product responses
- Administrator authorization
- Non-administrator rejection
- Authenticated order operations

Run the backend tests from the repository root:

```bash
docker compose up -d db
npm ci
npm test
```

## Management Verification Checklist

- [ ] Administrator Management Mode is visible.
- [ ] Restaurant creation succeeds.
- [ ] Restaurant editing succeeds.
- [ ] Restaurant deletion succeeds.
- [ ] Product creation succeeds.
- [ ] Product editing succeeds.
- [ ] Product deletion succeeds.
- [ ] Supported order updating succeeds.
- [ ] Supported order deletion succeeds.
- [ ] Changes persist after reloading.
- [ ] A normal user cannot access administrator controls.
- [ ] A non-administrator API request receives HTTP `403`.

Mark each item with `[x]` only after manually verifying it.
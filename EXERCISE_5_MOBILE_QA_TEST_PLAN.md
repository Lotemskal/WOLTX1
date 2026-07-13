# Exercise 5 - Browser QA Test Plan

## 1. Purpose

This document defines the manual QA test plan for Exercise 5 before final
submission. It covers the React browser frontend, the Node/Express API, and
the MongoDB-backed data flow.

All test cases are currently in `Not Run` status. Update the Actual Result,
Status, tester name, date, and Jira bug link after each execution.

## 2. Scope

The test plan covers:

- Browser registration and login.
- Client-side and backend validation errors.
- Profile image selection and preview.
- Home screen and restaurant list.
- Search and filtering.
- Restaurant details and menu items.
- Cart behavior and order submission.
- Previous orders.
- CRUD flows where the app or API supports them.
- Docker/system startup, including backend and MongoDB.
- Screenshots required for the README or project wiki.

## 3. Test Environment

- Project: WOLT
- Exercise: Exercise 5
- Client: React browser frontend
- Backend: Node.js + Express API
- Database: MongoDB
- Test location: Local computer browser
- Browser targets: Chrome and Edge at desktop and responsive viewport sizes
- Backend address: `http://localhost:3000`
- Database address: MongoDB connection configured by Exercise 5 environment
- Status: Test plan ready; tests not started

## 4. Test Data

Prepare these values before running the tests:

- Existing username: `existing_browser_user`
- New username: `ex5_browser_user`
- Correct password: `StrongPass123!`
- Wrong password: `WrongPass123!`
- Correct phone number: `0501234567`
- Invalid phone number: `123`
- Search with results: Name of an existing restaurant or menu item
- Search with no results: `no-such-browser-result-98765`
- Test restaurant: `QA Browser Restaurant`
- Test menu item: `QA Burger`

## 5. Result Status Rules

- `Pass`: Actual result matches expected result.
- `Fail`: Actual result does not match expected result.
- `Blocked`: Test cannot be completed because setup, build, data, or dependency is unavailable.
- `Not Run`: Test has not been executed yet.

## 6. Pre-Test Checklist

1. Pull the latest Exercise 5 branch.
2. Install frontend dependencies.
3. Install backend dependencies.
4. Start MongoDB locally or through Docker.
5. Start the backend API.
6. Start the React frontend in a browser.
7. Confirm the browser frontend points to the backend URL.
8. Seed or create restaurants and menu items required by the tests.
9. Clear app storage before logged-out tests.
10. Prepare a local test image for profile image upload/preview.

## 7. Authentication and Registration

### `WEB-AUTH-01` - Successful registration

**Steps:**
1. Open the web app in a browser.
2. Navigate to Register.
3. Enter unique valid user details.
4. Select a profile image if the field is available.
5. Submit the form.

- Expected Result: Account is created, the backend saves the user in MongoDB, and the app shows the next expected screen or success state.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-AUTH-02` - Duplicate registration

**Steps:**
1. Open Register.
2. Enter an already existing username or email.
3. Submit the form.

- Expected Result: Registration is rejected with a clear duplicate-account message. No duplicate user is saved.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-AUTH-03` - Successful login

**Steps:**
1. Open Login.
2. Enter valid credentials.
3. Submit.

- Expected Result: Login succeeds, the auth token/session is stored, and the app opens the authenticated home screen.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-AUTH-04` - Invalid login

**Steps:**
1. Open Login.
2. Enter an existing username with an incorrect password.
3. Submit.

- Expected Result: Login is rejected with a clear invalid-credentials message and the user remains logged out.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-AUTH-05` - Logout

**Steps:**
1. Log in successfully.
2. Use the app logout action.
3. Close and reopen the app.

- Expected Result: User is logged out, protected screens require authentication, and stored auth state is cleared.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

## 8. Validation and Image Selection

### `WEB-VAL-01` - Required registration fields

**Steps:**
1. Open Register.
2. Submit with empty required fields.

- Expected Result: Required-field errors appear near the relevant fields and no API request creates a user.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-VAL-02` - Password validation

**Steps:**
1. Open Register.
2. Enter a password that violates the rules.
3. Submit.

- Expected Result: Password validation error is shown and the invalid account is not created.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-VAL-03` - Confirm password mismatch

**Steps:**
1. Open Register.
2. Enter different password and confirm-password values.
3. Submit.

- Expected Result: Confirm-password mismatch is shown and registration is blocked.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-VAL-04` - Phone validation

**Steps:**
1. Open Register.
2. Enter an invalid phone number.
3. Submit.

- Expected Result: Phone validation error is shown and invalid data is not saved.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-IMG-01` - Select and preview profile image

**Steps:**
1. Open Register.
2. Tap the image picker control.
3. Select an image through the browser file picker.

- Expected Result: Selected image appears as a preview before submission and remains associated with the registration payload where supported.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-IMG-02` - Cancel image picker

**Steps:**
1. Open Register.
2. Open the image picker.
3. Cancel without selecting an image.

- Expected Result: App returns to the form without crashing and keeps the previous image state unchanged.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

## 9. Home, Restaurants, Search, and Menu

### `WEB-HOME-01` - Home screen loads after login

**Steps:**
1. Log in.
2. Wait for the home screen to load.

- Expected Result: Home screen opens, user context is visible where designed, and loading states finish correctly.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-REST-01` - Restaurant list loads

**Steps:**
1. Log in.
2. Open the home or restaurants screen.

- Expected Result: Restaurant list loads from the backend, cards show the expected names/details/images, and empty/error states are handled clearly.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SEARCH-01` - Search returns matching restaurants or menu items

**Steps:**
1. Open the restaurant list.
2. Enter a search term that should return results.

- Expected Result: Matching restaurants or menu items are displayed and unrelated results are filtered out.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SEARCH-02` - Search no-result state

**Steps:**
1. Open Search.
2. Enter `no-such-browser-result-98765`.

- Expected Result: App shows a clear no-results state without crashing or showing stale results.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-REST-02` - Restaurant details page

**Steps:**
1. Open a restaurant from the list.
2. Review the restaurant details screen.

- Expected Result: Restaurant details load correctly, including name, image/details where supported, and menu section.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-MENU-01` - Menu items display

**Steps:**
1. Open a restaurant with menu items.
2. Review the menu list.

- Expected Result: Menu items show name, price, description/image where supported, and add-to-cart controls.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-MENU-02` - Menu item details

**Steps:**
1. Tap a menu item.
2. Review the detail modal/screen.

- Expected Result: Item details open correctly and can be closed without losing the current restaurant context.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

## 10. Cart and Order Submission

### `WEB-CART-01` - Add item to cart

**Steps:**
1. Open a restaurant menu.
2. Add one item to the cart.
3. Open the cart.

- Expected Result: Cart contains the selected item, correct quantity, restaurant context, and calculated subtotal/total where supported.
- Actual Result: Cart shows the added item, name, price, subtotal, and restaurant context.
- Status: Pass
- Notes / Bug Link: Verified using automated tests in mobile/tests/cartAndOrder.test.cjs on 13 July 2026

### `WEB-CART-02` - Update quantity

**Steps:**
1. Add an item to the cart.
2. Increase and decrease quantity.

- Expected Result: Quantity changes correctly, totals update, and quantity cannot become invalid.
- Actual Result: Stepper increases/decreases quantity correctly, updating cart totals dynamically.
- Status: Pass
- Notes / Bug Link: Verified using automated tests in mobile/tests/cartAndOrder.test.cjs on 13 July 2026

### `WEB-CART-03` - Remove item and empty cart

**Steps:**
1. Add an item to the cart.
2. Remove the item.

- Expected Result: Item is removed, totals update, and an empty-cart state appears when no items remain.
- Actual Result: Item is removed from state, totals update, and empty state is rendered correctly.
- Status: Pass
- Notes / Bug Link: Verified using automated tests in mobile/tests/cartAndOrder.test.cjs on 13 July 2026

### `WEB-ORDER-01` - Submit valid order

**Steps:**
1. Add valid menu items to the cart.
2. Submit/place the order.

- Expected Result: Order is accepted by the backend, saved in MongoDB, cart clears where designed, and the app shows a success confirmation.
- Actual Result: Order is saved in MongoDB (201 response), cart clears on modal close, and success modal displays.
- Status: Pass
- Notes / Bug Link: Verified using automated tests in mobile/tests/cartAndOrder.test.cjs and backend integration tests on 13 July 2026

### `WEB-ORDER-02` - Submit empty cart

**Steps:**
1. Open the cart with no items.
2. Try to place an order.

- Expected Result: App blocks order submission and shows a clear empty-cart message.
- Actual Result: App renders the empty state screen and blocks any checkout actions.
- Status: Pass
- Notes / Bug Link: Verified using automated tests in mobile/tests/cartAndOrder.test.cjs on 13 July 2026

### `WEB-ORDER-03` - Backend rejects invalid order

**Steps:**
1. Trigger or simulate an invalid order payload.
2. Submit the order.

- Expected Result: Backend returns a validation error, invalid order is not saved, and the web app shows a clear failure message.
- Actual Result: API returns 400 Bad Request error which is handled and shown clearly in the UI.
- Status: Pass
- Notes / Bug Link: Verified using automated tests in mobile/tests/cartAndOrder.test.cjs on 13 July 2026

## 11. Previous Orders

### `WEB-ORDERS-01` - Previous orders list

**Steps:**
1. Log in with a user that has submitted orders.
2. Open Previous Orders.

- Expected Result: Previous orders load from the backend and show the expected restaurant, items, quantities, prices, and date/status where supported.
- Actual Result: Previous orders are displayed in OrdersScreen with correct item quantities, restaurant name, and totals.
- Status: Pass
- Notes / Bug Link: Verified on 13 July 2026

### `WEB-ORDERS-02` - Empty previous orders state

**Steps:**
1. Log in with a new user that has no orders.
2. Open Previous Orders.

- Expected Result: App shows a clear empty-orders state without crashing.
- Actual Result: Renders empty screen cleanly.
- Status: Pass
- Notes / Bug Link: Verified on 13 July 2026

## 12. CRUD Flows Where Supported

Run these tests only for roles/screens/API endpoints that Exercise 5 supports.
Mark unsupported product behavior as `Blocked` or `Not Applicable` in Notes.

### `WEB-CRUD-01` - Create restaurant

**Steps:**
1. Use the supported admin/web/API flow to create a restaurant.
2. Refresh or reopen the restaurant list.

- Expected Result: New restaurant is saved in MongoDB and appears in the restaurant list.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-CRUD-02` - Update restaurant

**Steps:**
1. Edit an existing restaurant through the supported flow.
2. Reopen the restaurant details/list.

- Expected Result: Updated restaurant data is saved and displayed consistently in list and detail views.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-CRUD-03` - Delete restaurant

**Steps:**
1. Delete a test restaurant through the supported flow.
2. Refresh the restaurant list and search results.

- Expected Result: Deleted restaurant no longer appears and dependent menu/order behavior is handled according to product requirements.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-CRUD-04` - Create menu item

**Steps:**
1. Add a menu item to a test restaurant through the supported flow.
2. Open that restaurant menu.

- Expected Result: New menu item is saved and appears under the correct restaurant.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-CRUD-05` - Update menu item

**Steps:**
1. Edit a menu item through the supported flow.
2. Reopen the menu and cart if the item was already added.

- Expected Result: Updated menu item data is displayed consistently and cart behavior remains valid.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-CRUD-06` - Delete menu item

**Steps:**
1. Delete a test menu item through the supported flow.
2. Search for it and open the restaurant menu.

- Expected Result: Deleted item no longer appears in search or menu results and cannot be ordered.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

## 13. Docker and System Startup

### `WEB-SYS-01` - Docker startup

**Steps:**
1. Run the documented Docker startup command.
2. Wait for backend and MongoDB services to become healthy.
3. Check backend health/API availability.

- Expected Result: Docker starts all required services, backend connects to MongoDB, and API endpoints are reachable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SYS-02` - Browser app connects to backend

**Steps:**
1. Start the browser frontend.
2. Log in or load the restaurant list.

- Expected Result: Browser app reaches the backend URL and data loads without network configuration errors.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SYS-03` - Database persistence across backend restart

**Steps:**
1. Create a user, restaurant, or order.
2. Restart only the backend service.
3. Load the same data again.

- Expected Result: Data remains available from MongoDB after backend restart.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SYS-04` - User persistence across backend restart

**Steps:**
1. Register a new browser test user.
2. Confirm the user can log in.
3. Restart only the backend service.
4. Log in again with the same credentials.

- Expected Result: The user remains available in MongoDB and can log in after backend restart.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SYS-05` - Restaurant and product persistence across backend restart

**Steps:**
1. Create a test restaurant and at least one menu item through the supported API/UI flow.
2. Restart only the backend service.
3. Reload the restaurant list and open the restaurant details page.

- Expected Result: The restaurant and menu item remain available from MongoDB after backend restart.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### `WEB-SYS-06` - Order persistence across Docker container restart

**Steps:**
1. Place an order with a browser test user.
2. Restart the backend container without deleting the MongoDB volume/container.
3. Log in again and open Previous Orders.

- Expected Result: The order remains available from MongoDB after container restart and appears in Previous Orders.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

## 14. Critical Edge Case Tests

These tests should be executed in addition to the main flow tests. They focus
on browser-specific failures, data boundaries, network instability, duplicate
actions, and backend consistency.

### Registration Edge Cases

#### `WEB-EDGE-01` - Username with leading/trailing spaces

- Steps: Register with `  ex5_browser_user  `.
- Expected Result: Spaces are trimmed or rejected consistently; no duplicate or dirty username is saved.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-02` - Username with special characters

- Steps: Register with symbols such as `qa_user!@#`.
- Expected Result: App accepts only allowed characters or shows a clear validation error.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-03` - Very long username

- Steps: Register with a username longer than the backend limit.
- Expected Result: App/backend reject the value without layout break or server crash.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-04` - Very long full name

- Steps: Enter a very long name in the profile/name field.
- Expected Result: Text remains readable, validation works, and UI does not overflow.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-05` - Hebrew/Unicode name

- Steps: Register with Hebrew or mixed-language display name.
- Expected Result: App saves/displays the text correctly or documents unsupported characters clearly.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-06` - Email case sensitivity

- Steps: Register/login using different email casing where email is supported.
- Expected Result: Account matching is consistent and does not create accidental duplicates.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-07` - Double tap submit

- Steps: Tap Register twice quickly.
- Expected Result: Only one account is created and the button/loading state prevents duplicate requests.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-08` - Navigate away during submit

- Steps: Submit Register, then immediately go back/close screen.
- Expected Result: App does not crash and backend result is handled safely.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Login and Session Edge Cases

#### `WEB-EDGE-09` - Empty username with password filled

- Steps: Submit Login with only password.
- Expected Result: Username required error appears and no login request succeeds.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-10` - Password with leading/trailing spaces

- Steps: Try login with accidental spaces around password.
- Expected Result: Behavior is consistent with requirements and error message is clear.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-11` - Repeated failed login attempts

- Steps: Enter wrong password several times.
- Expected Result: App remains stable, errors remain clear, and no protected data is shown.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-12` - Token expired while app is open

- Steps: Use app after token/session expiration.
- Expected Result: App redirects to login or refreshes auth according to design; no protected request silently succeeds.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-13` - Token removed from storage

- Steps: Delete/clear stored token and reopen app.
- Expected Result: App starts logged out and protected screens are blocked.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-14` - Back button after logout

- Steps: Log out, then use Android back/navigation history.
- Expected Result: User cannot return to protected screens.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Image Edge Cases

#### `WEB-EDGE-15` - Browser image upload canceled or blocked

- Steps: Open the profile image file picker, then cancel selection or try a browser/profile setting that blocks file access where available.
- Expected Result: App stays on the form, keeps existing image state unchanged, and does not crash.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-16` - Upload very large image

- Steps: Select a large local image through the browser file picker.
- Expected Result: Preview loads or compression/error handling works without freezing the app.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-17` - Unsupported image type

- Steps: Try selecting an unsupported file type where possible.
- Expected Result: Unsupported file is rejected with clear feedback.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-18` - Replace selected image

- Steps: Select image A, then select image B.
- Expected Result: Preview updates to image B and stale image A is not submitted.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-19` - Slow image picker return

- Steps: Open the file picker, wait before selecting a file, then return to the browser and choose an image.
- Expected Result: The browser form remains stable and image state is handled safely.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Network Edge Cases

#### `WEB-EDGE-20` - App starts offline

- Steps: Disable network, then open the app.
- Expected Result: App shows a clear offline/loading error state and does not show misleading stale data.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-21` - Network drops during login

- Steps: Start login request, then disable network.
- Expected Result: App shows request failure and remains logged out.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-22` - Network drops during order submit

- Steps: Submit order, then disconnect network.
- Expected Result: App prevents duplicate uncertainty where possible and shows whether order status is unknown/failed.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-23` - Backend timeout

- Steps: Simulate slow backend response.
- Expected Result: Loading state appears, timeout is handled, and user can retry.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-24` - Backend returns 500

- Steps: Force or simulate server error for a request.
- Expected Result: App shows generic error, does not expose stack traces, and remains usable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-25` - Backend URL unreachable on browser client

- Steps: Run app on phone with `localhost` misconfiguration.
- Expected Result: Connection failure is visible and documented; app does not crash.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Home and Restaurant List Edge Cases

#### `WEB-EDGE-26` - Pull-to-refresh where supported

- Steps: Refresh restaurant list manually.
- Expected Result: List reloads without duplicating restaurants or losing auth state.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-27` - Empty restaurant collection

- Steps: Start with no restaurants in MongoDB.
- Expected Result: Empty state appears and no blank/broken list is shown.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-28` - Many restaurants

- Steps: Load many restaurant records.
- Expected Result: Scrolling remains smooth and list items do not overlap.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-29` - Restaurant with missing image

- Steps: Load restaurant with no image URL.
- Expected Result: Placeholder/fallback appears and layout remains stable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-30` - Restaurant with very long name

- Steps: Load a restaurant with a long name.
- Expected Result: Text wraps/truncates cleanly and cards stay usable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Search Edge Cases

#### `WEB-EDGE-31` - Search with spaces only

- Steps: Enter only spaces in search.
- Expected Result: App treats it as empty search or shows validation; no useless backend request loop.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-32` - Search case-insensitive

- Steps: Search with different casing.
- Expected Result: Results match expected case-insensitive behavior.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-33` - Search with Hebrew/Unicode

- Steps: Search using Hebrew or Unicode text.
- Expected Result: Search handles characters correctly or shows no-results state safely.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-34` - Search with special characters

- Steps: Search for `%`, `'`, `"`, `;`, or similar input.
- Expected Result: App/backend handle input safely without crash or injection-like behavior.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-35` - Rapid typing

- Steps: Type quickly in the search box.
- Expected Result: Results update correctly and stale responses do not override newer results.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-36` - Clear search

- Steps: Search, then clear the input.
- Expected Result: Full restaurant list or default state returns correctly.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Menu Edge Cases

#### `WEB-EDGE-37` - Restaurant with empty menu

- Steps: Open restaurant with no menu items.
- Expected Result: Empty menu state appears and cart actions are unavailable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-38` - Menu item with price 0

- Steps: Load or create item with zero price where supported.
- Expected Result: Item is rejected by validation or displayed/ordered according to requirements.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-39` - Menu item with negative price

- Steps: Try to create/load item with negative price.
- Expected Result: Backend rejects invalid price and app handles error.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-40` - Menu item with decimal price

- Steps: Load item with decimal price.
- Expected Result: Price formatting is correct and totals calculate accurately.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Cart Edge Cases

#### `WEB-EDGE-41` - Add same item many times

- Steps: Add the same item repeatedly.
- Expected Result: Quantity increments correctly, totals remain accurate, and UI stays responsive.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-42` - Add items from different restaurants

- Steps: Add item from restaurant A, then from restaurant B.
- Expected Result: App blocks mixing restaurants or clearly resets/handles cart according to design.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-43` - Quantity upper limit

- Steps: Increase quantity to a very high number.
- Expected Result: App enforces a reasonable limit or backend rejects invalid quantity.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-44` - Cart persists after app restart

- Steps: Add item, close app, reopen.
- Expected Result: Cart persistence behavior matches requirements and is not corrupted.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-45` - Cart clears after logout

- Steps: Add item, log out, then log in as another user.
- Expected Result: Previous user's cart is cleared or isolated from the new user.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Order Edge Cases

#### `WEB-EDGE-46` - Double tap place order

- Steps: Tap Place Order twice quickly.
- Expected Result: Only one order is created in MongoDB.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-47` - Order item deleted before submit

- Steps: Add item to cart, delete item from backend, then submit.
- Expected Result: Backend rejects order and app shows clear unavailable-item message.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-48` - Restaurant deleted before submit

- Steps: Add item to cart, delete restaurant from backend, then submit.
- Expected Result: Backend rejects order and app handles the deleted restaurant safely.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-49` - Price changes before submit

- Steps: Add item, change price in backend, then submit.
- Expected Result: Order uses the required source of truth and total displayed to user is handled consistently.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-50` - Previous orders after new order

- Steps: Submit order, then immediately open Previous Orders.
- Expected Result: New order appears once with correct data.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Previous Orders Edge Cases

#### `WEB-EDGE-51` - Many previous orders

- Steps: Load a user with many previous orders.
- Expected Result: List scrolls/paginates correctly and remains readable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-52` - Order details for deleted item

- Steps: View previous order after item/restaurant was deleted.
- Expected Result: Historical order remains readable and does not crash.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### CRUD Edge Cases

#### `WEB-EDGE-53` - Create with missing required fields

- Steps: Try creating restaurant/menu item with missing fields.
- Expected Result: Client/backend validation blocks invalid create.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-54` - Duplicate restaurant/menu item name

- Steps: Create duplicate data where uniqueness is expected.
- Expected Result: Duplicate is rejected or allowed consistently with requirements.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-55` - Delete item used by existing order

- Steps: Delete menu item that appears in previous orders.
- Expected Result: Existing order history remains stable and delete behavior is documented.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-56` - Unauthorized CRUD access

- Steps: Attempt admin CRUD as normal/logged-out user.
- Expected Result: Request is rejected and web UI hides or blocks unauthorized actions.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### MongoDB and Docker Edge Cases

#### `WEB-EDGE-57` - MongoDB unavailable on startup

- Steps: Start backend while MongoDB is down.
- Expected Result: Backend reports clear connection failure and app shows service unavailable.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-58` - MongoDB disconnect during request

- Steps: Stop MongoDB during create/order request.
- Expected Result: Backend returns controlled error and does not report success.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-59` - Rebuild from clean state

- Steps: Remove old containers/images if allowed, then rebuild and start.
- Expected Result: Services build/start from documented commands without hidden local dependencies.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-60` - Port already in use

- Steps: Start system when backend/MongoDB port is occupied.
- Expected Result: Startup fails clearly or documented alternate port configuration works.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Browser UI Edge Cases

#### `WEB-EDGE-61` - Small screen layout

- Steps: Run the app in a small responsive browser viewport such as 360x640.
- Expected Result: Text/buttons fit, no important controls are cut off, and scrolling works.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-62` - Large desktop layout

- Steps: Run the app in a wide desktop browser viewport such as 1440x900 or 1920x1080.
- Expected Result: Layout remains professional and does not stretch awkwardly.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-63` - Browser viewport orientation change

- Steps: Use browser responsive tools to switch between portrait-like and landscape-like viewport sizes on main screens.
- Expected Result: Screen remains usable, content reflows correctly, and state is not lost unexpectedly.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-64` - Form focus in short viewport

- Steps: Open login/register forms in a short viewport height, focus each field, and scroll through the form.
- Expected Result: Active field, validation messages, and submit button remain reachable without overlapping fixed UI.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-65` - Browser tab hide/show or refresh

- Steps: Switch away from the browser tab during cart/order/search, return to it, then refresh the page.
- Expected Result: App keeps valid client state where designed, refreshes safely, and reloads persisted data from MongoDB.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-66` - Accessibility labels

- Steps: Use screen reader/basic accessibility inspection where possible.
- Expected Result: Main buttons/inputs have meaningful accessible labels.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Security Edge Cases

#### `WEB-EDGE-67` - Protected API without token

- Steps: Call protected endpoint without auth token/header.
- Expected Result: Backend rejects the request.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-68` - Access another user's orders

- Steps: Try loading another user's orders by changing IDs/request data.
- Expected Result: Backend prevents unauthorized access.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

#### `WEB-EDGE-69` - Sensitive data in logs

- Steps: Perform login/order and inspect app/backend logs.
- Expected Result: Passwords/tokens are not printed in plain text.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

### Screenshot Evidence Edge Cases

#### `WEB-EDGE-70` - Evidence completeness

- Steps: Compare captured screenshots against required list.
- Expected Result: Every required flow has a clear screenshot and missing evidence is documented.
- Actual Result: Not executed
- Status: Not Run
- Notes / Bug Link:

## 15. Expected Screenshots for README or Wiki

Capture and add these screenshots to the README, wiki, or
`docs/screenshots-EX-5/` after the tests are run:

- `ex5-docker-running.png`: Docker services running, including backend and MongoDB.
- `ex5-browser-login.png`: Browser login screen.
- `ex5-browser-register.png`: Browser registration screen.
- `ex5-browser-register-validation.png`: Validation errors on registration.
- `ex5-browser-image-preview.png`: Selected profile image preview.
- `ex5-browser-home.png`: Authenticated home screen.
- `ex5-browser-restaurant-list.png`: Restaurant list loaded from backend.
- `ex5-browser-search-results.png`: Search/filter results.
- `ex5-browser-restaurant-details.png`: Restaurant details and menu.
- `ex5-browser-menu-item.png`: Menu item detail or add-to-cart state.
- `ex5-browser-cart.png`: Cart with selected items and totals.
- `ex5-browser-order-success.png`: Successful order confirmation.
- `ex5-browser-previous-orders.png`: Previous orders screen.
- `ex5-browser-crud-flow.png`: CRUD evidence where supported.
- `ex5-browser-edge-case-error.png`: Example important edge-case failure or validation handling.

## 16. Jira Bug Template

Use this template for failed tests:

```text
Summary: [EX5][TEST-ID] Short description

Environment:
- Branch/build:
- Browser / viewport:
- OS version:
- Backend URL:
- MongoDB/Docker setup:

Preconditions:

Steps to reproduce:
1.
2.
3.

Expected result:

Actual result:

Evidence:
- Screenshot/video/log:

Severity:
Priority:

Linked test:
```

After a fix is delivered, add:

```text
Retested on: YYYY-MM-DD
Build/commit:
Result: Pass / Fail
Notes:
```

## 17. Completion Criteria

Testing can start when:

- The Exercise 5 browser frontend can run in at least one supported browser.
- Backend API starts successfully.
- MongoDB is available and connected.
- Required seed/test data can be created.
- The browser frontend can reach the backend from the selected test browser.

Testing is complete when:

- Every test has an Actual Result and final Status.
- All acceptance-criteria flows have been executed.
- Required screenshots are attached to the README, wiki, or Jira evidence.
- Every failed test has a linked Jira bug.
- Critical and high-priority bugs are fixed or explicitly documented.
- Team review is complete.

## 18. Test Summary

Update this summary after execution.

- Total tests: 108
- Passed: 0
- Failed: 0
- Blocked: 0
- Not Run: 108
- Open linked bugs: 0

Current decision: **Not ready for final Done because the tests have not been
run and reviewed yet.**

## 19. Jira Workflow Notes

- Move the Jira issue to `Review Code` after the test plan is committed and a
  pull request is opened.
- Move the Jira issue to `Done` only after the team reviews and accepts the
  test plan.

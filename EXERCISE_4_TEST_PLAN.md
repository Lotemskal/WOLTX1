# Exercise 4 - Test Plan

## 1. Purpose

This document lists the tests that must be performed before submitting
Exercise 4.

The tests check:

- Registration and login.
- Form validation.
- Pages that require login.
- Restaurants and search.
- Cart and orders.
- Light and dark themes.
- Server errors.

The test cases have been written, but they have not been run yet. This is why
every test currently has the status `Not Run`.

## 2. Test Environment

| Item | Value |
| --- | --- |
| Project | WOLT |
| Exercise | Exercise 4 |
| Test location | Local computer |
| Frontend address | Add this address after the frontend is created |
| Backend address | `http://localhost:3000` |
| Test data | Accounts, restaurants, products, and orders created only for testing |
| Current state | Test plan ready; tests not started |

## 3. How to Read and Fill the Tables

Each test appears in its own section. You do not need to scroll sideways.

| Column | Meaning |
| --- | --- |
| Test ID | The name of the test, for example `AUTH-01`. |
| Test title | What is being tested. |
| Steps | What the tester needs to do. |
| Expected Result | What should happen when the application works correctly. |
| Actual Result | What really happened when the test was performed. |
| Status | `Pass`, `Fail`, `Blocked`, or `Not Run`. |
| Notes / Bug Link | Tester name, date, extra information, and a JIRA bug link when a test fails. |

Example:

| Test ID | Scenario | Steps | Expected Result | Actual Result | Status | Notes / Bug Link |
| --- | --- | --- | --- | --- | --- | --- |
| EXAMPLE-01 | Correct login | Enter a correct username and password, then press Login. | The home page opens. | The home page opened. | Pass | Tested by Lotem, 2026-06-21 |

## 4. JIRA Subtasks Covered

| JIRA issue | Required work | Where it appears | Plan status |
| --- | --- | --- | --- |
| WOLT-418 | Create test-plan tables | All test sections below | Complete |
| WOLT-419 | Add authentication tests | `AUTH-01` to `AUTH-09` | Complete |
| WOLT-420 | Add validation tests | `VAL-01` to `VAL-11` | Complete |
| WOLT-421 | Add protected-route tests | `ROUTE-01` to `ROUTE-06` | Complete |
| WOLT-422 | Add restaurant and search tests | `REST-01` to `REST-11` | Complete |
| WOLT-423 | Add cart and order tests | `CART-01` to `CART-08` and `ORDER-01` to `ORDER-07` | Complete |
| WOLT-424 | Add theme tests | `THEME-01` to `THEME-06` | Complete |
| WOLT-425 | Add Expected Result and Actual Result fields | Both fields appear in every test card | Complete |

`Complete` means that the required test cases were written. It does not mean
that the application passed those tests.

## 5. Before Starting the Tests

Prepare the application:

1. Start the frontend.
2. Start the backend.
3. Check that the frontend connects to the correct backend address.
4. Create at least one restaurant with at least one product.
5. Create one existing user for login tests.
6. Choose a different username for registration tests.
7. Clear browser storage before tests that require a logged-out user.

Suggested values:

| Purpose | Value |
| --- | --- |
| Existing username | `existing_user` |
| New username | `ex4_test_user` |
| Correct password | `StrongPass123!` |
| Wrong password | `WrongPass123!` |
| Correct phone number | `0501234567` |
| Incorrect phone number | `123` |
| Search that should find a result | Name of an existing restaurant or product |
| Search that should find nothing | `no-such-item-98765` |

## 6. What to Do After Each Test

1. Replace `Not executed` with what actually happened.
2. Change the status:
   - `Pass` if the actual result matches the expected result.
   - `Fail` if the actual result is different.
   - `Blocked` if the test could not be completed.
3. Add the tester's name and the date in Notes.
4. If the test failed, create a JIRA bug and add its link in Notes.
5. After the bug is fixed, run the test again and record the new result.

## 7. Authentication Tests

Each test is shown separately so it is easy to read and update.

### `AUTH-01` - Successful registration

**Steps:**
1. Open registration.
2. Enter valid unique details.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Account is created, a clear success indication is shown, and the user is redirected according to the application flow. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-02` - Duplicate username

**Steps:**
1. Open registration.
2. Enter an existing username and otherwise valid details.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Registration is rejected and a clear account-already-exists message is shown. No duplicate user is created. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-03` - Successful login

**Steps:**
1. Open login.
2. Enter valid credentials.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Login succeeds, authentication state is stored, and the user is redirected to the application home page. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-04` - Wrong password

**Steps:**
1. Open login.
2. Enter an existing username and wrong password.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Login is rejected and a clear invalid-credentials message is shown without revealing which credential was incorrect. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-05` - Unknown username

**Steps:**
1. Open login.
2. Enter an unknown username and any password.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Login is rejected with a clear invalid-credentials message. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-06` - Authentication survives refresh

**Steps:**
1. Log in successfully.
2. Refresh the page.

| Result field | Value |
| --- | --- |
| Expected Result | The user remains authenticated and can continue using protected pages. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-07` - Logout

**Steps:**
1. Log in.
2. Select Logout.

| Result field | Value |
| --- | --- |
| Expected Result | Authentication data is removed and the user is redirected to a public page or login page. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-08` - Logged-out state survives refresh

**Steps:**
1. Log out.
2. Refresh the page.

| Result field | Value |
| --- | --- |
| Expected Result | The user remains logged out and protected content is not displayed. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `AUTH-09` - Login server failure

**Steps:**
1. Stop or disconnect the backend.
2. Submit valid-looking login details.

| Result field | Value |
| --- | --- |
| Expected Result | The app remains stable, stops loading, and displays a clear temporary server/network error. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

## 8. Validation Tests

Each test is shown separately so it is easy to read and update.

### `VAL-01` - Empty registration form

**Steps:**
1. Open registration.
2. Leave all fields empty.
3. Attempt to submit.

| Result field | Value |
| --- | --- |
| Expected Result | Required-field messages are shown next to relevant fields and no request is accepted by the backend. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-02` - Weak password

**Steps:**
1. Enter otherwise valid registration data.
2. Enter a password that does not meet the defined policy.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Registration is blocked and the password requirements are clearly explained. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Confirm the final password policy before execution. |

### `VAL-03` - Password mismatch

**Steps:**
1. Enter a valid password.
2. Enter a different confirmation password.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Registration is blocked and a password-mismatch message is shown. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-04` - Invalid phone number

**Steps:**
1. Enter otherwise valid registration data.
2. Enter a phone number that is not exactly 10 digits.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | The phone field is marked invalid and the account is not created. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-05` - Whitespace-only required field

**Steps:**
1. Enter spaces in a required text field.
2. Complete other fields.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Whitespace-only input is treated as empty and a validation message is shown. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-06` - Empty login form

**Steps:**
1. Open login.
2. Leave all fields empty.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | Required-field feedback is shown and login is not attempted successfully. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-07` - Missing login password

**Steps:**
1. Enter a username.
2. Leave password empty.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | A required password message is shown and login is blocked. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-08` - Backend rejects bypassed invalid registration

**Steps:**
1. Send invalid registration data directly to the users API.
2. Inspect the response.

| Result field | Value |
| --- | --- |
| Expected Result | The backend returns an appropriate `400` response and does not create the user. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Verifies backend validation independently of the UI. |

### `VAL-09` - Backend rejects missing login data

**Steps:**
1. Send a login request missing username or password.
2. Inspect the response.

| Result field | Value |
| --- | --- |
| Expected Result | The backend returns `400` with a clear error response. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `VAL-10` - Registration image preview

**Steps:**
1. Select a supported image file.

| Result field | Value |
| --- | --- |
| Expected Result | A preview appears immediately and represents the selected file. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Execute only if registration includes an image field. |

### `VAL-11` - Invalid registration image

**Steps:**
1. Select an unsupported or oversized file.

| Result field | Value |
| --- | --- |
| Expected Result | The file is rejected with clear feedback and no broken preview is displayed. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Execute according to the final image requirements. |

## 9. Protected Route Tests

Each test is shown separately so it is easy to read and update.

### `ROUTE-01` - Logged-out user opens protected URL

**Steps:**
1. Clear authentication data.
2. Enter a protected URL directly.

| Result field | Value |
| --- | --- |
| Expected Result | The user is redirected to login and protected content is not briefly exposed. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ROUTE-02` - Logged-in user opens protected URL

**Steps:**
1. Log in.
2. Open a protected URL.

| Result field | Value |
| --- | --- |
| Expected Result | The page loads successfully with the authenticated user's permitted content. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ROUTE-03` - Return to intended page after login

**Steps:**
1. While logged out, request a protected URL.
2. Log in successfully.

| Result field | Value |
| --- | --- |
| Expected Result | The user is returned to the originally requested page, if this behavior is part of the design. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Confirm expected navigation with the team. |

### `ROUTE-04` - Protected API call without authentication

**Steps:**
1. Call a protected endpoint without the required authentication information.

| Result field | Value |
| --- | --- |
| Expected Result | The backend rejects the request with the defined unauthorized status and no protected data is returned. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ROUTE-05` - Protected API call with invalid authentication

**Steps:**
1. Call a protected endpoint with invalid or expired authentication data.

| Result field | Value |
| --- | --- |
| Expected Result | The backend rejects the request and the frontend returns the user to login or shows an appropriate session message. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ROUTE-06` - Browser Back after logout

**Steps:**
1. Log in and open a protected page.
2. Log out.
3. Press the browser Back button.

| Result field | Value |
| --- | --- |
| Expected Result | Protected data is not accessible; the user is redirected or shown the logged-out state. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

## 10. Restaurant and Search Tests

Each test is shown separately so it is easy to read and update.

### `REST-01` - Restaurant list loads from backend

**Steps:**
1. Open the restaurant page.

| Result field | Value |
| --- | --- |
| Expected Result | A loading state is shown while waiting, then backend restaurant data is displayed correctly. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-02` - Empty restaurant list

**Steps:**
1. Use a backend state with no restaurants.
2. Open the restaurant page.

| Result field | Value |
| --- | --- |
| Expected Result | A clear empty-state message is shown without errors or fake data. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-03` - Restaurant details

**Steps:**
1. Select a restaurant.

| Result field | Value |
| --- | --- |
| Expected Result | The correct restaurant details and products are loaded from the backend. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-04` - Missing restaurant

**Steps:**
1. Open a restaurant URL with a nonexistent ID.

| Result field | Value |
| --- | --- |
| Expected Result | A clear not-found state is shown and the app does not crash. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-05` - Search by restaurant name

**Steps:**
1. Enter part or all of a known restaurant name.
2. Run search.

| Result field | Value |
| --- | --- |
| Expected Result | Matching restaurant results are displayed. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-06` - Search by product name

**Steps:**
1. Enter part or all of a known product name.
2. Run search.

| Result field | Value |
| --- | --- |
| Expected Result | Matching product results are displayed with enough restaurant context to use the result. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-07` - Case-insensitive search

**Steps:**
1. Search for the same known value using different letter cases.

| Result field | Value |
| --- | --- |
| Expected Result | Equivalent matching results are returned for each case variation. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-08` - Search with no results

**Steps:**
1. Search for `no-such-item-98765`.

| Result field | Value |
| --- | --- |
| Expected Result | A clear no-results message is shown and no stale results remain. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-09` - Empty search input

**Steps:**
1. Clear the search field.
2. Attempt to search.

| Result field | Value |
| --- | --- |
| Expected Result | The app follows the defined behavior: shows all restaurants or asks for a search term, without sending an invalid request. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Confirm final UX decision. |

### `REST-10` - Restaurant API failure

**Steps:**
1. Make the backend unavailable.
2. Open the restaurant page.

| Result field | Value |
| --- | --- |
| Expected Result | A clear retryable error state is shown; loading ends and the app remains usable. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `REST-11` - Search API failure

**Steps:**
1. Make the backend unavailable.
2. Submit a search.

| Result field | Value |
| --- | --- |
| Expected Result | A clear search error is shown and the previous results are not misrepresented as current results. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

## 11. Cart and Order Tests

Each test is shown separately so it is easy to read and update.

### `CART-01` - Add product to empty cart

**Steps:**
1. Open a restaurant.
2. Add one available product.

| Result field | Value |
| --- | --- |
| Expected Result | The product appears in the cart with quantity `1` and the correct price. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-02` - Increase product quantity

**Steps:**
1. Add a product.
2. Increase its quantity.

| Result field | Value |
| --- | --- |
| Expected Result | Quantity and cart total update correctly. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-03` - Decrease product quantity

**Steps:**
1. Add a product with quantity greater than `1`.
2. Decrease quantity.

| Result field | Value |
| --- | --- |
| Expected Result | Quantity and cart total decrease correctly without becoming negative. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-04` - Remove product from cart

**Steps:**
1. Add a product.
2. Remove it.

| Result field | Value |
| --- | --- |
| Expected Result | The product is removed and totals are recalculated. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-05` - Empty-cart state

**Steps:**
1. Remove all products or open a new empty cart.

| Result field | Value |
| --- | --- |
| Expected Result | An empty-cart message is displayed and checkout is disabled or unavailable. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-06` - Cart total calculation

**Steps:**
1. Add multiple products and quantities.
2. Calculate the expected total independently.

| Result field | Value |
| --- | --- |
| Expected Result | The displayed subtotal and final total exactly match the expected calculation. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-07` - Add unavailable product

**Steps:**
1. Open an unavailable product.
2. Attempt to add it.

| Result field | Value |
| --- | --- |
| Expected Result | The action is blocked and the product is not added to the cart. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `CART-08` - Products from different restaurants

**Steps:**
1. Add a product from one restaurant.
2. Try to add a product from another restaurant.

| Result field | Value |
| --- | --- |
| Expected Result | The app follows the chosen business rule and clearly asks before replacing the cart or blocks mixed-restaurant ordering. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link | Confirm final business rule. |

### `ORDER-01` - Successful order

**Steps:**
1. Log in.
2. Add valid products.
3. Submit the order.

| Result field | Value |
| --- | --- |
| Expected Result | One order is created in the backend, success feedback is shown, and the cart is cleared according to the design. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ORDER-02` - Prevent duplicate order submission

**Steps:**
1. Submit an order.
2. Rapidly click the submit button again.

| Result field | Value |
| --- | --- |
| Expected Result | Only one order is created and the submit action is disabled while processing. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ORDER-03` - Order while logged out

**Steps:**
1. Add a product while logged out, if allowed.
2. Attempt checkout.

| Result field | Value |
| --- | --- |
| Expected Result | The user is sent to login and no unauthenticated order is created. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ORDER-04` - Order backend failure

**Steps:**
1. Prepare a valid cart.
2. Make the backend unavailable.
3. Submit.

| Result field | Value |
| --- | --- |
| Expected Result | An error is shown, no success state is displayed, and cart contents remain available for retry. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ORDER-05` - Backend rejects invalid order

**Steps:**
1. Send an order with missing or invalid products directly to the API.

| Result field | Value |
| --- | --- |
| Expected Result | The backend rejects the order with an appropriate error and stores nothing. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ORDER-06` - View submitted orders

**Steps:**
1. Submit an order.
2. Open the user's orders page.

| Result field | Value |
| --- | --- |
| Expected Result | The new order is loaded from the backend and displays the correct products and quantities. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `ORDER-07` - User cannot view another user's order

**Steps:**
1. Create an order as User A.
2. Request it as User B.

| Result field | Value |
| --- | --- |
| Expected Result | Access is denied or the order is reported as unavailable; User A's data is not exposed. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

## 12. Theme Tests

Each test is shown separately so it is easy to read and update.

### `THEME-01` - Switch to dark theme

**Steps:**
1. Open the app in light theme.
2. Select dark theme.

| Result field | Value |
| --- | --- |
| Expected Result | All application pages switch to a readable dark theme without a reload. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `THEME-02` - Switch back to light theme

**Steps:**
1. Enable dark theme.
2. Select light theme.

| Result field | Value |
| --- | --- |
| Expected Result | All application pages return to a readable light theme. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `THEME-03` - Theme survives refresh

**Steps:**
1. Select a theme.
2. Refresh the page.

| Result field | Value |
| --- | --- |
| Expected Result | The selected theme remains active. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `THEME-04` - Theme applies across navigation

**Steps:**
1. Select dark theme.
2. Navigate through public and protected pages.

| Result field | Value |
| --- | --- |
| Expected Result | The selected theme remains consistent on every page and component. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `THEME-05` - Theme readability and controls

**Steps:**
1. Check forms, messages, cards, buttons, links, and disabled controls in both themes.

| Result field | Value |
| --- | --- |
| Expected Result | Text and controls remain visible, understandable, and usable in both themes. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |

### `THEME-06` - Validation feedback in both themes

**Steps:**
1. Trigger form validation in light theme.
2. Repeat in dark theme.

| Result field | Value |
| --- | --- |
| Expected Result | Error text, borders, and focus states are clearly visible in both themes. |
| Actual Result | Not executed |
| Status | Not Run |
| Notes / Bug Link |  |


## 13. JIRA Bug Template

If a test has the status `Fail`, create a JIRA bug using this template:

```text
Summary: [EX4][TEST-ID] Short description

Environment:
- Branch/build:
- Browser:
- Frontend URL:
- Backend URL:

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

After the fix, add:

```text
Retested on: YYYY-MM-DD
Build/commit:
Result: Pass / Fail
Notes:
```

## 14. When Testing Can Start and Finish

### Testing can start when:

- The Exercise 4 frontend can start successfully.
- The backend can start successfully.
- The main features are available for testing.
- Required test data can be created or loaded.

### Testing is complete when:

- Every test has an Actual Result and final Status.
- All acceptance-criteria areas have been executed.
- Every failed test has a linked bug.
- Critical and high-priority authentication, protected-route, and ordering bugs
  are fixed and retested.
- Any remaining known issues are documented before submission.

## 15. Test Summary

Update this table after running the tests.

| Metric | Count |
| --- | ---: |
| Total tests | 58 |
| Passed | 0 |
| Failed | 0 |
| Blocked | 0 |
| Not Run | 58 |
| Open linked bugs | 0 |

Current decision: **Not ready for submission because the tests have not been
run yet.**



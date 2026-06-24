# WOLT Frontend Manual QA Guide

This guide explains how to manually test the WOLT app from the frontend, like a
real user.

Use this guide for Exercise 4 final QA. Thunder Client is useful for API checks,
but this guide is the main manual test for the complete app flow.

## 1. Start the App

### Option A: Run with Docker

Use this option when Docker Desktop is running.

```powershell
docker compose up --build
```

Open:

```text
http://localhost:3000
```

Expected:

- The app opens in the browser.
- The backend API is available through the same address.

When finished:

```powershell
docker compose down
```

### Option B: Run Locally

Open one terminal in the project root:

```powershell
npm start
```

Open a second terminal:

```powershell
cd frontend
npm run dev
```

Open the frontend URL shown by Vite, usually:

```text
http://localhost:5173
```

Expected:

- Frontend opens.
- Backend requests work.

## 2. Registration Flow

Purpose: Check that a new user can create an account.

Steps:

1. Open the register page.
2. Enter a new username.
3. Enter a valid password, for example `StrongPass123`.
4. Enter full name, phone, and address.
5. Use a valid phone number with exactly 10 digits, for example `0501234567`.
6. Submit the form.

Expected result:

- The account is created.
- A success state or navigation happens.
- No password is shown anywhere.

Actual result:

- Fill during manual testing.

Status:

- Pass / Fail.

## 3. Wrong Input Checks

Purpose: Check that bad input is rejected clearly.

Run these checks:

| Check | Steps | Expected Result |
| --- | --- | --- |
| Empty registration | Submit registration with empty fields. | Required-field errors are shown. |
| Weak password | Use a password such as `123`. | Password is rejected. |
| Password mismatch | Enter different password and confirmation values. | Form shows mismatch error. |
| Invalid phone | Use `123`. | Phone is rejected. |
| Empty login | Submit login without username/password. | Required-field errors are shown. |
| Wrong login | Use wrong password. | Login fails with clear error. |

Status:

- Pass / Fail for each row.

## 4. Login and Protected Pages

Purpose: Check that protected pages are not available to logged-out users.

Steps:

1. Log out if currently logged in.
2. Try to open the home page or orders page directly.
3. Log in with a valid user.
4. Open the home page.
5. Open the orders page.

Expected result:

- Logged-out users are redirected or blocked.
- Logged-in users can access protected pages.

Actual result:

- Fill during manual testing.

Status:

- Pass / Fail.

## 5. Restaurant and Menu Flow

Purpose: Check that the user can browse restaurants and open a menu.

Steps:

1. Log in.
2. Open the home page.
3. Confirm restaurants are displayed.
4. Click a restaurant.
5. Confirm the restaurant page opens.
6. Confirm menu items are displayed.

Expected result:

- Restaurants load from the backend.
- Restaurant details are shown.
- Menu items are shown with names and prices.

Actual result:

- Fill during manual testing.

Status:

- Pass / Fail.

## 6. Cart and Order Flow

Purpose: Check the full ordering flow from the UI.

Steps:

1. Open a restaurant.
2. Click a menu item.
3. Add it to the order/cart.
4. Open the cart.
5. Increase the quantity.
6. Decrease the quantity.
7. Confirm the subtotal and total update.
8. Remove an item.
9. Add an item again.
10. Click `Place Order`.

Expected result:

- Item appears in the cart.
- Quantity changes correctly.
- Removing an item works.
- Total price is correct.
- Order is placed successfully.
- Cart is cleared or success state is shown according to the app design.

Actual result:

- Fill during manual testing.

Status:

- Pass / Fail.

## 7. Previous Orders

Purpose: Check that placed orders can be viewed later.

Steps:

1. Place an order.
2. Open the orders/history page.
3. Find the new order.

Expected result:

- The order appears in previous orders.
- The restaurant name, product names, quantities, and total are correct.

Actual result:

- Fill during manual testing.

Status:

- Pass / Fail.

## 8. Logout

Purpose: Check that logout removes the session.

Steps:

1. Log in.
2. Click logout.
3. Refresh the page.
4. Try to open a protected page.

Expected result:

- User is logged out.
- Protected pages are blocked.
- Old user data is not shown.
- The logged-out screen returns to light mode and is not black.

Actual result:

- Fill during manual testing.

Status:

- Pass / Fail.

## 9. Theme Toggle

Purpose: Check that light and dark modes work.

Steps:

1. Open the app.
2. Switch to dark mode.
3. Navigate between pages.
4. Refresh the browser.
5. Switch back to light mode.

Expected result:

- Theme changes immediately.
- Theme remains readable.
- Theme survives refresh.
- Theme is consistent across pages.

Extra logout theme check:

1. Log in.
2. Switch to dark mode.
3. Click logout.
4. Check the login/logged-out screen.

Expected result:

- The screen is light/white after logout.
- Dark mode is not kept after logout.


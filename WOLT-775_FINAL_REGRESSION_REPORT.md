# WOLT-775 — Final Regression Test Before Submission


Tested revision: `2eef584` (`origin/EX-5`)

## Result

PASS — the automated suites, Docker services, MongoDB persistence, and manually exercised React Native flows are working after the final merge. The project is ready for team submission confirmation.

## Acceptance criteria

| Criterion | Result | Evidence |
| --- | --- | --- |
| Latest integration branch pulled | PASS | Remote was fetched and the clean working tree was fast-forwarded to `origin/EX-5` revision `2eef584`. The remote repository no longer exposes a `main` branch; `EX-5` is the active integration branch. |
| Backend starts | PASS | Docker service `ex3` is Up on port 3000 and logs `EX3 MVC Food Delivery API is running on port 3000`. |
| MongoDB starts | PASS | Docker service `db` is Up on port 27017; backend logs a successful connection to `mongodb://db:27017/wolt`. |
| React Native app starts | PASS | Expo/Android emulator started successfully after installing dependencies and correcting the merged JSX block. |
| Register and login | PASS | Covered by backend user-route tests and 46 passing frontend auth/UI tests; manually confirmed in the running app. |
| Restaurant list and menu | PASS | Restaurant/menu API tests pass; list and images were manually confirmed in the app. |
| Cart and order submission | PASS | Mobile cart/order tests and backend E2E restaurant-cart-order flow pass; manually confirmed in the app. |
| Previous orders | PASS | Backend order tests pass, persisted orders exist in MongoDB, and the running app flow was manually confirmed. |
| CRUD flows | PASS | Authenticated restaurant and product CRUD route tests pass, including admin authorization coverage. |
| README/wiki instructions checked | PASS | EX-5 Docker, MongoDB Compass, mobile setup, cache recovery, and regression commands were reviewed and updated in `README.md`. |

## Automated results

- Backend: 9/9 suites passed; 125/125 tests passed.
- Frontend: 46/46 tests passed.
- Mobile: 15 passed, 0 failed, 1 skipped. The skipped case is the separately gated real-integration order test; equivalent backend E2E and manual flows passed.
- JSX parse check: passed for `HomeScreen.js`.

## Runtime and persistence evidence

- `wolt-ex2-1`: Up, port 5555.
- `wolt-ex3-1`: Up, port 3000.
- `wolt-db-1`: Up, port 27017.
- MongoDB `wolt` collections: `users` (6), `restaurants` (5), `products` (11), `orders` (13).

## Issues found and resolved during regression

1. `HomeScreen.js` contained a duplicated JSX block after a merge, preventing Expo from bundling. The duplicate block was removed and syntax/tests now pass.
2. API restaurants without an image used a generic fallback, causing Sushi Corner to show a bowl image. Restaurant data now maps to the matching local catalog image.
3. Two search-route tests created protected resources without an admin token. The tests now use authenticated admin requests and the full backend suite passes.
4. `expo-secure-store` was declared but missing locally after the pull. Running `npm install` restored the dependency and Expo startup.

## Jira-ready summary

Final regression completed on the latest `origin/EX-5` integration revision (`2eef584`; remote `main` is not present). Backend 125/125, frontend 46/46, and mobile 15 passed / 0 failed / 1 gated integration test skipped. Docker backend, EX2 server, and MongoDB are all Up. MongoDB persistence was verified across users, restaurants, products, and orders. Register/login, restaurant/menu, cart/order, previous orders, and supported admin CRUD flows were covered by automated tests and manually confirmed in the Android app. Merge-related JSX, restaurant image fallback, and stale auth test issues were fixed. README EX-5 startup and verification instructions were updated. Ready for team confirmation and submission.

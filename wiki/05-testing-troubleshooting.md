# Testing and Troubleshooting

This page explains how to run the Exercise 5 automated tests, verify the complete environment, and resolve common development problems.

## Final Regression Summary

The final regression was performed on integration revision:

```text
2eef584
```

The recorded results were:

| Area | Result |
|---|---:|
| Backend | 125/125 tests passed |
| Frontend | 46/46 tests passed |
| Mobile | 15 passed, 0 failed, 1 skipped |
| Docker services | PASS |
| MongoDB persistence | PASS |
| React Native manual flows | PASS |
| JSX parse check | PASS |

The skipped mobile test is a separately gated real-integration order test. Equivalent backend end-to-end coverage and manual application verification passed.

## Start the Test Environment

From the repository root:

```bash
docker compose up --build -d
```

Check the services:

```bash
docker compose ps
```

Expected services:

| Service | Purpose | Port |
|---|---|---:|
| `db` | MongoDB | 27017 |
| `ex2` | Exercise 2 recommendation server | 5555 |
| `ex3` | Node.js and Express backend | 3000 |

All services should display a running status.

## Backend Tests

MongoDB must be running before executing backend tests.

From the repository root:

```bash
docker compose up -d db
npm ci
npm test
```

Expected final regression result:

```text
Test Suites: 9 passed, 9 total
Tests:       125 passed, 125 total
```

The backend suite covers:

- User registration
- Authentication tokens
- Restaurant routes
- Product routes
- Search
- Cart and order flow
- Order persistence
- Administrator authorization
- Non-administrator rejection
- Validation and error responses

## Frontend Tests

From the repository root:

```bash
cd frontend
npm ci
npm test
```

Expected final regression result:

```text
46 tests passed
```

The frontend tests cover authentication, validation, UI behavior, search, and theme behavior.

Return to the repository root:

```bash
cd ..
```

## Frontend Production Build

From the repository root:

```bash
cd frontend
npm run build
cd ..
```

The build should complete without compilation errors.

## Mobile Tests

From the repository root:

```bash
cd mobile
npm ci
npm test
```

Expected final regression result:

```text
15 passed
0 failed
1 skipped
```

The mobile suite covers catalog filtering, cart behavior, and order behavior.

Return to the repository root:

```bash
cd ..
```

## Manual Regression Checklist

The following flows should also be verified manually:

### Environment

- [ ] Docker Compose starts successfully.
- [ ] The backend responds on port 3000.
- [ ] MongoDB starts on port 27017.
- [ ] The Exercise 2 service starts on port 5555.
- [ ] The mobile application connects to the backend.

### Authentication

- [ ] Registration validation works.
- [ ] Profile-image selection and preview work.
- [ ] Valid registration succeeds.
- [ ] Invalid login displays a clear error.
- [ ] Valid login succeeds.
- [ ] Logout clears the authenticated session.

### Restaurant and Order Flow

- [ ] Restaurants load from the backend.
- [ ] Search returns relevant restaurants or products.
- [ ] A restaurant-specific menu loads.
- [ ] Products can be added to the cart.
- [ ] Product quantity can be changed.
- [ ] Products can be removed.
- [ ] An order can be submitted.
- [ ] The submitted order appears in Previous Orders.

### Management

- [ ] An administrator can enable Management Mode.
- [ ] Supported restaurant CRUD works.
- [ ] Supported product CRUD works.
- [ ] Supported order management works.
- [ ] Normal users cannot access administrator controls.
- [ ] Management changes persist in MongoDB.

Mark items with `[x]` only after verification.

## Verify the Backend Manually

List restaurants:

```bash
curl http://localhost:3000/api/restaurants
```

Retrieve the products for restaurant `1`:

```bash
curl http://localhost:3000/api/restaurants/1/products
```

A successful response confirms that the backend is reachable.

## Verify MongoDB Persistence

MongoDB is available locally at:

```text
mongodb://localhost:27017/wolt
```

It can be inspected using MongoDB Compass.

The final regression verified persistent data in these collections:

| Collection | Recorded documents |
|---|---:|
| `users` | 6 |
| `restaurants` | 5 |
| `products` | 11 |
| `orders` | 13 |

These counts represent the recorded final-regression environment and can change when new safe demo data is added.

View MongoDB logs:

```bash
docker compose logs db
```

View backend logs:

```bash
docker compose logs ex3
```

Follow backend logs continuously:

```bash
docker compose logs -f ex3
```

## Troubleshooting

### Docker Services Do Not Start

Check Docker Desktop and then run:

```bash
docker compose ps
docker compose logs
```

Rebuild the environment:

```bash
docker compose down
docker compose up --build -d
```

Do not use `docker compose down -v` unless intentionally deleting the local database volume and its stored demo data.

### Backend Is Unavailable

Check whether the backend container is running:

```bash
docker compose ps
```

Inspect its logs:

```bash
docker compose logs ex3
```

Test the API directly:

```bash
curl http://localhost:3000/api/restaurants
```

If the request fails, verify that port `3000` is available and that the `ex3` container did not exit.

### MongoDB Connection Failure

Start MongoDB:

```bash
docker compose up -d db
```

Inspect MongoDB logs:

```bash
docker compose logs db
```

The Docker backend normally connects using:

```text
mongodb://db:27017/wolt
```

A local MongoDB Compass connection normally uses:

```text
mongodb://localhost:27017/wolt
```

### Backend Tests Cannot Connect to MongoDB

Ensure that the database container is running before the tests:

```bash
docker compose up -d db
npm test
```

If failures continue, inspect:

```bash
docker compose logs db
```

### Expo Shows an Old Version

Clear the Expo cache:

```bash
cd mobile
npx expo start --clear
```

### A Mobile Dependency Is Missing

Install dependencies from the mobile lockfile:

```bash
cd mobile
npm ci
```

If the local dependency installation is incomplete during active development, use:

```bash
npm install
```

Do not commit `node_modules`.

### Android Emulator Cannot Reach the Backend

The Android emulator normally reaches the development computer through:

```text
http://10.0.2.2:3000
```

Confirm that the backend is running on the computer:

```bash
curl http://localhost:3000/api/restaurants
```

### iOS Simulator Cannot Reach the Backend

The iOS simulator normally uses:

```text
http://localhost:3000
```

Confirm that the backend is running before starting Expo.

### Physical Phone Cannot Reach the Backend

A physical phone cannot use the development computer's `localhost`.

Find the Mac's local IP address:

```bash
ipconfig getifaddr en0
```

Test the backend using the computer's IP in the phone browser:

```text
http://MAC_IP:3000/api/restaurants
```

Confirm that:

- The computer and phone are connected to the same Wi-Fi.
- VPN is disabled during local testing.
- Expo Go has Local Network permission.
- The firewall permits the connection.
- The mobile API configuration uses the current local IP.

Do not commit a temporary personal IP address as the permanent shared configuration.

### Frontend Dependency or Build Failure

Reinstall from the lockfile:

```bash
cd frontend
npm ci
npm run build
```

### Unauthorized Request

An authenticated endpoint requires a valid bearer token.

Expected header:

```text
Authorization: Bearer TOKEN
```

Do not place a real token in the documentation or screenshots.

### Non-Administrator Receives `403`

This is expected when a normal user attempts restaurant or product management.

Expected response:

```text
403 Forbidden: Admin authorization required
```

Log in using an authorized safe demo administrator account when verifying management operations.

### Restaurant Image Is Incorrect

The final regression identified and corrected a restaurant-image fallback issue. If the issue appears again:

1. Confirm the restaurant has valid image information.
2. Reload the restaurant data.
3. Clear the Expo cache.
4. Confirm that the local catalog mapping matches the backend restaurant.

### Expo Reports a JSX Parsing Error

The final regression identified and corrected a duplicated JSX block in `HomeScreen.js`.

If a similar problem appears:

1. Review the first file and line reported by Expo.
2. Check for duplicated or unmatched JSX elements.
3. Run the mobile tests again.
4. Restart Expo with a clean cache.

## Sensitive-Data Review

Before committing the documentation, run from the repository root:

```bash
git ls-files | grep -E '(^|/)node_modules/'
```

No output is expected.

Check for tracked environment files:

```bash
git ls-files | grep -E '(^|/)\.env'
```

No output is expected.

Search the wiki and documentation for security-sensitive terms:

```bash
git grep -nEi 'api[_-]?key|secret|private[_-]?key|access[_-]?token|password' -- wiki docs
```

Documentation warnings may appear in the results. Review every result and confirm that it is explanatory text rather than a real credential.

Screenshots must also be manually inspected for:

- Real passwords
- Authentication tokens
- API keys
- Private keys
- Personal phone numbers
- Personal email addresses
- Other sensitive information

## Final Regression Evidence

The complete Sprint 5 screenshot evidence is available here:

[View the complete Sprint 5 regression evidence](../docs/evidence/sprint-5-regression-evidence.pdf)

## Final Regression Report

The complete WOLT-775 results are available here:

[View the WOLT-775 final regression report](../docs/reports/WOLT-775-final-regression-report.md)
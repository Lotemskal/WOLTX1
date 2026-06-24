# WOLT-231 / WOLT-331 - Home Page, Restaurant Loading, and Search Test Report

## Scope

This report documents the automated frontend tests added for the Exercise 4
home page, restaurant loading, and search requirements.

Execution date: 2026-06-24  
Runner: `npm test` from `WOLT/frontend`  
Result: Pass, 44/44 frontend tests passing

## What Each Added Home/Search Test Does

| Test name | What it checks | Type |
| --- | --- | --- |
| `HOME-01 home page is available after login token exists` | Confirms that a user with a saved token is treated as authenticated and may access the home page. | Success case |
| `HOME-01 home page is blocked when login token is missing` | Confirms that a user without a token is not allowed into the protected home page. | Edge/error case |
| `REST-01 restaurants load from the backend with auth header` | Confirms that `/api/restaurants` is called and the bearer token is sent when the user is logged in. | Success case |
| `REST-01 restaurants load without auth header when token is missing` | Confirms that restaurant loading still makes a valid request when no token exists and does not send a fake auth header. | Edge case |
| `REST-01 loading state is explicit before restaurants finish loading` | Confirms that the loading message exists and the empty state is hidden while loading. | Loading state |
| `REST-01 default home sections split loaded restaurants` | Confirms that default home layout splits restaurants into promoted, nearby, and all-restaurants sections. | Success case |
| `REST-02 empty restaurant list shows empty-state feedback` | Confirms that an empty backend response shows a friendly empty state. | Edge case |
| `REST-10 restaurant API failure shows an error state instead of empty state` | Confirms that a restaurant API failure becomes an error and is not confused with no results. | Error case |
| `REST-05 search with matching restaurant results is displayed` | Confirms that matching restaurant search results are shown and titled as search results. | Success case |
| `REST-05 search trims and encodes special characters` | Confirms that search input is trimmed and URL-encoded before calling the backend. | Edge case |
| `REST-05 category filter narrows matching restaurant search results` | Confirms that category chips narrow results by restaurant name. | Success case |
| `REST-05 category filter matches restaurant descriptions` | Confirms that category chips also match restaurant descriptions. | Edge case |
| `REST-08 search with no results shows clear no-results feedback` | Confirms that no-result searches show `No Restaurants Found` and do not keep stale data. | No-results case |
| `REST-09 empty search input does not call the backend` | Confirms that blank search input is ignored and no invalid backend request is sent. | Edge case |
| `REST-11 search API failure reports a clear error` | Confirms that search API failures show an error state rather than a valid empty state. | Error case |

## Automated Test Results

| Test ID | Scenario | Expected Result | Actual Result | Status | Notes / Bug Link |
| --- | --- | --- | --- | --- | --- |
| HOME-01 | Home page access after login | When an authentication token exists, protected home access is allowed. | `isAuthenticated()` returned true and the home access helper allowed the page. | Pass | No bug opened |
| HOME-01 | Home page blocked without login | When no authentication token exists, protected home access is blocked. | `isAuthenticated()` returned false and the home access helper blocked the page. | Pass | Edge case added |
| REST-01 | Restaurants load from backend | The frontend calls `/api/restaurants`, sends the bearer token when present, and displays returned restaurants. | The mocked backend request used `/api/restaurants`, included `Authorization: Bearer jwt-token`, and returned the restaurant list. | Pass | No bug opened |
| REST-01 | Restaurants load without token | The frontend can call `/api/restaurants` without sending an invalid authorization header. | The request did not include `Authorization` when no token existed, and restaurants still loaded. | Pass | Edge case added |
| REST-01 | Loading state | A clear loading message is available while restaurant data is loading, and the empty state is not shown during loading. | The loading message was `Loading your favorite restaurants...`; empty state stayed hidden while loading. | Pass | No bug opened |
| REST-01 | Loaded restaurant sections | Loaded restaurants are split into promoted, nearby, and all-restaurants sections in the default view. | Restaurants were split as expected: first 2 promoted, next 3 nearby, remaining restaurants in all restaurants. | Pass | No bug opened |
| REST-02 | Empty restaurant list | An empty successful backend response shows empty-state feedback. | Empty restaurant data triggered the `No Restaurants Found` empty state. | Pass | Edge case added |
| REST-10 | Restaurant API failure | A backend failure rejects the request and displays an error state instead of a misleading empty state. | A failed `/api/restaurants` response raised `Failed to load restaurants`; empty state stayed hidden while error text exists. | Pass | No bug opened |
| REST-05 | Search with matching results | Search calls the backend endpoint and shows matching restaurant results. | Search called `/api/search/pizza%20roma`, filtered restaurant records from combined backend results, and displayed the matching restaurant. | Pass | No bug opened |
| REST-05 | Search trims and encodes input | Search trims surrounding spaces and safely URL-encodes special characters. | `pizza & pasta` was requested as `/api/search/pizza%20%26%20pasta`. | Pass | Edge case added |
| REST-05 | Category filter with matching results | Category selection narrows restaurant results by name or description. | The `Pizza` category returned only the pizza restaurant. | Pass | No bug opened |
| REST-05 | Category filter matches descriptions | Category selection checks restaurant descriptions, not only restaurant names. | The `Salads` category matched `Green Bowl` through the `Fresh salads` description. | Pass | Edge case added |
| REST-08 | Search with no results | A no-results search shows clear feedback and removes stale restaurant results. | Empty restaurant results triggered `No Restaurants Found` with the no-results guidance message. | Pass | No bug opened |
| REST-09 | Empty search input | Blank search input does not send an invalid backend request and falls back to default restaurant behavior. | Blank search returned an empty result without calling `fetch`. | Pass | No bug opened |
| REST-11 | Search API failure | Search backend failures are reported as errors and are not shown as valid empty results. | A failed search response raised `Search request failed`; empty state stayed hidden while error text exists. | Pass | No bug opened |

## Files Covered

- `frontend/src/pages/HomePage.jsx`
- `frontend/src/services/restaurantService.js`
- `frontend/src/services/searchService.js`
- `frontend/src/utils/homePageState.js`
- `frontend/tests/homeSearchFlow.test.js`

## JIRA Bugs

The automated tests for the covered home/search scenarios passed. During the
additional bug review, the following issues were found and should be opened or
tracked in JIRA.

| Bug ID | Summary | Severity | Evidence | Responsible owner | Recommended JIRA assignee |
| --- | --- | --- | --- | --- | --- |
| BUG-HOME-SEARCH-01 | Product search results are not displayed on the home page. | High | Backend search returns both restaurants and products, but `HomePage.jsx` filters search results to items with an `address`, so products returned from `/api/search/:query` are discarded. This conflicts with `REST-06` in the Exercise 4 plan. | Frontend search/home page owner | Developer responsible for `frontend/src/pages/HomePage.jsx` and search UX |
| BUG-UI-ENCODING-01 | Several UI symbols appear as mojibake/garbled text. | Medium | `HomePage.jsx` and `RestaurantPage.jsx` contain strings such as `âŒ›`, `ðŸš€`, `âœ•`, and `â‚ª`, which can display broken characters instead of the intended icon/currency. | Frontend UI owner | Developer responsible for React page text and visual polish |
| BUG-FE-LINT-01 | Frontend lint script fails. | Medium | `npm run lint` reports 13 ESLint errors, including unused variables in `CartDrawer.jsx`, `MenuItem.jsx`, `RegisterPage.jsx`, `RestaurantPage.jsx`, empty catch blocks in services, and a Fast Refresh export warning in `CartContext.jsx`. | Frontend quality owner | Developer responsible for frontend code quality / lint cleanup |

## Verification Notes

- `npm test` in `WOLT/frontend`: Pass, 44/44 tests.
- `npm test` in `WOLT`: Pass, 96/96 backend tests.
- `npm run build` in `WOLT/frontend`: Pass after rerunning outside the sandbox. The first failure was `spawn EPERM`, caused by the sandboxed environment rather than application code.
- `npm run lint` in `WOLT/frontend`: Fail, tracked as `BUG-FE-LINT-01`.

## Suggested JIRA Bug Text

### BUG-HOME-SEARCH-01

```text
Summary: [EX4][REST-06] Product search results are hidden on the home page

Environment:
- Frontend: React/Vite
- Backend endpoint: GET /api/search/:query

Steps to reproduce:
1. Create or use a product with a unique name, for example "Margherita Pizza".
2. Open the home page after login.
3. Search for the product name.

Expected result:
Matching product results are displayed with enough restaurant context to use the result.

Actual result:
The backend returns the product, but the home page filters out products and shows no product result.

Responsible owner:
Frontend search/home page owner.
```

### BUG-UI-ENCODING-01

```text
Summary: [EX4][UI] Broken encoded symbols appear in home and restaurant pages

Steps to reproduce:
1. Open the home page.
2. Open a restaurant page and product modal.
3. Inspect section titles, loading icon, close button, price text, and info message.

Expected result:
Icons and currency symbols render correctly.

Actual result:
Some symbols appear as garbled text such as âŒ›, ðŸš€, âœ•, and â‚ª.

Responsible owner:
Frontend UI owner.
```

### BUG-FE-LINT-01

```text
Summary: [EX4][QUALITY] Frontend lint fails with ESLint errors

Steps to reproduce:
1. Run npm run lint from WOLT/frontend.

Expected result:
ESLint completes with no errors.

Actual result:
ESLint reports 13 errors across frontend components, pages, context, and services.

Responsible owner:
Frontend quality owner.
```

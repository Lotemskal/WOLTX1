import test from "node:test";
import assert from "node:assert/strict";
import { isAuthenticated } from "../src/services/authService.js";
import { getRestaurants } from "../src/services/restaurantService.js";
import { searchBackend } from "../src/services/searchService.js";
import {
  HOME_EMPTY_MESSAGE,
  HOME_EMPTY_TITLE,
  HOME_LOADING_MESSAGE,
  buildHomeSections,
  filterRestaurantsByCategory,
  getHomeResultsTitle,
  getRestaurantSearchResults,
  getProductSearchResults,
  filterProductsByCategory,
  isHomePageAccessible,
  shouldShowEmptyState
} from "../src/utils/homePageState.js";

function createLocalStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
    value: (key) => values.get(key)
  };
}

async function withBrowserMocks({ storage = {}, fetchMock }, callback) {
  const previousFetch = globalThis.fetch;
  const previousStorage = globalThis.localStorage;
  globalThis.fetch = fetchMock;
  globalThis.localStorage = createLocalStorage(storage);

  try {
    await callback(globalThis.localStorage);
  } finally {
    globalThis.fetch = previousFetch;
    globalThis.localStorage = previousStorage;
  }
}

const restaurants = [
  {
    id: "r1",
    name: "Pizza Roma",
    description: "Classic pizza and pasta",
    address: "1 Main Street"
  },
  {
    id: "r2",
    name: "Burger House",
    description: "Burgers and fries",
    address: "2 Main Street"
  },
  {
    id: "r3",
    name: "Green Bowl",
    description: "Fresh salads",
    address: "3 Main Street"
  },
  {
    id: "r4",
    name: "Sweet Cafe",
    description: "Desserts and coffee",
    address: "4 Main Street"
  },
  {
    id: "r5",
    name: "Spicy Taco",
    description: "Tacos and salsa",
    address: "5 Main Street"
  },
  {
    id: "r6",
    name: "Noodle Box",
    description: "Noodles and bowls",
    address: "6 Main Street"
  }
];

// Verifies that a logged-in user can reach the protected home page.
test("HOME-01 home page is available after login token exists", () => {
  globalThis.localStorage = createLocalStorage({ "user-token": "jwt-token" });

  try {
    assert.equal(isAuthenticated(), true);
    assert.equal(isHomePageAccessible(isAuthenticated()), true);
  } finally {
    delete globalThis.localStorage;
  }
});

// Edge case: verifies that the home page remains protected when no token exists.
test("HOME-01 home page is blocked when login token is missing", () => {
  globalThis.localStorage = createLocalStorage();

  try {
    assert.equal(isAuthenticated(), false);
    assert.equal(isHomePageAccessible(isAuthenticated()), false);
  } finally {
    delete globalThis.localStorage;
  }
});

// Verifies that restaurant data is loaded from the backend with the session token.
test("REST-01 restaurants load from the backend with auth header", async () => {
  let requestUrl;
  let requestOptions;

  await withBrowserMocks(
    {
      storage: { "user-token": "jwt-token" },
      fetchMock: async (url, options) => {
        requestUrl = url;
        requestOptions = options;
        return {
          ok: true,
          json: async () => restaurants
        };
      }
    },
    async () => {
      const result = await getRestaurants();

      assert.equal(requestUrl, "/api/restaurants");
      assert.equal(requestOptions.headers.Authorization, "Bearer jwt-token");
      assert.deepEqual(result, restaurants);
    }
  );
});

// Edge case: verifies that restaurant loading still works for public/untokened calls.
test("REST-01 restaurants load without auth header when token is missing", async () => {
  let requestOptions;

  await withBrowserMocks(
    {
      fetchMock: async (_url, options) => {
        requestOptions = options;
        return {
          ok: true,
          json: async () => restaurants
        };
      }
    },
    async () => {
      const result = await getRestaurants();

      assert.equal(requestOptions.headers.Authorization, undefined);
      assert.deepEqual(result, restaurants);
    }
  );
});

// Verifies that users receive clear feedback while the restaurant request is pending.
test("REST-01 loading state is explicit before restaurants finish loading", () => {
  assert.equal(HOME_LOADING_MESSAGE, "Loading your favorite restaurants...");
  assert.equal(shouldShowEmptyState(true, "", []), false);
});

// Verifies the default home-page layout once restaurants are loaded.
test("REST-01 default home sections split loaded restaurants", () => {
  const sections = buildHomeSections(restaurants, "", "All");

  assert.equal(sections.isDefaultView, true);
  assert.deepEqual(sections.promotedRestaurants.map((item) => item.id), [
    "r1",
    "r2"
  ]);
  assert.deepEqual(sections.nearbyRestaurants.map((item) => item.id), [
    "r3",
    "r4",
    "r5"
  ]);
  assert.deepEqual(sections.allRestaurants.map((item) => item.id), ["r6"]);
});

// Edge case: verifies that a successful empty backend list shows the empty state.
test("REST-02 empty restaurant list shows empty-state feedback", async () => {
  await withBrowserMocks(
    {
      fetchMock: async () => ({
        ok: true,
        json: async () => []
      })
    },
    async () => {
      const result = await getRestaurants();

      assert.deepEqual(result, []);
      assert.equal(shouldShowEmptyState(false, "", result), true);
      assert.equal(HOME_EMPTY_TITLE, "No Restaurants Found");
    }
  );
});

// Verifies that restaurant backend failures are shown as errors, not no-results.
test("REST-10 restaurant API failure shows an error state instead of empty state", async () => {
  await withBrowserMocks(
    {
      fetchMock: async () => ({
        ok: false,
        status: 500,
        json: async () => ({})
      })
    },
    async () => {
      await assert.rejects(getRestaurants(), /Failed to load restaurants/);
      assert.equal(shouldShowEmptyState(false, "Failed to load restaurants", []), false);
    }
  );
});

// Verifies that matching restaurant search results from the backend are displayed.
test("REST-05 search with matching restaurant results is displayed", async () => {
  let requestUrl;
  const backendResults = [
    restaurants[0],
    { id: "p1", name: "Margherita Pizza", restaurantId: "r1" }
  ];

  await withBrowserMocks(
    {
      storage: { "user-token": "jwt-token" },
      fetchMock: async (url, options) => {
        requestUrl = url;
        assert.equal(options.headers.Authorization, "Bearer jwt-token");
        return {
          ok: true,
          json: async () => backendResults
        };
      }
    },
    async () => {
      const results = await searchBackend("pizza roma");
      const restaurantResults = getRestaurantSearchResults(results);
      const sections = buildHomeSections(restaurantResults, "pizza roma", "All");

      assert.equal(requestUrl, "/api/search/pizza%20roma");
      assert.deepEqual(restaurantResults, [restaurants[0]]);
      assert.equal(getHomeResultsTitle("pizza roma", "All"), "Search Results");
      assert.deepEqual(sections.allRestaurants, [restaurants[0]]);
    }
  );
});

// Verifies that matching product search results from the backend are displayed.
test("REST-06 search with matching product results is displayed", async () => {
  let requestUrl;
  const backendResults = [
    { id: "p1", name: "Margherita Pizza", restaurantId: "r1", priceCents: 6200, description: "Classic Pizza" }
  ];

  await withBrowserMocks(
    {
      storage: { "user-token": "jwt-token" },
      fetchMock: async (url, options) => {
        requestUrl = url;
        assert.equal(options.headers.Authorization, "Bearer jwt-token");
        return {
          ok: true,
          json: async () => backendResults
        };
      }
    },
    async () => {
      const results = await searchBackend("Margherita");
      const restaurantResults = getRestaurantSearchResults(results);
      const productResults = getProductSearchResults(results);

      assert.equal(requestUrl, "/api/search/Margherita");
      assert.deepEqual(restaurantResults, []);
      assert.deepEqual(productResults, [backendResults[0]]);

      const filteredProds = filterProductsByCategory(productResults, "All");
      assert.deepEqual(filteredProds, [backendResults[0]]);

      const filteredEmptyProds = filterProductsByCategory(productResults, "Burgers");
      assert.deepEqual(filteredEmptyProds, []);

      assert.equal(shouldShowEmptyState(false, "", restaurantResults, productResults), false);
    }
  );
});

// Edge case: verifies that search input is trimmed and URL-encoded before fetch.
test("REST-05 search trims and encodes special characters", async () => {
  let requestUrl;

  await withBrowserMocks(
    {
      fetchMock: async (url) => {
        requestUrl = url;
        return {
          ok: true,
          json: async () => []
        };
      }
    },
    async () => {
      await searchBackend("  pizza & pasta  ");

      assert.equal(requestUrl, "/api/search/pizza%20%26%20pasta");
    }
  );
});

// Verifies that category chips narrow restaurant results.
test("REST-05 category filter narrows matching restaurant search results", () => {
  const pizzaResults = filterRestaurantsByCategory(restaurants, "Pizza");

  assert.deepEqual(pizzaResults.map((item) => item.id), ["r1"]);
});

// Edge case: verifies category filtering also checks restaurant descriptions.
test("REST-05 category filter matches restaurant descriptions", () => {
  const saladResults = filterRestaurantsByCategory(restaurants, "Salads");

  assert.deepEqual(saladResults.map((item) => item.id), ["r3"]);
});

// Verifies that no-result searches show clear feedback instead of stale data.
test("REST-08 search with no results shows clear no-results feedback", async () => {
  await withBrowserMocks(
    {
      fetchMock: async () => ({
        ok: true,
        json: async () => []
      })
    },
    async () => {
      const results = await searchBackend("no-such-item-98765");
      const restaurantResults = getRestaurantSearchResults(results);

      assert.deepEqual(restaurantResults, []);
      assert.equal(shouldShowEmptyState(false, "", restaurantResults), true);
      assert.equal(HOME_EMPTY_TITLE, "No Restaurants Found");
      assert.match(HOME_EMPTY_MESSAGE, /Try searching for something else/);
    }
  );
});

// Edge case: verifies that blank input is ignored and no invalid request is sent.
test("REST-09 empty search input does not call the backend", async () => {
  await withBrowserMocks(
    {
      fetchMock: async () => {
        throw new Error("fetch should not be called");
      }
    },
    async () => {
      assert.deepEqual(await searchBackend("   "), []);
    }
  );
});

// Verifies that search backend failures are surfaced as errors.
test("REST-11 search API failure reports a clear error", async () => {
  await withBrowserMocks(
    {
      fetchMock: async () => ({
        ok: false,
        status: 503,
        json: async () => ({})
      })
    },
    async () => {
      await assert.rejects(searchBackend("pizza"), /Search request failed/);
      assert.equal(shouldShowEmptyState(false, "Search request failed", []), false);
    }
  );
});

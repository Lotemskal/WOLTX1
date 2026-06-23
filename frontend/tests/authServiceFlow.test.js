import test from "node:test";
import assert from "node:assert/strict";
import { login, register } from "../src/services/authService.js";

function createLocalStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
    value: (key) => values.get(key)
  };
}

async function withBrowserMocks(fetchMock, callback) {
  const previousFetch = globalThis.fetch;
  const previousStorage = globalThis.localStorage;
  globalThis.fetch = fetchMock;
  globalThis.localStorage = createLocalStorage();

  try {
    await callback(globalThis.localStorage);
  } finally {
    globalThis.fetch = previousFetch;
    globalThis.localStorage = previousStorage;
  }
}

// Checks that a successful login saves the JWT and user information.
test("AUTH-03 successful login stores the authenticated session", async () => {
  const user = {
    username: "lotem",
    fullName: "Lotem User",
    image: "data:image/png;base64,preview",
    imagePosition: { x: 25, y: 80 }
  };

  await withBrowserMocks(
    async () => ({
      ok: true,
      json: async () => ({ token: "jwt-token", userId: "7", user })
    }),
    async (storage) => {
      await login("lotem", "Strong123");
      assert.equal(storage.value("user-token"), "jwt-token");
      assert.equal(storage.value("user-id"), "7");
      assert.deepEqual(JSON.parse(storage.value("user-info")), user);
    }
  );
});

// Checks that registration succeeds when no optional profile image is provided.
test("AUTH-01 registration succeeds without a profile image", async () => {
  let sentBody;

  await withBrowserMocks(
    async (_url, options) => {
      sentBody = JSON.parse(options.body);
      return { ok: true };
    },
    async () => {
      const result = await register({
        username: "lotem",
        password: "Strong123",
        fullName: "Lotem User",
        phone: "0501234567",
        address: "1 Main Street"
      });

      assert.deepEqual(result, { success: true });
      assert.equal(sentBody.image, undefined);
    }
  );
});

// Checks that wrong login details show the server error and save no session.
test("AUTH-04 wrong login details are rejected", async () => {
  await withBrowserMocks(
    async () => ({
      ok: false,
      json: async () => ({ error: "Invalid username or password" })
    }),
    async (storage) => {
      await assert.rejects(
        login("lotem", "Wrong123"),
        /Invalid username or password/
      );
      assert.equal(storage.value("user-token"), undefined);
    }
  );
});

// Checks that registration displays the existing-username server error.
test("AUTH-02 existing username is rejected", async () => {
  await withBrowserMocks(
    async () => ({
      ok: false,
      json: async () => ({ error: "Username already exists" })
    }),
    async () => {
      await assert.rejects(
        register({ username: "lotem" }),
        /Username already exists/
      );
    }
  );
});

// Checks that a network problem is returned to the UI instead of saving a session.
test("AUTH-09 login network failure is reported", async () => {
  await withBrowserMocks(
    async () => {
      throw new Error("Network unavailable");
    },
    async (storage) => {
      await assert.rejects(
        login("lotem", "Strong123"),
        /Network unavailable/
      );
      assert.equal(storage.value("user-token"), undefined);
    }
  );
});

// Checks that a registration server failure is returned to the UI.
test("AUTH-10 registration network failure is reported", async () => {
  await withBrowserMocks(
    async () => {
      throw new Error("Registration server unavailable");
    },
    async () => {
      await assert.rejects(
        register({ username: "lotem" }),
        /Registration server unavailable/
      );
    }
  );
});

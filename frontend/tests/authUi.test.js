import test from "node:test";
import assert from "node:assert/strict";
import {
  getCurrentUser,
  isAuthenticated,
  logout
} from "../src/services/authService.js";
import {
  getUserDisplayName,
  getUserInitial
} from "../src/utils/userPresentation.js";

function withLocalStorage(initial, callback) {
  const values = new Map(Object.entries(initial));
  const previousStorage = globalThis.localStorage;
  const previousDocument = globalThis.document;
  const classes = new Set(["dark"]);
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key)
  };
  globalThis.document = {
    documentElement: {
      dataset: { theme: "dark" },
      classList: {
        contains: (name) => classes.has(name),
        toggle(name, force) {
          if (force) classes.add(name);
          else classes.delete(name);
        }
      }
    }
  };

  try {
    callback(values, globalThis.document.documentElement);
  } finally {
    globalThis.localStorage = previousStorage;
    globalThis.document = previousDocument;
  }
}

// Checks that the navbar shows the user's full name and the correct first letter.
test("NAVBAR-01 displays the full name and matching initial", () => {
  const user = { username: "lotem", fullName: "Lotem Cohen" };
  assert.equal(getUserDisplayName(user), "Lotem Cohen");
  assert.equal(getUserInitial(user), "L");
});

// Checks that the username is shown when the user does not have a full name.
test("NAVBAR-02 falls back to username when full name is unavailable", () => {
  const user = { username: "lotem" };
  assert.equal(getUserDisplayName(user), "lotem");
  assert.equal(getUserInitial(user), "L");
});

// Checks that incomplete user data still produces safe navbar text.
test("NAVBAR-02 handles missing or blank user names safely", () => {
  assert.equal(getUserDisplayName(null), "");
  assert.equal(
    getUserDisplayName({ fullName: " ", username: "lotem" }),
    "lotem"
  );
  assert.equal(getUserDisplayName({}), "Signed in user");
  assert.equal(getUserInitial(null), "?");
});

// Checks that the navbar can load the signed-in user from browser storage.
test("NAVBAR-03 reads stored user information", () => {
  withLocalStorage(
    { "user-info": JSON.stringify({ username: "lotem" }) },
    () => assert.deepEqual(getCurrentUser(), { username: "lotem" })
  );
});

// Checks that logout removes the token, user ID, and user information.
test("AUTH-07 logout clears the complete session", () => {
  withLocalStorage(
    {
      "user-token": "token",
      "user-id": "17",
      "user-info": JSON.stringify({ username: "lotem" }),
      "theme": "dark"
    },
    (values, root) => {
      assert.equal(isAuthenticated(), true);
      logout();
      assert.equal(isAuthenticated(), false);
      assert.equal(values.has("user-token"), false);
      assert.equal(values.has("user-id"), false);
      assert.equal(values.has("user-info"), false);
      assert.equal(values.get("theme"), "light");
      assert.equal(root.classList.contains("dark"), false);
      assert.equal(root.dataset.theme, "light");
    }
  );
});

// Checks that invalid browser data does not crash the navbar.
test("malformed stored user information does not crash the navbar", () => {
  withLocalStorage({ "user-info": "{broken" }, () => {
    assert.equal(getCurrentUser(), null);
  });
});

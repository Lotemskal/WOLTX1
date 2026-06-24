import test from "node:test";
import assert from "node:assert/strict";
import {
  applyTheme,
  DARK_THEME,
  getPreferredTheme,
  initializeTheme,
  LIGHT_THEME,
  resetThemeToLight
} from "../src/services/themeService.js";

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    value: (key) => values.get(key)
  };
}

function createRoot() {
  const classes = new Set();
  return {
    dataset: {},
    classList: {
      contains: (name) => classes.has(name),
      toggle(name, force) {
        if (force) classes.add(name);
        else classes.delete(name);
      }
    }
  };
}

// Checks that choosing dark mode changes the page and saves the choice.
test("THEME-01 applies and stores dark mode", () => {
  const storage = createStorage();
  const root = createRoot();

  assert.equal(applyTheme(DARK_THEME, root, storage), DARK_THEME);
  assert.equal(root.classList.contains("dark"), true);
  assert.equal(root.dataset.theme, DARK_THEME);
  assert.equal(storage.value("theme"), DARK_THEME);
});

// Checks that the user can return from dark mode to light mode.
test("THEME-02 switches back to light mode", () => {
  const storage = createStorage({ theme: DARK_THEME });
  const root = createRoot();
  applyTheme(DARK_THEME, root, storage);

  assert.equal(applyTheme(LIGHT_THEME, root, storage), LIGHT_THEME);
  assert.equal(root.classList.contains("dark"), false);
  assert.equal(root.dataset.theme, LIGHT_THEME);
  assert.equal(storage.value("theme"), LIGHT_THEME);
});

// Checks that logout and other forced resets can return the whole app to light mode.
test("THEME-05 resetThemeToLight clears dark mode", () => {
  const storage = createStorage({ theme: DARK_THEME });
  const root = createRoot();
  applyTheme(DARK_THEME, root, storage);

  assert.equal(resetThemeToLight({ storage, root }), LIGHT_THEME);
  assert.equal(root.classList.contains("dark"), false);
  assert.equal(root.dataset.theme, LIGHT_THEME);
  assert.equal(storage.value("theme"), LIGHT_THEME);
});

// Checks that the saved theme is still active after opening or refreshing the app.
test("THEME-03 restores a saved theme during app initialization", () => {
  const storage = createStorage({ theme: DARK_THEME });
  const root = createRoot();

  initializeTheme({ storage, root });

  assert.equal(root.classList.contains("dark"), true);
});

// Checks that the app always starts in light mode when the user has no saved choice.
test("THEME-04 starts in light mode by default", () => {
  const storage = createStorage();
  const root = createRoot();

  initializeTheme({ storage, root });

  assert.equal(root.classList.contains("dark"), false);
  assert.equal(root.dataset.theme, LIGHT_THEME);
  assert.equal(storage.value("theme"), LIGHT_THEME);
});

// Checks that a broken saved value does not break the app theme.
test("invalid saved values do not create an invalid UI theme", () => {
  const storage = createStorage({ theme: "blue" });
  assert.equal(getPreferredTheme(storage), LIGHT_THEME);
});

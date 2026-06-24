export const LIGHT_THEME = "light";
export const DARK_THEME = "dark";

export function getPreferredTheme(storage) {
  const savedTheme = storage.getItem("theme");
  if (savedTheme === LIGHT_THEME || savedTheme === DARK_THEME) {
    return savedTheme;
  }

  return LIGHT_THEME;
}

export function applyTheme(theme, root, storage) {
  const normalizedTheme = theme === DARK_THEME ? DARK_THEME : LIGHT_THEME;
  root.classList.toggle("dark", normalizedTheme === DARK_THEME);
  root.dataset.theme = normalizedTheme;
  storage.setItem("theme", normalizedTheme);
  return normalizedTheme;
}

export function initializeTheme({
  storage = window.localStorage,
  root = document.documentElement
} = {}) {
  return applyTheme(getPreferredTheme(storage), root, storage);
}

export function resetThemeToLight(options = {}) {
  const storage = options.storage ?? globalThis.localStorage;
  const root = options.root ?? globalThis.document?.documentElement;
  return applyTheme(LIGHT_THEME, root, storage);
}

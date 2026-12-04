export const themeStorageKey = "iadonto-theme";
export const themeChangeEvent = "iadonto:theme";

// This runs in the head before the first paint.
export const themeBootstrap = `try {
  if (localStorage.getItem("${themeStorageKey}") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {}`;

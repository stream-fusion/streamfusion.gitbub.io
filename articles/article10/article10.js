// Article 10 - follows the home page theme automatically.
// Home page script.js uses localStorage key "theme" and html.dark/html.light.
(() => {
  "use strict";

  const THEME_KEY = "theme";
  const root = document.documentElement;

  function applyHomePageTheme(theme) {
    const selectedTheme = theme === "light" ? "light" : "dark";

    root.classList.toggle("dark", selectedTheme === "dark");
    root.classList.toggle("light", selectedTheme === "light");
  }

  // Apply the current home-page theme when this article tab loads.
  try {
    applyHomePageTheme(localStorage.getItem(THEME_KEY) || "dark");
  } catch (error) {
    applyHomePageTheme("dark");
    console.warn("Unable to read StreamFusion theme preference.", error);
  }

  // When the home page changes theme, the browser sends a storage event
  // to this other tab. No article-page theme toggle is needed.
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY) {
      applyHomePageTheme(event.newValue);
    }
  });

  console.info("StreamFusion article 10 loaded with shared home-page theme.");
})();

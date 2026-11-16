(() => {
  "use strict";

  const THEME_KEY = "streamfusion-theme";
  const root = document.documentElement;

  function applyTheme(theme, save = false) {
    const isDark = theme === "dark";

    // Match your existing CSS selectors
    root.classList.toggle("dark", isDark);
    root.classList.toggle("light-theme", !isDark);

    root.setAttribute("data-theme", theme);

    if (save) {
      localStorage.setItem(THEME_KEY, theme);
    }
  }

  // Load saved theme whenever a page opens
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);

  // Expose function for the existing Home Page toggle
  window.setStreamFusionTheme = function (theme) {
    applyTheme(theme, true);
  };

  // Update this tab if theme changes in another tab
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY && event.newValue) {
      applyTheme(event.newValue);
    }
  });
})();

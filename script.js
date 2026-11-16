// =====================================================
// STREAMFUSION GLOBAL THEME + SECTION REVEAL
// Safe if script.js is accidentally included more than once.
// =====================================================

(function () {
  "use strict";

  if (window.__streamFusionBaseScriptInitialized) return;
  window.__streamFusionBaseScriptInitialized = true;

  // Tailwind CDN configuration
  window.tailwind = window.tailwind || {};
  window.tailwind.config = Object.assign({}, window.tailwind.config, {
    darkMode: "class",
  });

  const html = document.documentElement;
  const THEME_KEY = "theme";

  function readSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (error) {
      console.warn("Theme preference could not be read:", error);
      return null;
    }
  }

  function applyTheme(theme, persist = false) {
    const isDark = theme === "dark";

    html.classList.toggle("dark", isDark);
    html.classList.toggle("light", !isDark);

    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
      } catch (error) {
        console.warn("Theme preference could not be saved:", error);
      }
    }

    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = isDark ? "☀️" : "🌙";
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode",
      );
      button.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode",
      );
    }
  }

  // Default theme: dark
  applyTheme(readSavedTheme() || "dark");

  // Public function in case another UI component needs to change theme.
  window.setAppTheme = function (theme) {
    applyTheme(theme === "light" ? "light" : "dark", true);
  };

  // Bind toggle after DOM is available.
  function bindThemeToggle() {
    const button = document.getElementById("theme-toggle");
    if (!button || button.dataset.themeBound === "true") return;

    button.dataset.themeBound = "true";
    applyTheme(readSavedTheme() || "dark");

    button.addEventListener("click", function () {
      const nextTheme = html.classList.contains("dark") ? "light" : "dark";
      applyTheme(nextTheme, true);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindThemeToggle, {
      once: true,
    });
  } else {
    bindThemeToggle();
  }

  // A theme changed in another tab is reflected in this tab.
  window.addEventListener("storage", function (event) {
    if (event.key === THEME_KEY && event.newValue) {
      applyTheme(event.newValue);
    }
  });

  // Section fade-in effect
  function revealOnScroll() {
    document.querySelectorAll(".fade-section").forEach(function (element) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
        element.classList.add("is-visible");
      }
    });
  }

  document.addEventListener("scroll", revealOnScroll, { passive: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", revealOnScroll, {
      once: true,
    });
  } else {
    revealOnScroll();
  }
})();

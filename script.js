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

  function applyTheme(theme, persist = false) {
    const isDark = theme === "dark";

    html.classList.toggle("dark", isDark);
    html.classList.toggle("light", !isDark);

    if (persist) {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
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
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");

  // Public function in case another UI component needs to change theme.
  window.setAppTheme = function (theme) {
    applyTheme(theme === "light" ? "light" : "dark", true);
  };

  // Bind toggle after DOM is available.
  function bindThemeToggle() {
    const button = document.getElementById("theme-toggle");
    if (!button || button.dataset.themeBound === "true") return;

    button.dataset.themeBound = "true";
    applyTheme(localStorage.getItem(THEME_KEY) || "dark");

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

/* =====================================================
   STREAMFUSION - WHAT'S NEW ANNOUNCEMENT PANEL
   HTML + CSS + VANILLA JAVASCRIPT

   Static Data:
   10 Announcements
   8 NEW + 2 OLD
   Images + MP4 Videos
===================================================== */

(() => {
  "use strict";

  if (window.__streamFusionAnnouncementInitialized) return;
  window.__streamFusionAnnouncementInitialized = true;

  /* =========================================
       1. STATIC ANNOUNCEMENT DATA
    ========================================= */

  const announcements = [
    {
      id: "ann-001",
      title: "Introducing Split View Editor",
      description:
        "Work on multiple files side-by-side with the new split view editor. Drag any file tab to split your workspace and compare code in real-time.",

      category: "New Features",
      version: "v2.4.0",
      publishedDate: "2026-07-01",
      isNew: true,
      icon: "layout",

      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
      mediaAlt: "Modern developer workspace",
    },

    {
      id: "ann-002",
      title: "Dark Mode Performance Improvements",
      description:
        "Reduced memory usage by 30% in dark mode with an optimized rendering pipeline and faster theme switching.",

      category: "Performance",
      version: "v2.4.0",
      publishedDate: "2026-06-28",
      isNew: true,
      icon: "cpu",

      mediaType: "video",
      mediaUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      mediaPoster:
        "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
    },

    {
      id: "ann-003",
      title: "Enhanced Search with Regex Support",
      description:
        "Powerful search now supports regular expressions, case-sensitive matching, and whole-word filtering across all project files.",

      category: "Improvements",
      version: "v2.3.2",
      publishedDate: "2026-06-25",
      isNew: true,
      icon: "search",

      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200",
      mediaAlt: "Code editor workspace",
    },

    {
      id: "ann-004",
      title: "New UI Component Library",
      description:
        "Access over 50 pre-built UI components including buttons, modals, dropdowns, and form elements with consistent styling.",

      category: "UI Updates",
      version: "v2.3.1",
      publishedDate: "2026-06-22",
      isNew: true,
      icon: "palette",

      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200",
      mediaAlt: "UI design workspace",
    },

    {
      id: "ann-005",
      title: "Critical Security Patch",
      description:
        "Fixed a vulnerability in the authentication module and improved security protections for user accounts.",

      category: "Bug Fixes",
      version: "v2.3.0",
      publishedDate: "2026-06-20",
      isNew: true,
      icon: "shield-alert",

      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200",
      mediaAlt: "Cyber security",
    },

    {
      id: "ann-006",
      title: "Keyboard Shortcut Customization",
      description:
        "Fully customizable keyboard shortcuts for all editor actions. Import and export your keymap settings across devices.",

      category: "New Features",
      version: "v2.3.0",
      publishedDate: "2026-06-20",
      isNew: true,
      icon: "keyboard",

      mediaType: "video",
      mediaUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      mediaPoster:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",
    },

    {
      id: "ann-007",
      title: "Integrated Terminal Improvements",
      description:
        "Better terminal performance with shell integration, copy and paste support, and custom color schemes.",

      category: "Improvements",
      version: "v2.2.1",
      publishedDate: "2026-06-15",
      isNew: true,
      icon: "terminal",

      mediaType: null,
      mediaUrl: null,
    },

    {
      id: "ann-008",
      title: "Git Blame Annotations",
      description:
        "See who changed each line of code directly in the editor with inline Git blame annotations.",

      category: "New Features",
      version: "v2.2.0",
      publishedDate: "2026-06-10",
      isNew: true,
      icon: "git-branch",

      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200",
      mediaAlt: "Software development workflow",
    },

    {
      id: "ann-009",
      title: "Project Explorer Redesign",
      description:
        "Simplified file navigation with collapsible folders, improved search, and drag-and-drop file organization.",

      category: "UI Updates",
      version: "v2.1.0",
      publishedDate: "2026-05-05",
      isNew: false,
      icon: "folder-tree",

      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200",
      mediaAlt: "Team collaboration",
    },

    {
      id: "ann-010",
      title: "Extension Marketplace",
      description:
        "Browse and install community extensions directly from the editor. Thousands of plugins are available.",

      category: "New Features",
      version: "v2.0.0",
      publishedDate: "2026-04-01",
      isNew: false,
      icon: "plug",

      mediaType: null,
      mediaUrl: null,
    },
  ];

  /* =========================================
       2. STATE
    ========================================= */

  const state = {
    filter: "all",
    selectedId: null,
  };

  /* =========================================
       3. DOM ELEMENTS
    ========================================= */

  const getElement = (id) => document.getElementById(id);

  const els = {
    section: getElement("announcements"),

    list: getElement("announcement-list"),
    empty: getElement("announcement-empty"),
    newCount: getElement("announcement-new-count"),

    filterAll: getElement("announcement-panel-filter-all"),
    filterNew: getElement("announcement-panel-filter-new"),
    filterOld: getElement("announcement-panel-filter-old"),

    panelClose: getElement("announcement-panel-close"),

    overlay: getElement("announcement-detail-overlay"),

    detailClose: getElement("announcement-detail-close"),
    detailCloseBtn: getElement("announcement-detail-close-btn"),

    detailCategory: getElement("detail-category-badge"),
    detailStatus: getElement("detail-status-badge"),
    detailVersion: getElement("detail-version"),
    detailTitle: getElement("detail-title"),
    detailDate: getElement("detail-date"),
    detailDescription: getElement("detail-description"),
    detailMedia: getElement("detail-media-container"),
  };

  /* =========================================
       4. HELPERS
    ========================================= */

  const escapeHtml = (value) => {
    return String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
      return "—";
    }

    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getAnnouncementDetailUrl = (id) => {
    const value = String(id ?? "").trim();

    if (!value) {
      return "";
    }

    const detailUrl = new URL("announcement-detail.html", document.baseURI);

    detailUrl.searchParams.set("id", value);

    return detailUrl.href;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      "New Features": "sparkles",
      Improvements: "trending-up",
      "UI Updates": "layout",
      "Bug Fixes": "bug",
      Performance: "zap",
    };

    return icons[category] || "bell";
  };

  const refreshIcons = () => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  /* =========================================
       5. FILTER ANNOUNCEMENTS
    ========================================= */

  const getFilteredAnnouncements = () => {
    if (state.filter === "new") {
      return announcements.filter((item) => item.isNew);
    }

    if (state.filter === "old") {
      return announcements.filter((item) => !item.isNew);
    }

    return announcements;
  };

  /* =========================================
       6. UPDATE NEW COUNT
    ========================================= */

  const updateNewCount = () => {
    const count = announcements.filter((item) => item.isNew).length;

    const countText = els.newCount?.querySelector("span");

    if (countText) {
      countText.textContent = `${count} New`;
    }
  };

  /* =========================================
       7. MEDIA HTML GENERATOR
    ========================================= */

  const getAnnouncementMediaHtml = (ann) => {
    if (!ann.mediaType || !ann.mediaUrl) {
      return "";
    }

    if (ann.mediaType === "image") {
      return `
                <div class="announcement-media">

                    <img
                        src="${escapeHtml(ann.mediaUrl)}"
                        alt="${escapeHtml(ann.mediaAlt || ann.title)}"
                        class="announcement-media-image"
                        loading="lazy"
                    />

                </div>
            `;
    }

    if (ann.mediaType === "video") {
      return `
                <div class="announcement-media">

                    <video
                        class="announcement-media-video"
                        controls
                        preload="metadata"
                        playsinline
                        ${
                          ann.mediaPoster
                            ? `poster="${escapeHtml(ann.mediaPoster)}"`
                            : ""
                        }
                    >

                        <source
                            src="${escapeHtml(ann.mediaUrl)}"
                            type="video/mp4"
                        />

                        Your browser does not support HTML video.

                    </video>

                </div>
            `;
    }

    return "";
  };

  /* =========================================
       8. RENDER ANNOUNCEMENT LIST
    ========================================= */

  const renderAnnouncementList = () => {
    if (!els.list || !els.empty) {
      console.warn("Announcement HTML not found.");
      return;
    }

    const filtered = getFilteredAnnouncements();

    els.list.innerHTML = "";

    if (filtered.length === 0) {
      els.empty.style.display = "flex";

      refreshIcons();

      return;
    }

    els.empty.style.display = "none";

    filtered.forEach((ann) => {
      const item = document.createElement("article");

      item.className = "announcement-item";

      const iconName = getCategoryIcon(ann.category);

      const statusClass = ann.isNew
        ? "announcement-item-badge-new"
        : "announcement-item-badge-old";

      const statusText = ann.isNew ? "NEW" : "OLD";

      item.innerHTML = `

                <div class="announcement-item-icon">

                    <i data-lucide="${iconName}"></i>

                </div>


                <div class="announcement-item-content">

                    <div class="announcement-item-header">

                        <span class="announcement-item-badge ${statusClass}">
                            ${statusText}
                        </span>

                        <span class="announcement-item-category">
                            ${escapeHtml(ann.category)}
                        </span>

                    </div>


                    <h3 class="announcement-item-title">
                        ${escapeHtml(ann.title)}
                    </h3>


                    ${getAnnouncementMediaHtml(ann)}


                    <p class="announcement-item-description">
                        ${escapeHtml(ann.description)}
                    </p>


                    <div class="announcement-item-meta">

                        <span class="announcement-item-version">
                            ${escapeHtml(ann.version)}
                        </span>

                        <span>•</span>

                        <span class="announcement-item-date">
                            ${formatDate(ann.publishedDate)}
                        </span>


                       <a
    class="read-more"
    href="${escapeHtml(getAnnouncementDetailUrl(ann.id))}"
>
    Read More →
</a>

                    </div>

                </div>

            `;

      /* Image Error Handling */

      const images = item.querySelectorAll("img");

      images.forEach((img) => {
        img.addEventListener(
          "error",
          () => {
            img.style.display = "none";
          },
          { once: true },
        );
      });

      els.list.appendChild(item);
    });

    refreshIcons();
  };

  /* =========================================
       9. ACTIVE FILTER
    ========================================= */

  const setActiveFilter = (filter) => {
    state.filter = filter;

    const buttons = [els.filterAll, els.filterNew, els.filterOld];

    buttons.forEach((button) => {
      if (!button) return;

      button.classList.remove("announcement-filter-active");
    });

    const activeButton = {
      all: els.filterAll,
      new: els.filterNew,
      old: els.filterOld,
    }[filter];

    activeButton?.classList.add("announcement-filter-active");

    renderAnnouncementList();
  };

  /* =========================================
       10. DETAIL MEDIA RENDERING
    ========================================= */

  const renderDetailMedia = (ann) => {
    if (!els.detailMedia) return;

    els.detailMedia.innerHTML = "";

    els.detailMedia.style.display = "none";

    if (!ann.mediaType || !ann.mediaUrl) {
      return;
    }

    if (ann.mediaType === "image") {
      const image = document.createElement("img");

      image.className = "announcement-detail-image";

      image.src = ann.mediaUrl;

      image.alt = ann.mediaAlt || ann.title;

      image.loading = "eager";

      image.addEventListener(
        "error",
        () => {
          els.detailMedia.style.display = "none";
        },
        { once: true },
      );

      els.detailMedia.appendChild(image);

      els.detailMedia.style.display = "block";
    }

    if (ann.mediaType === "video") {
      const video = document.createElement("video");

      video.className = "announcement-detail-video";

      video.controls = true;

      video.preload = "metadata";

      video.playsInline = true;

      if (ann.mediaPoster) {
        video.poster = ann.mediaPoster;
      }

      const source = document.createElement("source");

      source.src = ann.mediaUrl;

      source.type = "video/mp4";

      video.appendChild(source);

      video.addEventListener(
        "error",
        () => {
          els.detailMedia.innerHTML =
            '<p class="announcement-media-error">Unable to load this video.</p>';
        },
        { once: true },
      );

      els.detailMedia.appendChild(video);

      els.detailMedia.style.display = "block";
    }
  };

  /* =========================================
       11. OPEN DETAIL MODAL
    ========================================= */

  const openAnnouncementDetail = (id) => {
    const ann = announcements.find((item) => item.id === id);

    if (!ann || !els.overlay) return;

    state.selectedId = id;

    els.detailCategory.textContent = ann.category;

    els.detailVersion.textContent = ann.version;

    els.detailTitle.textContent = ann.title;

    els.detailDate.textContent = formatDate(ann.publishedDate);

    els.detailDescription.textContent = ann.description;

    /* Status */

    els.detailStatus.textContent = ann.isNew ? "NEW" : "OLD";

    els.detailStatus.className = `announcement-item-badge ${
      ann.isNew ? "announcement-item-badge-new" : "announcement-item-badge-old"
    }`;

    /* Media */

    renderDetailMedia(ann);

    /* Show Modal */

    els.overlay.classList.remove("hidden");

    els.overlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    refreshIcons();
  };

  /* =========================================
       12. CLOSE DETAIL MODAL
    ========================================= */

  const closeAnnouncementDetail = () => {
    if (!els.overlay) return;

    /* Stop Video */

    const video = els.detailMedia?.querySelector("video");

    if (video) {
      video.pause();

      video.removeAttribute("src");

      video.querySelectorAll("source").forEach((source) => {
        source.removeAttribute("src");
      });

      video.load();
    }

    /* Remove Media */

    if (els.detailMedia) {
      els.detailMedia.innerHTML = "";

      els.detailMedia.style.display = "none";
    }

    /* Hide Modal */

    els.overlay.classList.add("hidden");

    els.overlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    state.selectedId = null;
  };

  /* =========================================
       13. FILTER EVENTS
    ========================================= */

  els.filterAll?.addEventListener("click", () => {
    setActiveFilter("all");
  });

  els.filterNew?.addEventListener("click", () => {
    setActiveFilter("new");
  });

  els.filterOld?.addEventListener("click", () => {
    setActiveFilter("old");
  });

  /* =========================================
       14. MODAL CLOSE EVENTS
    ========================================= */

  els.detailClose?.addEventListener("click", closeAnnouncementDetail);

  els.detailCloseBtn?.addEventListener("click", closeAnnouncementDetail);

  els.overlay?.addEventListener("click", (event) => {
    if (
      event.target === els.overlay ||
      event.target.classList.contains("announcement-detail-overlay-bg")
    ) {
      closeAnnouncementDetail();
    }
  });

  /* ESC Key */

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      els.overlay &&
      !els.overlay.classList.contains("hidden")
    ) {
      closeAnnouncementDetail();
    }
  });

  /* =========================================
       15. PANEL CLOSE
    ========================================= */

  els.panelClose?.addEventListener("click", () => {
    if (els.section) {
      els.section.hidden = true;
    }
  });

  /* =========================================
       16. HEADER NAVIGATION
    ========================================= */

  document.addEventListener("click", (event) => {
    const link = event.target.closest(
      'a[href="#announcements"], [data-target="#announcements"]',
    );

    if (!link || !els.section) return;

    event.preventDefault();

    els.section.hidden = false;

    els.section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });

  /* =========================================
       17. STANDALONE ANNOUNCEMENTS LIST PAGE
       Supports announcements.html IDs:
       announcementList, announcementSearch,
       allCount, newCount, oldCount, emptyState
    ========================================= */

  const renderStandaloneAnnouncementList = () => {
    const list = getElement("announcementList");
    const search = getElement("announcementSearch");
    const empty = getElement("emptyState");

    if (!list) return false;

    let activeFilter = "all";

    const filterButtons = document.querySelectorAll(".filter-btn");

    const allCount = getElement("allCount");
    const newCount = getElement("newCount");
    const oldCount = getElement("oldCount");

    if (allCount) allCount.textContent = announcements.length;
    if (newCount)
      newCount.textContent = announcements.filter((item) => item.isNew).length;
    if (oldCount)
      oldCount.textContent = announcements.filter((item) => !item.isNew).length;

    const render = () => {
      const term = (search?.value || "").trim().toLowerCase();

      const filtered = announcements.filter((item) => {
        const matchesFilter =
          activeFilter === "all" ||
          (activeFilter === "new" && item.isNew) ||
          (activeFilter === "old" && !item.isNew);

        const matchesSearch =
          item.title.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term);

        return matchesFilter && matchesSearch;
      });

      list.innerHTML = filtered
        .map(
          (ann) => `
        <article class="announcement-card">
          ${getAnnouncementMediaHtml(ann)}
          <div class="announcement-card-body">
            <div class="announcement-meta">
              <span class="announcement-status ${ann.isNew ? "status-new" : "status-old"}">
                ${ann.isNew ? "NEW" : "OLD"}
              </span>
              <span class="announcement-date">${formatDate(ann.publishedDate)}</span>
            </div>
            <h2>${escapeHtml(ann.title)}</h2>
            <p>${escapeHtml(ann.description)}</p>
            <a
           href="${escapeHtml(getAnnouncementDetailUrl(ann.id))}"
              class="read-more"
            >
              Read More →
            </a>
          </div>
        </article>
      `,
        )
        .join("");

      if (empty) empty.classList.toggle("hidden", filtered.length > 0);
      refreshIcons();
    };

    filterButtons.forEach((button) => {
      if (button.dataset.bound === "true") return;
      button.dataset.bound = "true";

      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";

        filterButtons.forEach((candidate) => {
          candidate.classList.toggle("active", candidate === button);
        });

        render();
      });
    });

    if (search && search.dataset.bound !== "true") {
      search.dataset.bound = "true";
      search.addEventListener("input", render);
    }

    render();
    return true;
  };

  /* =========================================
       18. STANDALONE ANNOUNCEMENT DETAIL PAGE
       Supports announcement-detail.html ID:
       announcementDetail
    ========================================= */

  const renderStandaloneAnnouncementDetail = () => {
    const detail = getElement("announcementDetail");
    if (!detail) return false;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const ann = announcements.find((item) => item.id === id);

    if (!ann) {
      detail.innerHTML = `
        <div class="empty-state">
          <h2>Announcement not found</h2>
          <p>The announcement you are looking for does not exist.</p>
          <a class="read-more" href="announcements.html">Back to Announcements</a>
        </div>
      `;
      document.title = "Announcement Not Found | StreamFusion";
      return true;
    }

    document.title = `${ann.title} | StreamFusion`;

    const mediaMarkup = getAnnouncementMediaHtml(ann).replace(
      "announcement-media",
      "detail-media",
    );

    detail.innerHTML = `
      <div class="announcement-meta">
        <span class="announcement-status ${ann.isNew ? "status-new" : "status-old"}">
          ${ann.isNew ? "NEW" : "OLD"}
        </span>
        <span class="detail-date">${formatDate(ann.publishedDate)}</span>
      </div>

      <div class="detail-category">${escapeHtml(ann.category)}</div>
      <h1>${escapeHtml(ann.title)}</h1>
      <div class="detail-version">${escapeHtml(ann.version)}</div>

      ${mediaMarkup}

      <div class="detail-description">${escapeHtml(ann.description)}</div>
    `;

    const media = detail.querySelectorAll("img");
    media.forEach((image) => {
      image.addEventListener(
        "error",
        () => {
          image.style.display = "none";
        },
        { once: true },
      );
    });

    refreshIcons();
    return true;
  };

  /* =========================================
       19. INITIALIZE
    ========================================= */

  const initializeAnnouncementPanel = () => {
    // Detail page first
    if (renderStandaloneAnnouncementDetail()) return;

    // Standalone list page
    if (renderStandaloneAnnouncementList()) return;

    // Original home-page What's New panel
    if (!els.section || !els.list) {
      // This is expected on pages that do not contain announcements.
      return;
    }

    updateNewCount();
    setActiveFilter("all");
    refreshIcons();

    console.log("StreamFusion Announcement Panel initialized.");
    console.log(
      "Total:",
      announcements.length,
      "| New:",
      announcements.filter((item) => item.isNew).length,
      "| Old:",
      announcements.filter((item) => !item.isNew).length,
    );
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAnnouncementPanel, {
      once: true,
    });
  } else {
    initializeAnnouncementPanel();
  }
})();

// =====================================================
// STREAMFUSION ANNOUNCEMENTS
// Each announcement opens its own HTML article page in a new tab.
// Existing UI classes, filters, search and theme are preserved.
// =====================================================

(() => {
  "use strict";

  const announcements = [
    {
      articleUrl: "./articles/article1/article1.html",
      title: "Welcome to StreamFusion",
      description:
        "Introducing the new StreamFusion experience with a modern interface, improved performance and a better workflow.",
      date: "2026-11-07",
      status: "new",
      category: "Release",
    },
    {
      articleUrl: "./articles/article2/article2.html",
      title: "Dashboard UI Improvements",
      description:
        "We have improved the dashboard layout with better spacing, modern cards and improved navigation.",
      date: "2026-11-06",
      status: "new",
      category: "Improvements",
    },
    {
      articleUrl: "./articles/article3/article3.html",
      title: "Performance Optimization",
      description:
        "Application performance has been optimized to provide a faster and smoother user experience.",
      date: "2026-11-05",
      status: "new",
      category: "Performance",
    },
    {
      articleUrl: "./articles/article4/article4.html",
      title: "New Notification Experience",
      description:
        "Stay informed with the improved notification experience and clear announcement updates.",
      date: "2026-11-04",
      status: "new",
      category: "New feature",
    },
    {
      articleUrl: "./articles/article5/article5.html",
      title: "Security Enhancements",
      description:
        "Additional security improvements have been introduced to strengthen application protection.",
      date: "2026-11-03",
      status: "new",
      category: "Security",
    },
    {
      articleUrl: "./articles/article6/article6.html",
      title: "New User Experience",
      description:
        "The user experience has been refined with improved navigation and a more consistent interface.",
      date: "2026-11-02",
      status: "new",
      category: "Improvements",
    },
    {
      articleUrl: "./articles/article7/article7.html",
      title: "Analytics Improvements",
      description:
        "Analytics sections now provide a cleaner presentation of important information.",
      date: "2026-11-01",
      status: "new",
      category: "Improvements",
    },
    {
      articleUrl: "./articles/article8/article8.html",
      title: "System Updates",
      description:
        "Latest system updates are available with improvements to stability and usability.",
      date: "2026-10-31",
      status: "new",
      category: "Maintenance",
    },
    {
      articleUrl: "./articles/article9/article9.html",
      title: "Previous Dashboard Release",
      description:
        "This release introduced the earlier dashboard experience and initial analytics layout.",
      date: "2026-10-20",
      status: "old",
      category: "Release",
    },
    {
      articleUrl: "./articles/article10/article10.html",
      title: "Initial StreamFusion Release",
      description:
        "The initial StreamFusion release introduced the core application experience.",
      date: "2026-10-10",
      status: "old",
      category: "Release",
    },
  ];

  // Escape dynamic text before inserting it into HTML.
  const escapeHtml = (value = "") => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return String(value).replace(
      /[&<>"']/g,
      (character) => entities[character],
    );
  };

  // Validate article paths: ./articles/articleN/articleN.html
  const getArticleUrl = (item) => {
    const value = String(item?.articleUrl || "").trim();
    const match = value.match(/^\.\/articles\/article(\d+)\/article\1\.html$/);

    if (!match) {
      console.error("Invalid article URL:", value);
      return "";
    }

    try {
      const url = new URL(value, window.location.href);

      if (url.origin !== window.location.origin) {
        console.error("Article URL must belong to this website:", value);
        return "";
      }

      return url.href;
    } catch (error) {
      console.error("Unable to resolve article URL:", value, error);
      return "";
    }
  };

  // Format announcement date.
  const formatDateParts = (date) => {
    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
      return { day: "", month: "" };
    }

    return {
      day: parsed.toLocaleDateString("en-IN", { day: "2-digit" }),
      month: parsed.toLocaleDateString("en-IN", { month: "short" }),
    };
  };

  // Required HTML elements.
  const listElement = document.getElementById("announcementList");

  if (!listElement) {
    console.error(
      'Announcement list element "#announcementList" was not found.',
    );
    return;
  }

  let activeFilter = "all";

  const searchInput = document.getElementById("announcementSearch");
  const emptyState = document.getElementById("emptyState");
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const allCount = document.getElementById("allCount");
  const newCount = document.getElementById("newCount");
  const oldCount = document.getElementById("oldCount");
  const resultsCount = document.getElementById("resultsCount");
  const resetButton = document.getElementById("resetFilters");

  if (
    !searchInput ||
    !emptyState ||
    !allCount ||
    !newCount ||
    !oldCount ||
    !resultsCount
  ) {
    console.error("Announcement list: Required HTML elements are missing.");
    return;
  }

  // Update counters.
  allCount.textContent = announcements.length;

  newCount.textContent = announcements.filter(
    (item) => item.status === "new",
  ).length;

  oldCount.textContent = announcements.filter(
    (item) => item.status === "old",
  ).length;

  // Render announcements.
  const renderAnnouncements = () => {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const filtered = announcements.filter((item) => {
      const matchesFilter =
        activeFilter === "all" || item.status === activeFilter;

      const searchable =
        `${item.title} ${item.description} ${item.category}`.toLowerCase();

      return matchesFilter && searchable.includes(searchTerm);
    });

    listElement.innerHTML = filtered
      .map((item) => {
        const articleUrl = getArticleUrl(item);
        const { day, month } = formatDateParts(item.date);

        const statusMarkup =
          item.status === "new"
            ? `<span class="new-indicator"><span></span> NEW</span>`
            : `<span class="older-label">OLDER UPDATE</span>`;

        const articleLinkMarkup = articleUrl
          ? `
              <a
                class="read-more"
                href="${escapeHtml(articleUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                More Info
                <span aria-hidden="true">→</span>
              </a>
            `
          : `
              <span class="read-more is-disabled" aria-disabled="true">
                Article unavailable
              </span>
            `;

        return `
          <article class="announcement-item">
            <div class="item-date">
              <span class="date-day">${escapeHtml(day)}</span>
              <span class="date-month">${escapeHtml(month)}</span>
            </div>

            <div class="item-main">
              <div class="item-meta">
                <span class="category-label">
                  ${escapeHtml(item.category || "Update")}
                </span>
                ${statusMarkup}
              </div>

              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
              ${articleLinkMarkup}
            </div>
          </article>
        `;
      })
      .join("");

    emptyState.hidden = filtered.length !== 0;

    resultsCount.textContent = `${filtered.length} ${
      filtered.length === 1 ? "update" : "updates"
    }`;
  };

  // Filter buttons.
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";

      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });

      renderAnnouncements();
    });
  });

  // Search.
  searchInput.addEventListener("input", renderAnnouncements);

  // Reset filters.
  resetButton?.addEventListener("click", () => {
    searchInput.value = "";
    activeFilter = "all";

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === "all";
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    renderAnnouncements();
    searchInput.focus();
  });

  // Ctrl + K / Cmd + K search shortcut.
  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
    }
  });

  // Initial render.
  renderAnnouncements();

  console.info(`StreamFusion announcements loaded: ${announcements.length}`);
})();

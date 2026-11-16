// announcement.js

(() => {
  "use strict";

  // =====================================================
  // ANNOUNCEMENT DATA
  // =====================================================

  const announcements = [
    {
      id: "ann-001",
      title: "Welcome to StreamFusion",
      description:
        "Introducing the new StreamFusion experience with a modern interface, improved performance and a better workflow.",
      date: "2026-11-07",
      status: "new",
      category: "Release",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
      mediaAlt: "Modern workspace",
      links: [
        { title: "What's New", url: "https://www.facebook.com/" },
        {
          title: "Getting Started",
          url: "https://www.youtube.com/watch?v=kGxSyqKbzsc&t=4s",
        },
        {
          title: "View Documentation",
          url: "https://www.dinamalar.com/",
        },
      ],
    },
    {
      id: "ann-002",
      title: "Dashboard UI Improvements",
      description:
        "We have improved the dashboard layout with better spacing, modern cards and improved navigation.",
      date: "2026-11-06",
      status: "new",
      category: "Improvements",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
      mediaAlt: "Dashboard analytics",
      links: [
        {
          title: "Dashboard Overview",
          url: "https://www.streamfusion.com/dashboard",
        },
        {
          title: "UI Improvements",
          url: "https://www.streamfusion.com/ui-improvements",
        },
      ],
    },
    {
      id: "ann-003",
      title: "Performance Optimization",
      description:
        "Application performance has been optimized to provide a faster and smoother user experience.",
      date: "2026-11-05",
      status: "new",
      category: "Performance",
      mediaType: "video",
      mediaUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      mediaAlt: "Performance update video",
    },
    {
      id: "ann-004",
      title: "New Notification Experience",
      description:
        "Stay informed with the improved notification experience and clear announcement updates.",
      date: "2026-11-04",
      status: "new",
      category: "New feature",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=85",
      mediaAlt: "Notification update",
    },
    {
      id: "ann-005",
      title: "Security Enhancements",
      description:
        "Additional security improvements have been introduced to strengthen application protection.",
      date: "2026-11-03",
      status: "new",
      category: "Security",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",
      mediaAlt: "Security enhancements",
    },
    {
      id: "ann-006",
      title: "New User Experience",
      description:
        "The user experience has been refined with improved navigation and a more consistent interface.",
      date: "2026-11-02",
      status: "new",
      category: "Improvements",
      mediaType: "video",
      mediaUrl:
        "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      mediaAlt: "User experience video",
    },
    {
      id: "ann-007",
      title: "Analytics Improvements",
      description:
        "Analytics sections now provide a cleaner presentation of important information.",
      date: "2026-11-01",
      status: "new",
      category: "Improvements",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
      mediaAlt: "Analytics",
    },
    {
      id: "ann-008",
      title: "System Updates",
      description:
        "Latest system updates are available with improvements to stability and usability.",
      date: "2026-10-31",
      status: "new",
      category: "Maintenance",
      mediaType: null,
      mediaUrl: "",
      mediaAlt: "",
    },
    {
      id: "ann-009",
      title: "Previous Dashboard Release",
      description:
        "This release introduced the earlier dashboard experience and initial analytics layout.",
      date: "2026-10-20",
      status: "old",
      category: "Release",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=85",
      mediaAlt: "Previous dashboard",
    },
    {
      id: "ann-010",
      title: "Initial StreamFusion Release",
      description:
        "The initial StreamFusion release introduced the core application experience.",
      date: "2026-10-10",
      status: "old",
      category: "Release",
      mediaType: null,
      mediaUrl: "",
      mediaAlt: "",
    },
  ];
  // Validate announcement IDs once. IDs must be present and unique.
  const seenAnnouncementIds = new Set();
  announcements.forEach((item, index) => {
    const id = String(item.id ?? "").trim();
    if (!id) {
      console.error(`Announcement at index ${index} has no ID.`);
      return;
    }
    if (seenAnnouncementIds.has(id)) {
      console.error(`Duplicate announcement ID: ${id}`);
    }
    seenAnnouncementIds.add(id);
  });

  // =====================================================
  // COMMON HELPERS
  // =====================================================

  const escapeHtml = (value = "") => {
    const htmlEntities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return String(value).replace(/[&<>"']/g, (char) => htmlEntities[char]);
  };
  const safeMediaUrl = (value) => {
    try {
      if (!value) return "";

      const url = new URL(value, window.location.href);

      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch (error) {
      console.error("Invalid media URL:", value, error);
      return "";
    }
  };

  const safeExternalUrl = (value) => {
    try {
      if (!value) return "";
      const url = new URL(value, window.location.href);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch (error) {
      console.error("Invalid announcement link:", value, error);
      return "";
    }
  };

  // Render Related Links only when valid links exist.
  // This markup is used on both the list and detail pages.
  const getRelatedLinksHtml = (item) => {
    if (!Array.isArray(item.links) || item.links.length === 0) return "";

    const links = item.links
      .map((link) => {
        const url = safeExternalUrl(link?.url);
        if (!url) return "";

        return `
          <li>
            <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(link?.title || "Open link")} →
            </a>
          </li>
        `;
      })
      .filter(Boolean);

    if (links.length === 0) return "";

    return `
      <section class="announcement-related-links" aria-label="Related links">
        <h3>Related Links</h3>
        <ul>${links.join("")}</ul>
      </section>
    `;
  };

  const formatDate = (date) => {
    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
      return date || "";
    }

    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsed);
  };

  // =====================================================
  // DETAIL URL
  // =====================================================
  function getAnnouncementDetailUrl(id) {
    const announcementId = String(id ?? "").trim();

    if (!announcementId) {
      console.error("Announcement ID is missing");
      return "";
    }

    const url = new URL("./announcement-detail.html", window.location.href);

    url.searchParams.set("id", announcementId);

    console.log("Generated detail URL:", url.href);

    return url.href;
  }
  // =====================================================
  // MEDIA HTML
  // =====================================================

  const getMediaMarkup = (item, detail = false) => {
    const url = safeMediaUrl(item.mediaUrl);

    if (!url || !item.mediaType) {
      return "";
    }

    const className = detail ? "detail-media" : "announcement-media";

    const alt = escapeHtml(item.mediaAlt || item.title);

    if (item.mediaType === "video") {
      return `
        <div class="${className} media-video">
          <video
            controls
            preload="metadata"
            playsinline
            aria-label="${alt}"
          >
            <source
              src="${escapeHtml(url)}"
              type="video/mp4"
            >
            Your browser does not support video playback.
          </video>
        </div>
      `;
    }

    if (item.mediaType === "image") {
      return `
        <div class="${className}">
          <img
            src="${escapeHtml(url)}"
            alt="${alt}"
            loading="lazy"
          >
        </div>
      `;
    }

    return "";
  };

  // =====================================================
  // ANNOUNCEMENT LIST
  // =====================================================

  const listElement = document.getElementById("announcementList");

  if (listElement) {
    // Preserve the selected announcement ID when Read More is clicked.
    if (listElement.dataset.detailNavigationBound !== "true") {
      listElement.dataset.detailNavigationBound = "true";

      listElement.addEventListener("click", (event) => {
        const link = event.target.closest("a.read-more[data-announcement-id]");
        if (!link) return;

        const announcementId = link.dataset.announcementId;
        if (!announcementId) {
          console.error("Read More clicked without an announcement ID.");
          return;
        }

        event.preventDefault();

        const detailUrl = getAnnouncementDetailUrl(announcementId);
        if (!detailUrl) return;

        link.href = detailUrl;
        console.log("Read More clicked. Navigating to:", detailUrl);
        window.location.href = detailUrl;
      });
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

    // -----------------------------------------------
    // CHECK REQUIRED ELEMENTS
    // -----------------------------------------------

    if (
      !searchInput ||
      !emptyState ||
      !allCount ||
      !newCount ||
      !oldCount ||
      !resultsCount
    ) {
      console.error("Announcement list: Required HTML elements are missing.");
    } else {
      // -----------------------------------------------
      // UPDATE COUNTS
      // -----------------------------------------------

      allCount.textContent = announcements.length;

      newCount.textContent = announcements.filter(
        (item) => item.status === "new",
      ).length;

      oldCount.textContent = announcements.filter(
        (item) => item.status === "old",
      ).length;

      // -----------------------------------------------
      // RENDER ANNOUNCEMENTS
      // -----------------------------------------------

      const renderAnnouncements = () => {
        const searchTerm = searchInput.value.trim().toLowerCase();

        const filtered = announcements.filter((item) => {
          const matchesFilter =
            activeFilter === "all" || item.status === activeFilter;

          const searchable = `
            ${item.title}
            ${item.description}
            ${item.category}
          `.toLowerCase();

          const matchesSearch = searchable.includes(searchTerm);

          return matchesFilter && matchesSearch;
        });

        listElement.innerHTML = filtered
          .map((item) => {
            const detailUrl = getAnnouncementDetailUrl(item.id);

            const day = new Date(`${item.date}T00:00:00`).toLocaleDateString(
              "en-IN",
              {
                day: "2-digit",
              },
            );

            const month = new Date(`${item.date}T00:00:00`).toLocaleDateString(
              "en-IN",
              {
                month: "short",
              },
            );

            const statusMarkup =
              item.status === "new"
                ? `
                  <span class="new-indicator">
                    <span></span> NEW
                  </span>
                `
                : `
                  <span class="older-label">
                    OLDER UPDATE
                  </span>
                `;

            const thumbnailMarkup =
              item.mediaUrl && item.mediaType === "image"
                ? `
                  <a
                    class="item-thumb"
                    href="${escapeHtml(detailUrl)}"
                    aria-label="View ${escapeHtml(item.title)}"
                  >
                    ${getMediaMarkup(item)}
                  </a>
                `
                : "";

            return `
              <article class="announcement-item">

                <div class="item-date">
                  <span class="date-day">
                    ${escapeHtml(day)}
                  </span>

                  <span class="date-month">
                    ${escapeHtml(month)}
                  </span>
                </div>

                <div class="item-main">

                  <div class="item-meta">

                    <span class="category-label">
                      ${escapeHtml(item.category || "Update")}
                    </span>

                    ${statusMarkup}

                  </div>

                  <h3>
                    <a
                      href="${escapeHtml(detailUrl)}"
                    >
                      ${escapeHtml(item.title)}
                    </a>
                  </h3>

                  <p>
                    ${escapeHtml(item.description)}
                  </p>

                  ${getRelatedLinksHtml(item)}

                  <a
                    class="read-more"
                    href="${escapeHtml(detailUrl)}"
                    data-announcement-id="${escapeHtml(item.id)}"
                  >
                    Read More
                    <span aria-hidden="true">→</span>
                  </a>

                </div>

                ${thumbnailMarkup}

              </article>
            `;
          })
          .join("");

        // ---------------------------------------------
        // EMPTY STATE
        // ---------------------------------------------

        emptyState.hidden = filtered.length !== 0;

        // ---------------------------------------------
        // RESULTS COUNT
        // ---------------------------------------------

        resultsCount.textContent = `${filtered.length} ${
          filtered.length === 1 ? "update" : "updates"
        }`;
      };

      // -----------------------------------------------
      // FILTER BUTTONS
      // -----------------------------------------------

      filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
          activeFilter = button.dataset.filter || "all";

          filterButtons.forEach((btn) => {
            const active = btn === button;

            btn.classList.toggle("active", active);

            btn.setAttribute("aria-pressed", String(active));
          });

          renderAnnouncements();
        });
      });

      // -----------------------------------------------
      // SEARCH
      // -----------------------------------------------

      searchInput.addEventListener("input", renderAnnouncements);

      // -----------------------------------------------
      // RESET FILTERS
      // -----------------------------------------------

      resetButton?.addEventListener("click", () => {
        searchInput.value = "";

        activeFilter = "all";

        filterButtons.forEach((button) => {
          const active = button.dataset.filter === "all";

          button.classList.toggle("active", active);

          button.setAttribute("aria-pressed", String(active));
        });

        renderAnnouncements();

        searchInput.focus();
      });

      // -----------------------------------------------
      // KEYBOARD SHORTCUT: CMD / CTRL + K
      // -----------------------------------------------

      document.addEventListener("keydown", (event) => {
        if (
          (event.metaKey || event.ctrlKey) &&
          event.key.toLowerCase() === "k"
        ) {
          event.preventDefault();
          searchInput.focus();
        }
      });

      // Initial render
      renderAnnouncements();
    }
  }

  // =====================================================
  // ANNOUNCEMENT DETAIL PAGE
  // =====================================================

  const detailElement = document.getElementById("announcementDetail");

  if (detailElement) {
    const params = new URLSearchParams(window.location.search);
    const id = (params.get("id") || "").trim();
    console.log("Announcement detail page URL:", window.location.href);
    console.log("Announcement detail ID:", id);

    // IDs may be strings or numbers. Compare them consistently.
    const item = id
      ? announcements.find((entry) => String(entry.id).trim() === id)
      : null;

    // -----------------------------------------------
    // ANNOUNCEMENT NOT FOUND
    // -----------------------------------------------

    if (!item) {
      detailElement.innerHTML = `
        <div class="empty-state detail-empty">

          <div class="empty-icon" aria-hidden="true">
            !
          </div>

          <h2>Announcement not found</h2>

          <p>
            This update may have been removed
            or the link may be incorrect.
          </p>

          <a
            class="back-button"
            href="announcements.html"
          >
            ← Browse all updates
          </a>

        </div>
      `;

      document.title = "Announcement Not Found | StreamFusion";
    } else {
      // ---------------------------------------------
      // UPDATE PAGE TITLE
      // ---------------------------------------------

      document.title = `${item.title} | StreamFusion`;

      // ---------------------------------------------
      // DETAIL STATUS
      // ---------------------------------------------

      const statusMarkup =
        item.status === "new"
          ? `
            <span class="new-indicator">
              <span></span> NEW
            </span>
          `
          : `
            <span class="older-label">
              OLDER UPDATE
            </span>
          `;

      // ---------------------------------------------
      // DETAIL CONTENT
      // ---------------------------------------------

      detailElement.innerHTML = `
        <div class="detail-meta">

          <span class="category-label">
            ${escapeHtml(item.category || "Update")}
          </span>

          ${statusMarkup}

          <span class="detail-date">
            ${escapeHtml(formatDate(item.date))}
          </span>

        </div>

        <h1>
          ${escapeHtml(item.title)}
        </h1>

        <p class="detail-lead">
          ${escapeHtml(item.description)}
        </p>

        ${getMediaMarkup(item, true)}

        <div class="detail-body">

          <h2>About this update</h2>

          <p>
            ${escapeHtml(item.description)}
          </p>

          ${getRelatedLinksHtml(item)}

        </div>

        <div class="detail-bottom">

          <a
            class="back-button"
            href="announcements.html"
          >
            ← Back to What's New
          </a>

          <span class="detail-product-label">
            STREAMFUSION STUDIO
          </span>

        </div>
      `;
    }
  }

  // =====================================================
  // DEBUG INFORMATION
  // =====================================================

  console.info(`StreamFusion announcements loaded: ${announcements.length}`);
})();

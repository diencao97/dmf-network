/**
 * DMF NETWORK Homepage Script (app.js)
 * Handles:
 * 1. Mobile navigation drawer & scroll header styling
 * 2. Subtle scroll-reveal animations
 * 3. Campaign progress sync (strictly consistent with campaign constants)
 * 4. Admin-configured "Video tâm thư" (9:16 vertical container, no hard-coded URL, no public upload)
 * 5. Legal link adaptation between file:// and HTTP server (http://127.0.0.1:5174/legal.html)
 */

(function () {
  "use strict";

  // Campaign constants (do not alter core campaign rules)
  const CAMPAIGN_CONFIG = {
    goalVnd: 120000000,
    totalSupplyDmf: 120000,
    pricePerDmfVnd: 1000,
    minBuyDmf: 10,
    maxBuyDmfPerUser: 2000,
    admfPerDmf: 2,
    startDate: "01/01/2027",
    endDate: "01/01/2028",
    // Default initial raised VND is 0 prior to campaign start (01/01/2027);
    // can be updated cleanly from window.__DMF_CAMPAIGN_STATE__ or /api/campaign if present.
    raisedVnd: 0
  };

  // =========================================================================
  // 1. Mobile Menu & Header Scroll Behavior
  // =========================================================================
  const siteHeader = document.querySelector(".site-header");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuToggle || !mobileNavDrawer) return;
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNavDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileNavDrawer.classList.toggle("is-open", isOpen);
  }

  if (mobileMenuToggle && mobileNavDrawer) {
    mobileMenuToggle.addEventListener("click", function () {
      const currentlyExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!currentlyExpanded);
    });

    mobileNavDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!siteHeader) return;
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // =========================================================================
  // 2. Scroll Reveal Animation
  // =========================================================================
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // =========================================================================
  // 3. Campaign Progress Rendering
  // =========================================================================
  function formatVnd(amount) {
    return new Intl.NumberFormat("vi-VN").format(Math.max(0, Math.round(amount))) + " VNĐ";
  }

  function formatNumber(num) {
    return new Intl.NumberFormat("vi-VN").format(Math.max(0, Math.round(num)));
  }

  function renderCampaignProgress(raisedVndInput) {
    const rawRaised = Number(raisedVndInput);
    const validRaised = Number.isFinite(rawRaised) && rawRaised >= 0
      ? Math.min(rawRaised, CAMPAIGN_CONFIG.goalVnd)
      : 0;

    const soldDmf = Math.min(
      CAMPAIGN_CONFIG.totalSupplyDmf,
      Math.floor(validRaised / CAMPAIGN_CONFIG.pricePerDmfVnd)
    );
    const percent = CAMPAIGN_CONFIG.goalVnd > 0
      ? Math.min(100, Number(((validRaised / CAMPAIGN_CONFIG.goalVnd) * 100).toFixed(1)))
      : 0;

    const raisedEl = document.getElementById("raisedAmountText");
    const percentEl = document.getElementById("progressPercentText");
    const soldDmfEl = document.getElementById("soldDmfText");
    const progressBarEl = document.getElementById("campaignProgressBar");
    const progressFillEl = document.getElementById("campaignProgressFill");
    const transparencyProgressEl = document.getElementById("transparencyProgressText");

    if (raisedEl) raisedEl.textContent = formatVnd(validRaised);
    if (percentEl) percentEl.textContent = percent + "%";
    if (soldDmfEl) {
      soldDmfEl.textContent = formatNumber(soldDmf) + " / " + formatNumber(CAMPAIGN_CONFIG.totalSupplyDmf) + " DMF";
    }
    if (progressBarEl) {
      progressBarEl.setAttribute("aria-valuenow", String(percent));
    }
    if (progressFillEl) {
      progressFillEl.style.width = percent + "%";
    }
    if (transparencyProgressEl) {
      transparencyProgressEl.textContent =
        formatVnd(validRaised) + " / " + formatVnd(CAMPAIGN_CONFIG.goalVnd) + " (" + percent + "%)";
    }
  }

  async function initCampaignData() {
    let raisedValue = CAMPAIGN_CONFIG.raisedVnd;

    if (window.__DMF_CAMPAIGN_STATE__ && typeof window.__DMF_CAMPAIGN_STATE__.raisedVnd === "number") {
      raisedValue = window.__DMF_CAMPAIGN_STATE__.raisedVnd;
    }

    // Attempt optional internal API fetch only when served over http/https
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const res = await fetch("/api/campaign-status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.raisedVnd === "number") {
            raisedValue = data.raisedVnd;
          }
        }
      } catch (_) {
        // Keep default initial campaign state if endpoint is not active
      }
    }

    renderCampaignProgress(raisedValue);
  }

  // =========================================================================
  // 4. Admin-Controlled "Video tâm thư" (No hard-coded URL, no upload)
  // =========================================================================
  function parseYouTubeEmbedUrl(urlStr) {
    try {
      const parsed = new URL(urlStr);
      const host = parsed.hostname.replace(/^www\./, "");
      if (host === "youtu.be") {
        const id = parsed.pathname.slice(1).split("/")[0];
        return id ? "https://www.youtube.com/embed/" + encodeURIComponent(id) : null;
      }
      if (host === "youtube.com" || host === "m.youtube.com") {
        if (parsed.pathname.startsWith("/embed/")) {
          return urlStr;
        }
        if (parsed.pathname.startsWith("/shorts/")) {
          const id = parsed.pathname.split("/shorts/")[1]?.split("/")[0];
          return id ? "https://www.youtube.com/embed/" + encodeURIComponent(id) : null;
        }
        const vId = parsed.searchParams.get("v");
        if (vId) {
          return "https://www.youtube.com/embed/" + encodeURIComponent(vId);
        }
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function parseVimeoEmbedUrl(urlStr) {
    try {
      const parsed = new URL(urlStr);
      const host = parsed.hostname.replace(/^www\./, "");
      if (host === "player.vimeo.com" && parsed.pathname.includes("/video/")) {
        return urlStr;
      }
      if (host === "vimeo.com") {
        const segments = parsed.pathname.split("/").filter(Boolean);
        const videoId = segments[segments.length - 1];
        if (videoId && /^\d+$/.test(videoId)) {
          return "https://player.vimeo.com/video/" + encodeURIComponent(videoId);
        }
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function isSafeDirectVideoUrl(urlStr) {
    try {
      const parsed = new URL(urlStr);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (_) {
      return false;
    }
  }

  function renderLetterVideoConfig(config) {
    const container = document.getElementById("letterVideoContainer");
    const statusText = document.getElementById("letterVideoStatusText");
    if (!container) return;

    const isPublished = Boolean(config && config.status === "published" && config.isEnabled !== false);
    const rawUrl = config && typeof config.embedUrl === "string" ? config.embedUrl.trim() : "";

    if (!isPublished || !rawUrl) {
      container.innerHTML = "";
      const placeholder = document.createElement("div");
      placeholder.className = "video-placeholder";
      placeholder.id = "letterVideoPlaceholder";

      const icon = document.createElement("div");
      icon.className = "video-placeholder-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "▶";

      const text = document.createElement("p");
      text.className = "video-placeholder-text";
      text.id = "letterVideoStatusText";
      text.textContent = "Video tâm thư sẽ được cập nhật sớm.";

      placeholder.appendChild(icon);
      placeholder.appendChild(text);
      container.appendChild(placeholder);
      return;
    }

    const ytEmbed = parseYouTubeEmbedUrl(rawUrl);
    const vimeoEmbed = parseVimeoEmbedUrl(rawUrl);

    container.innerHTML = "";

    if (ytEmbed || vimeoEmbed) {
      const iframe = document.createElement("iframe");
      iframe.src = ytEmbed || vimeoEmbed;
      iframe.title = "Video tâm thư DMF NETWORK";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      container.appendChild(iframe);
      return;
    }

    if (isSafeDirectVideoUrl(rawUrl)) {
      const video = document.createElement("video");
      video.src = rawUrl;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      container.appendChild(video);
      return;
    }

    if (statusText) {
      statusText.textContent = "Video tâm thư sẽ được cập nhật sớm.";
    }
  }

  async function initLetterVideo() {
    // Do not hard-code any video URL; read only from Admin/API state if published
    let adminVideoConfig = null;

    if (window.__DMF_ADMIN_LETTER_VIDEO__ && typeof window.__DMF_ADMIN_LETTER_VIDEO__ === "object") {
      adminVideoConfig = window.__DMF_ADMIN_LETTER_VIDEO__;
    }

    if (!adminVideoConfig && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
      try {
        const res = await fetch("/api/admin/letter-video", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data === "object") {
            adminVideoConfig = data;
          }
        }
      } catch (_) {
        adminVideoConfig = null;
      }
    }

    renderLetterVideoConfig(adminVideoConfig);
  }

  // =========================================================================
  // 5. Legal Link Protocol Resolver (file:// vs Server http://127.0.0.1:5174)
  // =========================================================================
  function initLegalLinks() {
    const legalLinks = [
      document.getElementById("legalPolicyLink"),
      document.getElementById("footerLegalLink")
    ].filter(Boolean);

    const isFileProtocol = window.location.protocol === "file:";

    legalLinks.forEach(function (link) {
      const fileUrl = link.getAttribute("data-file-url");
      const serverUrl = link.getAttribute("data-server-url");
      if (isFileProtocol && fileUrl) {
        link.setAttribute("href", fileUrl);
      } else if (serverUrl) {
        link.setAttribute("href", serverUrl);
      }
    });
  }

  // Initialize homepage modules
  initLegalLinks();
  initCampaignData();
  initLetterVideo();
})();

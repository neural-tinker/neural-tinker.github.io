/* ==========================================================================
   Neural Tinker · Material 3 Expressive App Store Client (app.js)
   ========================================================================== */

if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

const STORE_ROOT = new URL("./", import.meta.url);

function resolveAssetUrl(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:|\/)/i.test(path)) return path;
  const resolved = new URL(path, STORE_ROOT);
  return `${resolved.pathname}${resolved.search}`;
}

function storeIconSvg(storeId, size = 14) {
  if (storeId === "ha") {
    return (
      `<svg class="store-svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
      '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z"/>' +
      '<path d="M12 21v-9.5M12 17.5l-3.2-3.5M12 16l3.2-3.2"/>' +
      '<circle cx="12" cy="9.5" r="1.5" fill="currentColor" stroke="none"/>' +
      '<circle cx="8" cy="13" r="1.5" fill="currentColor" stroke="none"/>' +
      '<circle cx="16" cy="12" r="1.5" fill="currentColor" stroke="none"/>' +
      "</svg>"
    );
  }
  if (storeId === "pwa") {
    return (
      `<svg class="store-svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
      '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/>' +
      '<path d="M4 6v9a2 2 0 0 0 2 2h6"/>' +
      '<path d="M2 17h10"/>' +
      '<rect x="15" y="10" width="6" height="10" rx="1.6"/>' +
      "</svg>"
    );
  }
  return (
    `<svg class="store-svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/>' +
    '<rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/>' +
    '<rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>' +
    '<rect x="14" y="4" width="6" height="6" rx="1.4" transform="rotate(45 17 7)"/>' +
    "</svg>"
  );
}

function haBrandSvg(size = 18) {
  return (
    `<svg class="ha-brand-icon" viewBox="0 0 240 240" width="${size}" height="${size}" fill="none" aria-hidden="true">` +
    '<path d="M240 224.762C240 233.012 233.25 239.762 225 239.762H15C6.75 239.762 0 233.012 0 224.762V134.762C0 126.512 4.77 114.993 10.61 109.153L109.39 10.3725C115.22 4.5425 124.77 4.5425 130.6 10.3725L229.39 109.162C235.22 114.992 240 126.522 240 134.772V224.762Z" fill="#F2F4F9"/>' +
    '<path d="M229.39 109.153L130.61 10.3725C124.78 4.5425 115.23 4.5425 109.4 10.3725L10.61 109.153C4.78 114.983 0 126.512 0 134.762V224.762C0 233.012 6.75 239.762 15 239.762H107.27L66.64 199.132C64.55 199.852 62.32 200.262 60 200.262C48.7 200.262 39.5 191.062 39.5 179.762C39.5 168.462 48.7 159.262 60 159.262C71.3 159.262 80.5 168.462 80.5 179.762C80.5 182.092 80.09 184.322 79.37 186.412L111 218.042V102.162C104.2 98.8225 99.5 91.8425 99.5 83.7725C99.5 72.4725 108.7 63.2725 120 63.2725C131.3 63.2725 140.5 72.4725 140.5 83.7725C140.5 91.8425 135.8 98.8225 129 102.162V183.432L160.46 151.972C159.84 150.012 159.5 147.932 159.5 145.772C159.5 134.472 168.7 125.272 180 125.272C191.3 125.272 200.5 134.472 200.5 145.772C200.5 157.072 191.3 166.272 180 166.272C177.5 166.272 175.12 165.802 172.91 164.982L129 208.892V239.772H225C233.25 239.772 240 233.022 240 224.772V134.772C240 126.522 235.23 115.002 229.39 109.162V109.153Z" fill="#18BCF2"/>' +
    "</svg>"
  );
}

const ICONS = {
  all: storeIconSvg("all", 18),
  ha: storeIconSvg("ha", 18),
  pwa: storeIconSvg("pwa", 18),
  lovelace:
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">' +
    '<path d="M3 3h8v10H3V3zm10 0h8v6h-8V3zM3 15h8v6H3v-6zm10-4h8v10h-8V11z"/>' +
    "</svg>",
  puzzle:
    '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">' +
    '<path d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5A2.5 2.5 0 0 0 10.5 1 2.5 2.5 0 0 0 8 3.5V5H4a2 2 0 0 0-2 2v3.8h1.5c1.5 0 2.7 1.2 2.7 2.7S5 16.2 3.5 16.2H2V20a2 2 0 0 0 2 2h3.8v-1.5c0-1.5 1.2-2.7 2.7-2.7s2.7 1.2 2.7 2.7V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5Z"/>' +
    "</svg>",
  gauge:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 14 15.5 9.5"/>' +
    '<path d="M20.3 18A9 9 0 1 0 3.7 18"/>' +
    '<circle cx="12" cy="14" r="1.6" fill="currentColor"/>' +
    '<path d="M7 18h10"/>' +
    "</svg>",
  cube:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' +
    '<path d="M3.3 7 12 12l8.7-5M12 22V12"/>' +
    "</svg>",
  road:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 20 9.5 4h5L20 20"/>' +
    '<path d="M12 6v2.5M12 11.5v2.5M12 17v3"/>' +
    "</svg>",
  waveform:
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4"/>' +
    "</svg>",
  play:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
    '<path d="M8 5.14v14l11-7-11-7Z"/>' +
    "</svg>",
  pause:
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">' +
    '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>' +
    "</svg>",
  external:
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M7 17 17 7M9 7h8v8"/>' +
    "</svg>",
  download:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 19h16"/>' +
    "</svg>",
  code:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>' +
    "</svg>",
  check:
    '<svg class="chip-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M20 6 9 17l-5-5"/>' +
    "</svg>",
  menuCheck:
    '<svg class="store-item-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M20 6 9 17l-5-5"/>' +
    "</svg>",
  sort:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 6h18M7 12h10M10 18h4"/>' +
    "</svg>",
  grid:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
    '<path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>' +
    "</svg>",
  list:
    '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>' +
    "</svg>",
  prev:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m15 18-6-6 6-6"/>' +
    "</svg>",
  next:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m9 18 6-6-6-6"/>' +
    "</svg>",
  share:
    '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>' +
    '<path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>' +
    "</svg>",
  close:
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
    '<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"/>' +
    "</svg>",
  star:
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">' +
    '<path d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>' +
    "</svg>",
  sparkle:
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 2 14.4 9.6 22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/>' +
    "</svg>",
  sync:
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zM12 18c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>' +
    "</svg>",
  sun: '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM4.22 5.64a1 1 0 0 1 1.42 0l1.41 1.41a1 1 0 1 1-1.41 1.42L4.22 7.05a1 1 0 0 1 0-1.41zm12.73 12.73a1 1 0 0 1 1.41 0l1.42 1.41a1 1 0 1 1-1.42 1.42l-1.41-1.42a1 1 0 0 1 0-1.41zM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm17 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM5.64 19.78a1 1 0 0 1 0-1.41l1.41-1.42a1 1 0 1 1 1.42 1.42l-1.42 1.41a1 1 0 0 1-1.41 0zM18.36 7.05a1 1 0 0 1 0-1.41l1.42-1.42a1 1 0 1 1 1.41 1.42l-1.41 1.41a1 1 0 0 1-1.42 0z"/>',
  moon: '<path d="M12.3 2a10 10 0 1 0 9.7 12.2 1 1 0 0 0-1.3-1.15A7.5 7.5 0 0 1 10.95 3.3 1 1 0 0 0 12.3 2z"/>',
};

const STORE_CONFIG = [
  {
    id: "all",
    shortLabel: "All",
    label: "All Stores",
    subtitle: "Integrations, cards & PWAs",
    href: "/",
    manifestHref: "/manifest.webmanifest",
    dataTab: "all",
    pageTitle: "Open-Source App Store",
    h1: "Open-Source App Store",
    searchPlaceholder: "Search all apps, cards & integrations…",
    searchAriaLabel: "Search all apps, cards, and integrations",
  },
  {
    id: "ha",
    shortLabel: "HA",
    label: "Home Assistant",
    subtitle: "Integrations & Lovelace cards",
    href: "/ha/",
    manifestHref: "/ha/manifest.webmanifest",
    dataTab: "ha",
    pageTitle: "Home Assistant App Store",
    h1: "Home Assistant App Store",
    searchPlaceholder: "Search apps, cards & integrations…",
    searchAriaLabel: "Search Home Assistant apps, cards, and integrations",
  },
  {
    id: "pwa",
    shortLabel: "PWA",
    label: "Web Apps & PWAs",
    subtitle: "Installable web apps & tools",
    href: "/pwa/",
    manifestHref: "/pwa/manifest.webmanifest",
    dataTab: "pwa",
    pageTitle: "Web Apps & PWAs",
    h1: "Web Apps & PWAs Store",
    searchPlaceholder: "Search web apps & PWAs…",
    searchAriaLabel: "Search web apps and PWAs",
  },
];

function detectActiveStore() {
  const host = window.location.hostname.toLowerCase();
  if (host.startsWith("ha.")) return "ha";
  if (host.startsWith("pwa.") || host.startsWith("apps.")) return "pwa";

  const seg = window.location.pathname.split("/").filter(Boolean)[0]?.toLowerCase();
  if (seg === "ha") return "ha";
  if (seg === "pwa" || seg === "apps") return "pwa";

  return "all";
}

// Curated Material You tonal hues when poster frame is dark navy
const SLUG_HUE_OVERRIDES = {
  "aether-piano": 204,
  "aether-noise": 265,
  "paper-trail": 36,
  "rest-less": 188,
  "home-chronicle": 24,
  "aisle-flow": 152,
  "prism-metrics": 42,
  "room-snap": 196,
  "endless-roadtrip": 16,
};

let activeVideoObserver = null;
let carouselCleanup = null;
let supportsDisplayTransition;

/* --------------------------------------------------------------------------
   Utilities
   -------------------------------------------------------------------------- */

function esc(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function appHue(item) {
  if (SLUG_HUE_OVERRIDES[item.slug] !== undefined) {
    return SLUG_HUE_OVERRIDES[item.slug];
  }
  return Number.isFinite(item.seedHue) ? item.seedHue : 205;
}

function formatShortDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function formatFullDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function sectionLabel(section) {
  if (section === "integration") return "Integration";
  if (section === "card") return "Dashboard Card";
  if (section === "pwa") return "Web App";
  return "Project";
}

function marketplaceUrl(owner, slug, section) {
  const category = section === "integration" ? "integration" : "plugin";
  return `https://my.home-assistant.io/redirect/marketplace_repository/?owner=${encodeURIComponent(owner)}&repository=${encodeURIComponent(slug)}&category=${category}`;
}

function releaseUrl(repoUrl, version) {
  return `${repoUrl}/releases/tag/${encodeURIComponent(version)}`;
}

function bespokeFallbackSvg(item) {
  const hay = `${item.slug} ${item.name} ${item.description}`.toLowerCase();
  if (/metric|gauge|sparkline|telemetry/.test(hay)) return ICONS.gauge;
  if (/room|floorplan|isometric|spatial/.test(hay)) return ICONS.cube;
  if (/roadtrip|road|screensaver|jeep/.test(hay)) return ICONS.road;
  if (/piano|noise|audio|sound/.test(hay)) return ICONS.waveform;
  if (item.section === "integration") return ICONS.puzzle;
  if (item.tab === "pwa") return ICONS.pwa;
  return ICONS.lovelace;
}

function renderAppIcon(item, sizeClass = "") {
  const iconSrc = resolveAssetUrl(item.iconUrl);
  const cls = ["app-icon", sizeClass, iconSrc ? "has-img" : ""].filter(Boolean).join(" ");
  if (iconSrc) {
    return `<span class="${cls}" data-app-icon="${esc(item.slug)}"><img src="${esc(iconSrc)}" alt="" loading="lazy"></span>`;
  }
  return `<span class="${cls}" data-app-icon="${esc(item.slug)}">${bespokeFallbackSvg(item)}</span>`;
}

function sortItems(list, mode) {
  const copy = [...list];
  if (mode === "az") {
    return copy.sort((a, b) =>
      (a.name || "").localeCompare(b.name || "", undefined, { numeric: true, sensitivity: "base" })
    );
  }
  return copy.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
}

/* --------------------------------------------------------------------------
   Theme Toggle (Modern Web Guidance Two-State System-Aware Override)
   -------------------------------------------------------------------------- */

function initTheme() {
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const metaTheme = document.getElementById("meta-theme-color");
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = document.getElementById("theme-icon");
  const mql = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredOverride() {
    try {
      const val = localStorage.getItem("color-scheme");
      return val === "light" || val === "dark" ? val : null;
    } catch {
      return null;
    }
  }

  function syncThemeUI() {
    const stored = getStoredOverride();
    metaScheme.content = stored || "light dark";
    const isDark = stored ? stored === "dark" : mql.matches;
    document.documentElement.dataset.resolvedTheme = isDark ? "dark" : "light";
    if (metaTheme) metaTheme.content = isDark ? "#0e1318" : "#f5f8fc";
    iconEl.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    const label = isDark ? "Switch to light theme" : "Switch to dark theme";
    toggleBtn.setAttribute("aria-label", label);
    toggleBtn.setAttribute("title", label);
  }

  toggleBtn.addEventListener("click", () => {
    const stored = getStoredOverride();
    const currentlyDark = stored ? stored === "dark" : mql.matches;
    const target = currentlyDark ? "light" : "dark";
    const systemScheme = mql.matches ? "dark" : "light";

    try {
      if (target === systemScheme) {
        localStorage.removeItem("color-scheme");
      } else {
        localStorage.setItem("color-scheme", target);
      }
    } catch {}

    syncThemeUI();
  });

  mql.addEventListener("change", syncThemeUI);
  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") syncThemeUI();
  });

  syncThemeUI();
}

/* --------------------------------------------------------------------------
   On-Scroll Tonal App Bar Elevation
   -------------------------------------------------------------------------- */

function initScrollElevation() {
  const sentinel = document.getElementById("scroll-sentinel");
  if (!sentinel) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      document.body.classList.toggle("is-scrolled", !entry.isIntersecting);
    },
    { threshold: 0 }
  );
  observer.observe(sentinel);
}

/* --------------------------------------------------------------------------
   Accessible Top-Layer Toast Notifications
   -------------------------------------------------------------------------- */

function announcePolite(message) {
  const sr = document.getElementById("sr-announcer");
  if (!sr) return;
  sr.textContent = "";
  requestAnimationFrame(() => {
    sr.textContent = message;
  });
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;

  region.querySelectorAll(".toast-item").forEach((n) => n.remove());

  const toast = document.createElement("div");
  toast.className = "toast-item";
  const supportsPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  if (supportsPopover) {
    toast.setAttribute("popover", "manual");
  }

  toast.innerHTML = `
    <span>${esc(message)}</span>
    <button type="button" class="toast-close" aria-label="Dismiss notification">${ICONS.close}</button>
  `;

  region.appendChild(toast);
  if (supportsPopover) {
    try {
      toast.showPopover();
    } catch {}
  }

  if (typeof toast.ariaNotify === "function") {
    toast.ariaNotify(message);
  } else {
    announcePolite(message);
  }

  let timer = setTimeout(dismiss, 3400);

  function dismiss() {
    clearTimeout(timer);
    if (toast.matches(":focus-within")) {
      toast.addEventListener("focusout", () => dismiss(), { once: true });
      return;
    }
    toast.remove();
  }

  toast.querySelector(".toast-close").addEventListener("click", dismiss);
}

/* --------------------------------------------------------------------------
   Hardware-Decoded <video> Preview Manager
   -------------------------------------------------------------------------- */

function canAutoPlayMedia() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(navigator.connection && navigator.connection.saveData);
  return !reducedMotion && !saveData;
}

function setVideoPlaying(containerEl, shouldPlay) {
  const video = containerEl.querySelector("video");
  if (!video) return;

  if (shouldPlay) {
    const p = video.play();
    if (p && typeof p.then === "function") {
      p.then(() => containerEl.classList.add("is-playing")).catch(() => {});
    } else {
      containerEl.classList.add("is-playing");
    }
  } else {
    video.pause();
    containerEl.classList.remove("is-playing");
  }
}

function setupVideoPreviews(root) {
  if (activeVideoObserver) {
    activeVideoObserver.disconnect();
    activeVideoObserver = null;
  }

  const mediaSlots = [...root.querySelectorAll("[data-preview-video]")];
  if (!mediaSlots.length || !canAutoPlayMedia()) return;

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover) {
    for (const slot of mediaSlots) {
      const card = slot.closest(".project-card, .spotlight-card") || slot;
      card.addEventListener("mouseenter", () => setVideoPlaying(slot, true));
      card.addEventListener("mouseleave", () => setVideoPlaying(slot, false));
      card.addEventListener("focusin", () => setVideoPlaying(slot, true));
      card.addEventListener("focusout", (e) => {
        if (!card.contains(e.relatedTarget)) setVideoPlaying(slot, false);
      });
    }
    // Autoplay the visible Hero Spotlight video subtly on desktop too
    const firstHeroMedia = root.querySelector(".spotlight-slide:first-child [data-preview-video]");
    if (firstHeroMedia) setVideoPlaying(firstHeroMedia, true);
    return;
  }

  // Touch devices: play whichever visible preview slot is closest to viewport center
  const visible = new Set();
  const syncActiveVideo = () => {
    let best = null;
    let bestDist = Infinity;
    const midY = window.innerHeight * 0.46;
    const midX = window.innerWidth * 0.5;

    for (const el of visible) {
      if (el.offsetParent === null) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const dy = rect.top + rect.height / 2 - midY;
      const dx = rect.left + rect.width / 2 - midX;
      const dist = Math.hypot(dx * 0.6, dy);
      if (dist < bestDist) {
        bestDist = dist;
        best = el;
      }
    }

    for (const el of mediaSlots) {
      setVideoPlaying(el, el === best);
    }
  };

  activeVideoObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else {
          visible.delete(entry.target);
          setVideoPlaying(entry.target, false);
        }
      }
      syncActiveVideo();
    },
    { rootMargin: "-15% 0px -20% 0px", threshold: 0.35 }
  );

  mediaSlots.forEach((slot) => activeVideoObserver.observe(slot));
}

/* --------------------------------------------------------------------------
   Hero Spotlight Carousel Controller (Modern Web Guidance)
   -------------------------------------------------------------------------- */

function wireSpotlightCarousel(sectionEl) {
  if (carouselCleanup) {
    carouselCleanup();
    carouselCleanup = null;
  }
  if (!sectionEl) return;

  const track = sectionEl.querySelector(".spotlight-track");
  const slides = [...sectionEl.querySelectorAll(".spotlight-slide")];
  const markersNav = sectionEl.querySelector(".carousel-markers");
  const statusEl = sectionEl.querySelector(".carousel-status");
  const prevBtn = sectionEl.querySelector('[data-carousel-dir="prev"]');
  const nextBtn = sectionEl.querySelector('[data-carousel-dir="next"]');

  if (!track || slides.length <= 1) return;

  markersNav.innerHTML = slides
    .map(
      (slide, i) =>
        `<button type="button" class="carousel-marker" aria-label="${esc(
          slide.dataset.markerName || `Go to featured app ${i + 1}`
        )}" aria-current="${i === 0 ? "true" : "false"}" data-slide-idx="${i}"></button>`
    )
    .join("");

  const markers = [...markersNav.querySelectorAll(".carousel-marker")];
  let settledIdx = 0;
  let activeMarkerIdx = 0;
  let pendingIdx = null;
  let rafId = 0;
  let debounceTimer = 0;

  function nearestIndex() {
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    return best;
  }

  function updateMarkerUI(idx) {
    if (idx === activeMarkerIdx) return;
    activeMarkerIdx = idx;
    markers.forEach((m, i) => m.setAttribute("aria-current", String(i === idx)));
  }

  function scrollToSlide(targetIdx) {
    const normalized = ((targetIdx % slides.length) + slides.length) % slides.length;
    pendingIdx = normalized;
    updateMarkerUI(normalized);
    const targetSlide = slides[normalized];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: reduced ? "instant" : "smooth",
    });

    // Play spotlight video on active slide
    slides.forEach((s, i) => {
      const media = s.querySelector("[data-preview-video]");
      if (media && canAutoPlayMedia()) setVideoPlaying(media, i === normalized);
    });
  }

  function onSettled() {
    pendingIdx = null;
    const idx = nearestIndex();
    updateMarkerUI(idx);
    if (idx !== settledIdx) {
      settledIdx = idx;
      if (statusEl) {
        statusEl.textContent = `Featured project ${idx + 1} of ${slides.length}`;
      }
      slides.forEach((s, i) => {
        const media = s.querySelector("[data-preview-video]");
        if (media && canAutoPlayMedia()) setVideoPlaying(media, i === idx);
      });
    }
  }

  function onScroll() {
    if (pendingIdx === null && !rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        updateMarkerUI(nearestIndex());
      });
    }
    if (!("onscrollend" in window)) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(onSettled, 140);
    }
  }

  track.addEventListener("scroll", onScroll, { passive: true });
  if ("onscrollend" in window) {
    track.addEventListener("scrollend", onSettled);
  }

  prevBtn?.addEventListener("click", () => {
    const base = pendingIdx !== null ? pendingIdx : nearestIndex();
    scrollToSlide(base - 1);
  });

  nextBtn?.addEventListener("click", () => {
    const base = pendingIdx !== null ? pendingIdx : nearestIndex();
    scrollToSlide(base + 1);
  });

  markersNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".carousel-marker");
    if (!btn) return;
    scrollToSlide(Number(btn.dataset.slideIdx));
  });

  carouselCleanup = () => {
    cancelAnimationFrame(rafId);
    clearTimeout(debounceTimer);
  };
}

/* --------------------------------------------------------------------------
   Top-Layer Discrete Exit Support & Adaptive App Detail Sheet
   -------------------------------------------------------------------------- */

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    supportsDisplayTransition = false;
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeDialogAnimated(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 320)),
      ]);
    }
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function renderSheetContent(item, owner) {
  const isHa = item.tab === "ha";
  const allTags = [...(item.tags || []), ...(item.topics || [])];
  const uniqueTags = [...new Set(allTags)].slice(0, 4);

  const gallerySlides = [];
  const posterSrc = resolveAssetUrl(item.poster);
  const videoSrc = resolveAssetUrl(item.video);
  if (videoSrc || posterSrc) {
    const mediaTag = videoSrc
      ? `<video class="sheet-gallery-media" src="${esc(videoSrc)}" poster="${esc(
          posterSrc
        )}" data-fallback-poster="${esc(posterSrc)}" muted loop playsinline autoplay></video>
         <button type="button" class="sheet-video-toggle" data-toggle-sheet-video aria-label="Pause preview">${ICONS.pause}<span>Pause</span></button>`
      : `<img class="sheet-gallery-media" src="${esc(posterSrc)}" alt="${esc(item.name)} preview">`;
    gallerySlides.push({
      html: mediaTag,
      caption: videoSrc ? "Interactive Story Preview" : "App Preview",
    });
  }

  for (const shot of item.screenshots || []) {
    gallerySlides.push({
      html: `<img class="sheet-gallery-media" src="${esc(resolveAssetUrl(shot.url))}" alt="${esc(
        `${item.name} — ${shot.label}`
      )}" loading="lazy">`,
      caption: shot.label,
    });
  }

  const singleCls = gallerySlides.length === 1 ? " is-single" : "";
  const galleryHtml = gallerySlides.length
    ? `
      <div class="sheet-gallery-wrap">
        <div class="sheet-gallery" tabindex="0" role="region" aria-label="${esc(item.name)} media gallery">
          ${gallerySlides
            .map(
              (s) => `
                <figure class="sheet-gallery-item${singleCls}" style="margin:0">
                  ${s.html}
                  <figcaption class="sheet-gallery-caption">${esc(s.caption)}</figcaption>
                </figure>
              `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  const primaryCtaHtml = item.demoUrl
    ? `
      <a class="btn btn-lg btn-app-accent btn-main-cta" href="${esc(
        item.demoUrl
      )}" target="_blank" rel="noopener noreferrer">
        ${ICONS.play}
        <span>Try Live Demo</span>
        ${ICONS.external}
      </a>
    `
    : `
      <a class="btn btn-lg btn-app-accent btn-main-cta" href="${esc(
        item.repoUrl
      )}" target="_blank" rel="noopener noreferrer">
        ${ICONS.code}
        <span>Open on GitHub</span>
        ${ICONS.external}
      </a>
    `;

  const marketplaceCtaHtml = isHa
    ? `
      <a class="btn btn-lg btn-tonal btn-secondary-cta btn-ha-add" href="${esc(
        marketplaceUrl(owner, item.slug, item.section)
      )}" target="_blank" rel="noopener noreferrer" aria-label="Add to Home Assistant" title="Open in Home Assistant Marketplace">
        <span>Add to</span>
        ${haBrandSvg(19)}
      </a>
    `
    : "";

  const sourceCtaHtml = item.demoUrl
    ? `
      <a class="btn btn-lg btn-outlined" href="${esc(
        item.repoUrl
      )}" target="_blank" rel="noopener noreferrer">
        ${ICONS.code}
        <span>Source</span>
      </a>
    `
    : "";

  const notes = item.releaseNotes || [];
  const whatsNewHtml =
    notes.length || item.version
      ? `
        <section class="sheet-block">
          <div class="whats-new-box">
            <div class="whats-new-head">
              <h3 class="sheet-block-title">What's new${
                item.version ? ` in ${esc(item.version)}` : ""
              }</h3>
              ${
                item.version
                  ? `<a class="btn btn-compact btn-outlined" href="${esc(
                      releaseUrl(item.repoUrl, item.version)
                    )}" target="_blank" rel="noopener noreferrer">Release notes ${ICONS.external}</a>`
                  : ""
              }
            </div>
            ${
              item.updatedAt
                ? `<div class="section-subtitle">Published ${esc(formatFullDate(item.updatedAt))}</div>`
                : ""
            }
            ${
              notes.length
                ? `<ul class="whats-new-list">${notes
                    .map((n) => `<li>${esc(n)}</li>`)
                    .join("")}</ul>`
                : ""
            }
          </div>
        </section>
      `
      : "";

  return `
    <div class="sheet-top-bar">
      <div class="sheet-hero-lockup">
        ${renderAppIcon(item, "size-xl vt-active-icon")}
        <div class="sheet-titles">
          <h2 id="sheet-app-title" class="sheet-title" tabindex="-1">${esc(item.name)}</h2>
          <p class="sheet-developer">@${esc(owner)} · ${esc(sectionLabel(item.section))}</p>
          <div class="sheet-tags-inline">
            ${uniqueTags.map((t) => `<span class="sheet-tag-pill">${esc(t)}</span>`).join("")}
          </div>
        </div>
      </div>
      <div class="sheet-top-actions">
        <button type="button" class="icon-btn" data-sheet-share="${esc(
          item.slug
        )}" aria-label="Share ${esc(item.name)}" title="Share link">
          ${ICONS.share}
        </button>
        <button type="button" class="icon-btn" data-sheet-close aria-label="Close app details" title="Close">
          ${ICONS.close}
        </button>
      </div>
    </div>

    <div class="sheet-metrics" aria-label="Project statistics">
      <div class="metric-cell">
        <span class="metric-val">${esc(item.version || "Latest")}</span>
        <span class="metric-lbl">Version</span>
      </div>
      <div class="metric-cell">
        <span class="metric-val">${item.demoUrl ? "Yes" : "No"}</span>
        <span class="metric-lbl">Live Demo</span>
      </div>
      <div class="metric-cell">
        <span class="metric-val">${esc(formatShortDate(item.updatedAt) || "Active")}</span>
        <span class="metric-lbl">Updated</span>
      </div>
      <div class="metric-cell">
        <span class="metric-val">${
          item.stars > 0 ? `★ ${item.stars}` : esc(item.license || "MIT")
        }</span>
        <span class="metric-lbl">${item.stars > 0 ? "GitHub Stars" : "License"}</span>
      </div>
    </div>

    <div class="sheet-cta-row">
      ${primaryCtaHtml}
      ${marketplaceCtaHtml}
      ${sourceCtaHtml}
    </div>

    ${galleryHtml}

    <section class="sheet-block">
      <h3 class="sheet-block-title">About this project</h3>
      <p class="sheet-about-text">${esc(
        item.description || "Open-source project by @" + owner + "."
      )}</p>
    </section>

    ${whatsNewHtml}
  `;
}

/* --------------------------------------------------------------------------
   Storefront Section Renderers
   -------------------------------------------------------------------------- */

function renderMediaPreviewSlot(item, isHero = false, eager = false) {
  const posterSrc = resolveAssetUrl(item.poster);
  const videoSrc = resolveAssetUrl(item.video);
  if (!posterSrc) {
    return `<div class="${isHero ? "spotlight-media" : "card-media"}"><div class="card-media-fallback">${bespokeFallbackSvg(
      item
    )}</div></div>`;
  }

  const cls = isHero ? "spotlight-media" : "card-media";
  const loadAttrs = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  const videoHtml = videoSrc
    ? `<video src="${esc(videoSrc)}" poster="${esc(
        posterSrc
      )}" muted loop playsinline preload="none"></video>`
    : `<img src="${esc(posterSrc)}" alt="${esc(item.name)}" ${loadAttrs}>`;

  return `
    <div class="${cls}" ${videoSrc ? 'data-preview-video="true"' : ""}>
      ${videoHtml}
      ${
        videoSrc
          ? `<span class="media-pill-badge">${ICONS.play}<span>Preview</span></span>`
          : ""
      }
    </div>
  `;
}

function renderSpotlightSection(items) {
  // Feature top 2 newest integrations + top visual card suite with media
  const integrations = items.filter((i) => i.section === "integration" && i.poster);
  const cards = items.filter((i) => i.section === "card" && i.poster);
  const featured = [];
  if (integrations[0]) featured.push(integrations[0]);
  if (cards[0]) featured.push(cards[0]);
  if (integrations[1]) featured.push(integrations[1]);

  if (!featured.length) {
    featured.push(...items.slice(0, 3));
  }
  if (!featured.length) return "";

  return `
    <section class="spotlight-section" aria-roledescription="carousel" aria-label="Featured projects">
      <div class="section-heading-row">
        <div>
          <h2 class="section-title">Featured Spotlight</h2>
        </div>
        ${
          featured.length > 1
            ? `
              <div class="carousel-header-controls">
                <button type="button" class="carousel-nav-btn" data-carousel-dir="prev" aria-label="Previous featured project">${ICONS.prev}</button>
                <button type="button" class="carousel-nav-btn" data-carousel-dir="next" aria-label="Next featured project">${ICONS.next}</button>
              </div>
            `
            : ""
        }
      </div>

      <div class="spotlight-track" tabindex="0" role="group" aria-label="Featured slides">
        ${featured
          .map((item, idx) => {
            const hue = appHue(item);
            const eyebrow = item.version
              ? `Featured · ${item.version}`
              : `Featured ${sectionLabel(item.section)}`;
            return `
              <div
                class="spotlight-slide"
                role="group"
                aria-roledescription="slide"
                aria-label="${idx + 1} of ${featured.length}"
                data-marker-name="Show featured app: ${esc(item.name)}"
              >
                <article
                  class="spotlight-card"
                  style="--app-hue:${hue}"
                  data-open-app="${esc(item.slug)}"
                  tabindex="0"
                  role="button"
                  aria-label="View details for ${esc(item.name)}"
                >
                  ${renderMediaPreviewSlot(item, true, idx === 0)}
                  <div class="spotlight-info">
                    <span class="spotlight-eyebrow">${ICONS.sparkle}<span>${esc(eyebrow)}</span></span>
                    <div>
                      <div class="spotlight-app-lockup">
                        ${renderAppIcon(item, "size-lg")}
                        <div class="spotlight-title-group">
                          <h3 class="spotlight-title">${esc(item.name)}</h3>
                          <div class="spotlight-meta">
                            <span class="spotlight-category">${esc(sectionLabel(item.section))}</span>${
                              (item.tags || []).length
                                ? `<span class="spotlight-meta-tag"> · ${esc(item.tags[0])}</span>`
                                : ""
                            }
                          </div>
                        </div>
                      </div>
                      <p class="spotlight-desc" style="margin-top:0.75rem">${esc(item.description)}</p>
                    </div>
                    <div class="spotlight-actions">
                      ${
                        item.demoUrl
                          ? `<a class="btn btn-app-accent" href="${esc(
                              item.demoUrl
                            )}" target="_blank" rel="noopener noreferrer" data-stop-card>${
                              ICONS.play
                            }<span>Try Live</span>${ICONS.external}</a>`
                          : ""
                      }
                      <span class="btn btn-surface">Details</span>
                    </div>
                  </div>
                </article>
              </div>
            `;
          })
          .join("")}
      </div>

      <p class="visually-hidden carousel-status" role="status" aria-live="polite"></p>
      ${featured.length > 1 ? '<nav class="carousel-markers" aria-label="Choose featured project"></nav>' : ""}
    </section>
  `;
}

function renderUpdatesShelf(items) {
  const recent = items.slice(0, 4);
  if (!recent.length) return "";

  return `
    <section class="updates-section" aria-label="Recently updated">
      <div class="section-heading-row">
        <h2 class="section-title">Recently Updated</h2>
        <span class="section-subtitle">Latest releases</span>
      </div>
      <div class="updates-track">
        ${recent
          .map((item) => {
            const hue = appHue(item);
            const note =
              item.releaseNotes && item.releaseNotes[0]
                ? item.releaseNotes[0]
                : item.description;
            return `
              <button
                type="button"
                class="update-card"
                style="--app-hue:${hue}"
                data-open-app="${esc(item.slug)}"
                aria-label="Open ${esc(item.name)} release details"
              >
                <div class="update-card-top">
                  ${renderAppIcon(item, "size-sm")}
                  <div class="update-card-titles">
                    <h3 class="update-card-name">${esc(item.name)}</h3>
                    <div class="update-card-sub">
                      ${
                        item.version
                          ? `<span class="update-version-badge">${esc(item.version)}</span>`
                          : ""
                      }
                      <span>${esc(formatShortDate(item.updatedAt))}</span>
                    </div>
                  </div>
                </div>
                <p class="update-note">${esc(note)}</p>
              </button>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderProjectCard(item, owner, idx = 0) {
  const hue = appHue(item);
  const isHa = item.tab === "ha";
  const metaPieces = [];
  if (item.version) {
    metaPieces.push(`<span class="meta-piece">${esc(item.version)}</span>`);
  }
  if (item.stars > 0) {
    metaPieces.push(
      `<span class="meta-piece"><span class="star-inline">${ICONS.star}${item.stars}</span></span>`
    );
  }
  if (item.demoUrl) {
    metaPieces.push(`<span class="meta-piece meta-live-label">Live Sandbox</span>`);
  }

  const mobileCtaHtml = item.demoUrl
    ? `<a class="btn btn-compact btn-tonal card-mobile-cta" href="${esc(
        item.demoUrl
      )}" target="_blank" rel="noopener noreferrer" data-stop-card aria-label="Try ${esc(
        item.name
      )} live demo in new tab">Try ${ICONS.external}</a>`
    : `<span class="btn btn-compact btn-outlined card-mobile-cta">View</span>`;

  return `
    <article
      class="project-card"
      style="--app-hue:${hue}"
      data-open-app="${esc(item.slug)}"
      tabindex="0"
      role="button"
      aria-label="Open store listing for ${esc(item.name)}"
    >
      ${renderMediaPreviewSlot(item, false, idx < 2)}
      <div class="card-body">
        <div class="card-row-main">
          ${renderAppIcon(item)}
          <div class="card-info">
            <div class="card-title-line">
              <h3 class="card-title">${esc(item.name)}</h3>
            </div>
            <div class="card-category">${esc(sectionLabel(item.section))}</div>
            ${
              metaPieces.length
                ? `<div class="card-submeta">${metaPieces.join("")}</div>`
                : ""
            }
            ${item.description ? `<p class="card-desc">${esc(item.description)}</p>` : ""}
          </div>
          ${mobileCtaHtml}
        </div>

        <div class="card-actions">
          ${
            item.demoUrl
              ? `<a class="btn btn-compact btn-primary" href="${esc(
                  item.demoUrl
                )}" target="_blank" rel="noopener noreferrer" data-stop-card>${
                  ICONS.play
                }<span>Try Live</span>${ICONS.external}</a>`
              : `<a class="btn btn-compact btn-primary" href="${esc(
                  item.repoUrl
                )}" target="_blank" rel="noopener noreferrer" data-stop-card>${
                  ICONS.code
                }<span>GitHub</span>${ICONS.external}</a>`
          }
          ${
            isHa
              ? `<a class="btn btn-compact btn-tonal btn-ha-add" href="${esc(
                  marketplaceUrl(owner, item.slug, item.section)
                )}" target="_blank" rel="noopener noreferrer" data-stop-card aria-label="Add to Home Assistant: ${esc(
                  item.name
                )}" title="Open in Home Assistant Marketplace"><span>Add to</span>${haBrandSvg(16)}</a>`
              : ""
          }
          <span class="card-details-hint">Details ${ICONS.next}</span>
        </div>
      </div>
    </article>
  `;
}

function renderCatalogSection(title, subtitle, items, owner) {
  if (!items.length) return "";
  return `
    <section class="catalog-section">
      <div class="section-heading-row">
        <h2 class="section-title">${esc(title)}</h2>
        <span class="section-subtitle">${esc(subtitle || `${items.length} available`)}</span>
      </div>
      <div class="cards-grid">
        ${items.map((item, idx) => renderProjectCard(item, owner, idx)).join("")}
      </div>
    </section>
  `;
}

/* --------------------------------------------------------------------------
   Main Application Initialization
   -------------------------------------------------------------------------- */

async function init() {
  initTheme();
  initScrollElevation();

  const main = document.getElementById("app-main");
  const searchInput = document.getElementById("app-search");
  const searchClearBtn = document.getElementById("search-clear");
  const searchKbd = document.getElementById("search-kbd");
  const switcherNav = document.querySelector(".store-switcher");
  const switcherBtn = document.getElementById("store-switcher-btn");
  const switcherMenu = document.getElementById("store-switcher-menu");
  const switcherBadge = document.getElementById("store-switcher-badge");
  const brandAvatarLink = document.getElementById("brand-avatar-link");
  const brandHandle = document.getElementById("brand-handle");
  const dialog = document.getElementById("app-sheet");
  const sheetContent = document.getElementById("app-sheet-content");
  const sheetDragZone = document.getElementById("sheet-drag-zone");

  let catalog;
  try {
    const catalogUrl = new URL("data/catalog.json", STORE_ROOT);
    const catalogVer = document.documentElement.dataset.catalogVersion;
    if (catalogVer) {
      catalogUrl.searchParams.set("v", catalogVer);
    }
    const res = await fetch(catalogUrl, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    catalog = await res.json();
  } catch (err) {
    main.innerHTML = `<div class="empty-state"><h2>Unable to load catalog</h2><p>${esc(
      err.message
    )}</p></div>`;
    return;
  }

  const owner = catalog.owner || "neural-tinker";
  const allItems = catalog.items || [];
  const itemBySlug = new Map(allItems.map((i) => [i.slug, i]));

  if (brandHandle) brandHandle.textContent = `@${owner}`;
  const ghBtn = document.getElementById("github-profile-btn");
  if (ghBtn) ghBtn.href = `https://github.com/${owner}`;

  if (catalog.generatedAt) {
    const dateStr = formatFullDate(catalog.generatedAt);
    const syncEl = document.getElementById("footer-sync");
    if (syncEl) syncEl.innerHTML = `${ICONS.sync}<span>Synced ${esc(dateStr)}</span>`;
  }

  // State
  let activeStore = detectActiveStore();
  let activeFilter = "all";
  let searchQuery = "";
  let sortMode = "recent"; // 'recent' | 'az'
  let mobileView = "list"; // 'list' (Google Play rows) | 'cards'
  let lastTriggerEl = null;

  function getStoreMeta(storeId = activeStore) {
    return STORE_CONFIG.find((s) => s.id === storeId) || STORE_CONFIG[0];
  }

  function getStoreItems(storeId = activeStore) {
    if (storeId === "all") return allItems;
    return allItems.filter((i) => i.tab === storeId);
  }

  function formatFooterStats(storeId, count) {
    if (storeId === "ha") {
      return `${count} Home Assistant ${count === 1 ? "Project" : "Projects"}`;
    }
    if (storeId === "pwa") {
      return `${count} ${count === 1 ? "Web App" : "Web Apps"}`;
    }
    return `${count} Open-Source ${count === 1 ? "Project" : "Projects"}`;
  }

  function syncStoreMenuCounts() {
    if (!switcherMenu) return;
    for (const store of STORE_CONFIG) {
      const countEl = switcherMenu.querySelector(`[data-store-count="${store.id}"]`);
      if (countEl) {
        countEl.textContent = String(getStoreItems(store.id).length);
      }
    }
  }

  function syncStoreChrome() {
    const meta = getStoreMeta(activeStore);
    const storeItems = getStoreItems(activeStore);

    document.documentElement.dataset.tab = meta.dataTab;
    document.documentElement.dataset.store = meta.id;
    document.title = `@${owner} · ${meta.pageTitle}`;

    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink) {
      manifestLink.setAttribute("href", meta.manifestHref);
    }

    if (switcherBadge) {
      switcherBadge.innerHTML = `${storeIconSvg(meta.id, 14)}<span id="store-switcher-short">${esc(
        meta.shortLabel
      )}</span>`;
    }

    if (switcherMenu) {
      switcherMenu.querySelectorAll("[data-store-link]").forEach((link) => {
        const isCurrent = link.dataset.storeLink === meta.id;
        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
        const metaSlot = link.querySelector(".store-item-meta");
        if (metaSlot) {
          const existingCheck = metaSlot.querySelector(".store-item-check, .store-item-check-slot");
          const replacement = isCurrent
            ? ICONS.menuCheck
            : '<span class="store-item-check-slot" aria-hidden="true"></span>';
          if (existingCheck) {
            existingCheck.outerHTML = replacement;
          }
        }
      });
    }

    if (searchInput) {
      searchInput.placeholder = meta.searchPlaceholder;
      searchInput.setAttribute("aria-label", meta.searchAriaLabel);
    }

    const footerStats = document.getElementById("footer-stats");
    if (footerStats) {
      footerStats.textContent = formatFooterStats(meta.id, storeItems.length);
    }
  }

  function positionStoreMenuFallback() {
    if (!switcherBtn || !switcherMenu) return;
    const btnRect = switcherBtn.getBoundingClientRect();
    const menuRect = switcherMenu.getBoundingClientRect();
    const pad = 12;
    let top = btnRect.bottom + 6;
    if (
      top + menuRect.height > window.innerHeight - pad &&
      btnRect.top - menuRect.height - 6 >= pad
    ) {
      top = btnRect.top - menuRect.height - 6;
    }
    let left = btnRect.left;
    if (left + menuRect.width > window.innerWidth - pad) {
      left = Math.max(pad, window.innerWidth - menuRect.width - pad);
    }
    switcherMenu.style.top = `${Math.max(pad, top)}px`;
    switcherMenu.style.left = `${Math.max(pad, left)}px`;
  }

  function switchStoreClientSide(nextStoreId, pushHistory = true) {
    const nextMeta = getStoreMeta(nextStoreId);
    if (switcherMenu?.matches(":popover-open")) {
      try {
        switcherMenu.hidePopover();
      } catch {}
    }

    if (nextMeta.id === activeStore && pushHistory) {
      return;
    }

    const applyUpdate = () => {
      activeStore = nextMeta.id;
      activeFilter = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      syncSearchChrome();
      if (pushHistory) {
        history.pushState({ store: nextMeta.id, app: null }, "", nextMeta.href);
      }
      renderStore();
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reducedMotion && !dialog.open) {
      document.startViewTransition(applyUpdate);
    } else {
      applyUpdate();
    }
  }

  if (switcherBtn && switcherMenu) {
    syncStoreMenuCounts();

    switcherMenu.addEventListener("toggle", (e) => {
      const isOpen = e.newState === "open";
      switcherBtn.setAttribute("aria-expanded", String(isOpen));
      if (isOpen && !window.CSS?.supports?.("position-area", "block-end")) {
        positionStoreMenuFallback();
      }
    });

    switcherNav?.addEventListener("focusout", (e) => {
      if (
        e.relatedTarget &&
        !switcherNav.contains(e.relatedTarget) &&
        switcherMenu.matches(":popover-open")
      ) {
        try {
          switcherMenu.hidePopover();
        } catch {}
      }
    });

    switcherMenu.addEventListener("click", (e) => {
      const link = e.target.closest("[data-store-link]");
      if (!link) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      switchStoreClientSide(link.dataset.storeLink, true);
    });
  }

  const onBrandHomeClick = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const host = window.location.hostname.toLowerCase();
    if (host.startsWith("ha.") || host.startsWith("pwa.") || host.startsWith("apps.")) return;
    e.preventDefault();
    switchStoreClientSide("all", true);
  };
  brandAvatarLink?.addEventListener("click", onBrandHomeClick);
  brandHandle?.addEventListener("click", onBrandHomeClick);

  function buildFilterOptions(storeItems) {
    const opts = [{ id: "all", label: "All", count: storeItems.length }];

    if (activeStore === "ha" || activeStore === "all") {
      const intCount = storeItems.filter((i) => i.section === "integration").length;
      const cardCount = storeItems.filter((i) => i.section === "card").length;
      if (intCount) opts.push({ id: "section:integration", label: "Integrations", count: intCount });
      if (cardCount) opts.push({ id: "section:card", label: "Dashboard Cards", count: cardCount });
    }

    if (activeStore === "all") {
      const pwaCount = storeItems.filter((i) => i.section === "pwa").length;
      if (pwaCount) opts.push({ id: "section:pwa", label: "Web Apps", count: pwaCount });
    }

    const liveCount = storeItems.filter((i) => Boolean(i.demoUrl)).length;
    if (liveCount && liveCount < storeItems.length) {
      opts.push({ id: "demo", label: "Live Sandbox", count: liveCount });
    }

    const tagCounts = new Map();
    for (const item of storeItems) {
      for (const tag of item.tags || []) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      }
    }
    for (const [tag, count] of tagCounts.entries()) {
      opts.push({ id: `tag:${tag}`, label: tag, count });
    }

    return opts;
  }

  function matchesFilterAndSearch(item) {
    if (activeFilter === "demo" && !item.demoUrl) return false;
    if (activeFilter.startsWith("section:")) {
      if (item.section !== activeFilter.slice(8)) return false;
    } else if (activeFilter.startsWith("tag:")) {
      if (!(item.tags || []).includes(activeFilter.slice(4))) return false;
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const hay = [
        item.name,
        item.slug,
        item.description,
        sectionLabel(item.section),
        item.version,
        ...(item.tags || []),
        ...(item.topics || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }

    return true;
  }

  function renderFilterToolbar(storeItems) {
    const chips = buildFilterOptions(storeItems);
    const sortLabel = sortMode === "recent" ? "Recent" : "A–Z";
    const viewIcon = mobileView === "list" ? ICONS.grid : ICONS.list;
    const viewLabel = mobileView === "list" ? "Cards" : "List";

    return `
      <div class="filter-bar">
        <div class="filter-chips" role="toolbar" aria-label="Filter projects">
          ${chips
            .map((chip) => {
              const selected = chip.id === activeFilter;
              return `
                <button
                  type="button"
                  class="filter-chip"
                  data-filter-id="${esc(chip.id)}"
                  aria-pressed="${selected}"
                >
                  ${selected ? ICONS.check : ""}
                  <span>${esc(chip.label)}</span>
                  <span class="chip-count">${chip.count}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        <div class="toolbar-controls">
          <button
            type="button"
            class="sort-btn density-toggle"
            data-toggle-density
            aria-label="Switch mobile layout to ${viewLabel} view"
            title="Switch mobile layout"
          >
            ${viewIcon}
            <span>${viewLabel}</span>
          </button>
          <button
            type="button"
            class="sort-btn"
            data-toggle-sort
            aria-label="Sort order: ${sortLabel}. Activate to toggle."
            title="Toggle sort order"
          >
            ${ICONS.sort}
            <span>${sortLabel}</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderStore() {
    syncStoreChrome();
    document.body.dataset.mobileView = mobileView;

    const meta = getStoreMeta(activeStore);
    const storeItems = getStoreItems(activeStore);
    const filtered = sortItems(storeItems.filter(matchesFilterAndSearch), sortMode);
    const isUnfilteredHome = activeFilter === "all" && !searchQuery;

    let html = `<h1 class="visually-hidden">@${esc(owner)} ${esc(meta.h1)}</h1>`;
    html += renderFilterToolbar(storeItems);

    if (!storeItems.length && !searchQuery) {
      html += `
        <div class="empty-state empty-state-soon">
          <span class="empty-state-icon" aria-hidden="true">${storeIconSvg(activeStore, 28)}</span>
          <h2>Coming Soon</h2>
          <p>Installable web apps and standalone browser tools will appear here as they ship.</p>
        </div>
      `;
    } else if (!filtered.length) {
      html += `
        <div class="empty-state">
          <h2>No matching projects</h2>
          <p>Try clearing your search query or switching filter chips.</p>
          <button type="button" class="btn btn-tonal" data-reset-filters>Reset filters</button>
        </div>
      `;
    } else if (isUnfilteredHome) {
      html += renderSpotlightSection(storeItems);
      html += renderUpdatesShelf(storeItems);

      if (activeStore === "ha" || activeStore === "all") {
        const integrations = sortItems(
          filtered.filter((i) => i.section === "integration"),
          sortMode
        );
        const cards = sortItems(
          filtered.filter((i) => i.section === "card"),
          sortMode
        );
        html += renderCatalogSection(
          "Custom Integrations",
          `${integrations.length} Marketplace ${integrations.length === 1 ? "integration" : "integrations"}`,
          integrations,
          owner
        );
        html += renderCatalogSection(
          "Dashboard Cards & Visualizers",
          `${cards.length} Lovelace ${cards.length === 1 ? "suite" : "suites"}`,
          cards,
          owner
        );
        if (activeStore === "all") {
          const pwas = sortItems(
            filtered.filter((i) => i.section === "pwa"),
            sortMode
          );
          html += renderCatalogSection(
            "Web Apps & PWAs",
            `${pwas.length} installable ${pwas.length === 1 ? "app" : "apps"}`,
            pwas,
            owner
          );
        }
      } else {
        html += renderCatalogSection(
          meta.label,
          `${filtered.length} installable ${filtered.length === 1 ? "app" : "apps"}`,
          filtered,
          owner
        );
      }
    } else {
      const heading = searchQuery
        ? `Results for “${searchQuery}”`
        : buildFilterOptions(storeItems).find((c) => c.id === activeFilter)?.label || "Filtered Apps";
      html += renderCatalogSection(
        heading,
        `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`,
        filtered,
        owner
      );
    }

    main.innerHTML = html;
    wireSpotlightCarousel(main.querySelector(".spotlight-section"));
    setupVideoPreviews(main);
  }

  /* ------------------------------------------------------------------------
     App Detail Sheet Opening, View Transitions, URL Sync & Gestures
     ------------------------------------------------------------------------ */

  function syncUrlAppParam(slug, push = true) {
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("app", slug);
    else url.searchParams.delete("app");
    if (push) history.pushState({ store: activeStore, app: slug || null }, "", url);
    else history.replaceState({ store: activeStore, app: slug || null }, "", url);
  }

  function openAppSheet(slug, triggerEl = null, updateHistory = true) {
    const item = itemBySlug.get(slug);
    if (!item) return;

    lastTriggerEl = triggerEl || document.activeElement;
    dialog.style.setProperty("--app-hue", String(appHue(item)));

    // Clean any lingering transition markers
    document.querySelectorAll(".vt-active-icon").forEach((el) => el.classList.remove("vt-active-icon"));
    const sourceIcon = triggerEl?.querySelector?.("[data-app-icon]");
    if (sourceIcon) sourceIcon.classList.add("vt-active-icon");

    const mountModal = () => {
      if (sourceIcon) sourceIcon.classList.remove("vt-active-icon");
      sheetContent.innerHTML = renderSheetContent(item, owner);
      const sheetVid = sheetContent.querySelector("video.sheet-gallery-media");
      if (sheetVid) {
        sheetVid.addEventListener(
          "error",
          () => {
            const fallbackSrc = sheetVid.dataset.fallbackPoster;
            const toggleBtn = sheetContent.querySelector("[data-toggle-sheet-video]");
            toggleBtn?.remove();
            if (fallbackSrc) {
              const img = document.createElement("img");
              img.className = "sheet-gallery-media";
              img.src = fallbackSrc;
              img.alt = `${item.name} preview`;
              sheetVid.replaceWith(img);
            }
          },
          { once: true }
        );
      }
      if (!dialog.open) dialog.showModal();
      sheetContent.scrollTop = 0;
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reducedMotion && !dialog.open) {
      const vt = document.startViewTransition(mountModal);
      vt.finished.finally(() => {
        document.getElementById("sheet-app-title")?.focus();
      });
    } else {
      mountModal();
      document.getElementById("sheet-app-title")?.focus();
    }

    if (updateHistory) {
      syncUrlAppParam(slug, true);
    }
  }

  async function requestCloseSheet(updateHistory = true) {
    if (!dialog.open) return;
    await closeDialogAnimated(dialog);
    if (updateHistory) {
      syncUrlAppParam(null, true);
    }
  }

  dialog.addEventListener("close", () => {
    // Pause any playing video inside the sheet
    dialog.querySelectorAll("video").forEach((v) => v.pause());
    sheetContent.innerHTML = "";
    document.querySelectorAll(".vt-active-icon").forEach((el) => el.classList.remove("vt-active-icon"));

    const url = new URL(window.location.href);
    if (url.searchParams.has("app")) {
      syncUrlAppParam(null, false);
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === "function" && lastTriggerEl.isConnected) {
      lastTriggerEl.focus();
    }
  });

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    requestCloseSheet(true);
  });

  // Safari fallback where <dialog closedby="any"> is not natively supported
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) requestCloseSheet(true);
    });
  }

  // Sheet internal button clicks (Close, Video Toggle & Share)
  dialog.addEventListener("click", async (e) => {
    if (e.target.closest("[data-sheet-close]")) {
      requestCloseSheet(true);
      return;
    }

    const vidToggle = e.target.closest("[data-toggle-sheet-video]");
    if (vidToggle) {
      const vid = sheetContent.querySelector("video.sheet-gallery-media");
      if (!vid) return;
      if (vid.paused) {
        vid.play().catch(() => {});
        vidToggle.innerHTML = `${ICONS.pause}<span>Pause</span>`;
        vidToggle.setAttribute("aria-label", "Pause preview");
      } else {
        vid.pause();
        vidToggle.innerHTML = `${ICONS.play}<span>Play</span>`;
        vidToggle.setAttribute("aria-label", "Play preview");
      }
      return;
    }

    const shareBtn = e.target.closest("[data-sheet-share]");
    if (shareBtn) {
      const slug = shareBtn.dataset.sheetShare;
      const item = itemBySlug.get(slug);
      const shareUrl = new URL(window.location.href);
      shareUrl.searchParams.set("app", slug);
      const urlStr = shareUrl.toString();

      if (navigator.share && item) {
        try {
          await navigator.share({
            title: `${item.name} · @${owner}`,
            text: item.description,
            url: urlStr,
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      try {
        await navigator.clipboard.writeText(urlStr);
        shareBtn.innerHTML = ICONS.check;
        shareBtn.setAttribute("aria-label", "Link copied to clipboard");
        shareBtn.setAttribute("title", "Copied!");
        if (typeof shareBtn.ariaNotify === "function") {
          shareBtn.ariaNotify(`Link to ${item?.name || "app"} copied to clipboard`);
        } else {
          announcePolite(`Link to ${item?.name || "app"} copied to clipboard`);
        }
        setTimeout(() => {
          if (shareBtn.isConnected) {
            shareBtn.innerHTML = ICONS.share;
            shareBtn.setAttribute("aria-label", `Share ${item?.name || "app"}`);
            shareBtn.setAttribute("title", "Share link");
          }
        }, 2000);
      } catch {
        if (!dialog.open) showToast(urlStr);
      }
    }
  });

  // Mobile Bottom Sheet touch drag-down-to-dismiss on drag handle
  let dragStartY = null;
  let currentDragY = 0;

  sheetDragZone.addEventListener("pointerdown", (e) => {
    dragStartY = e.clientY;
    currentDragY = 0;
    sheetDragZone.setPointerCapture(e.pointerId);
    dialog.style.transition = "none";
  });

  sheetDragZone.addEventListener("pointermove", (e) => {
    if (dragStartY === null) return;
    currentDragY = Math.max(0, e.clientY - dragStartY);
    dialog.style.transform = `translateY(${currentDragY}px)`;
  });

  const finishDrag = () => {
    if (dragStartY === null) return;
    dragStartY = null;
    dialog.style.transition = "";
    dialog.style.transform = "";
    if (currentDragY > 90) {
      requestCloseSheet(true);
    }
    currentDragY = 0;
  };

  sheetDragZone.addEventListener("pointerup", finishDrag);
  sheetDragZone.addEventListener("pointercancel", finishDrag);

  // Browser back/forward sync for store route & ?app=slug
  window.addEventListener("popstate", () => {
    const nextStore = detectActiveStore();
    if (nextStore !== activeStore) {
      switchStoreClientSide(nextStore, false);
    }
    const slug = new URL(window.location.href).searchParams.get("app");
    if (slug && itemBySlug.has(slug)) {
      openAppSheet(slug, null, false);
    } else if (dialog.open) {
      closeDialogAnimated(dialog);
    }
  });

  /* ------------------------------------------------------------------------
     Main Storefront Delegated Events & Search Wiring
     ------------------------------------------------------------------------ */

  main.addEventListener("click", (e) => {
    // Allow direct CTA links (Try Live / Add to HA) to open in new tab without opening sheet
    if (e.target.closest("[data-stop-card]")) return;

    const filterBtn = e.target.closest("[data-filter-id]");
    if (filterBtn) {
      const nextFilter = filterBtn.dataset.filterId;
      activeFilter = activeFilter === nextFilter && nextFilter !== "all" ? "all" : nextFilter;
      renderStore();
      return;
    }

    if (e.target.closest("[data-toggle-sort]")) {
      sortMode = sortMode === "recent" ? "az" : "recent";
      renderStore();
      return;
    }

    if (e.target.closest("[data-toggle-density]")) {
      mobileView = mobileView === "list" ? "cards" : "list";
      renderStore();
      return;
    }

    if (e.target.closest("[data-reset-filters]")) {
      activeFilter = "all";
      searchQuery = "";
      searchInput.value = "";
      syncSearchChrome();
      renderStore();
      return;
    }

    const appCard = e.target.closest("[data-open-app]");
    if (appCard) {
      openAppSheet(appCard.dataset.openApp, appCard, true);
    }
  });

  main.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest("a, button")) return;
    if (e.target.matches("[data-open-app]")) {
      e.preventDefault();
      openAppSheet(e.target.dataset.openApp, e.target, true);
    }
  });

  function syncSearchChrome() {
    const hasVal = searchInput.value.trim().length > 0;
    searchClearBtn.hidden = !hasVal;
    if (searchKbd) {
      searchKbd.hidden = hasVal || document.activeElement === searchInput;
    }
  }

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim();
    syncSearchChrome();
    renderStore();
  });

  searchInput.addEventListener("focus", syncSearchChrome);
  searchInput.addEventListener("blur", syncSearchChrome);

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchInput.value) {
      e.preventDefault();
      searchInput.value = "";
      searchQuery = "";
      syncSearchChrome();
      renderStore();
    }
  });

  searchClearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    syncSearchChrome();
    renderStore();
    searchInput.focus();
  });

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      !dialog.open &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Initial Storefront Render
  renderStore();

  // Deep-link boot (?app=aether-piano)
  const initialApp = new URL(window.location.href).searchParams.get("app");
  if (initialApp && itemBySlug.has(initialApp)) {
    const cardEl = main.querySelector(`[data-open-app="${CSS.escape(initialApp)}"]`);
    openAppSheet(initialApp, cardEl, false);
  }
}

init();

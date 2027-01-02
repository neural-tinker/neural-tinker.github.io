import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_VERSION = "11";
const AVATAR_BASE = "https://avatars.githubusercontent.com/u/194886944?v=4";

const STORE_ICONS = {
  all:
    '<svg class="store-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/>' +
    '<rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/>' +
    '<rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>' +
    '<rect x="14" y="4" width="6" height="6" rx="1.4" transform="rotate(45 17 7)"/>' +
    "</svg>",
  ha:
    '<svg class="store-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z"/>' +
    '<path d="M12 21v-9.5M12 17.5l-3.2-3.5M12 16l3.2-3.2"/>' +
    '<circle cx="12" cy="9.5" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="8" cy="13" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="16" cy="12" r="1.5" fill="currentColor" stroke="none"/>' +
    "</svg>",
  pwa:
    '<svg class="store-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/>' +
    '<path d="M4 6v9a2 2 0 0 0 2 2h6"/>' +
    '<path d="M2 17h10"/>' +
    '<rect x="15" y="10" width="6" height="10" rx="1.6"/>' +
    "</svg>",
};

const CHECK_SVG =
  '<svg class="store-item-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M20 6 9 17l-5-5"/>' +
  "</svg>";

const STORES = [
  {
    id: "all",
    shortLabel: "All",
    label: "All Stores",
    subtitle: "Integrations, cards & PWAs",
    outDir: "",
    href: "/",
    manifestHref: "/manifest.webmanifest",
    dataTab: "all",
    title: "Neural Tinker · App Store",
    ogTitle: "Neural Tinker · Open-Source App Store",
    description:
      "Explore open-source Home Assistant integrations, Lovelace dashboard cards, interactive browser sandboxes, and PWAs by @neural-tinker.",
    ogDescription:
      "Open-source Home Assistant integrations, Lovelace dashboard suites, web apps, and instant browser sandboxes.",
    h1: "Neural Tinker Open-Source App Store",
    searchPlaceholder: "Search all apps, cards & integrations…",
    searchAriaLabel: "Search all apps, cards, and integrations",
    manifestName: "Neural Tinker · Open-Source App Store",
    manifestShortName: "Neural Tinker",
    manifestThemeColor: "#006494",
  },
  {
    id: "ha",
    shortLabel: "HA",
    label: "Home Assistant",
    subtitle: "Integrations & Lovelace cards",
    outDir: "ha",
    href: "/ha/",
    manifestHref: "/ha/manifest.webmanifest",
    dataTab: "ha",
    title: "Neural Tinker · Home Assistant App Store",
    ogTitle: "Neural Tinker · Home Assistant App Store",
    description:
      "Open-source Home Assistant custom integrations, Marketplace packages, Lovelace dashboard cards, and live browser sandboxes by @neural-tinker.",
    ogDescription:
      "Open-source Home Assistant custom integrations, Lovelace dashboard suites, and instant browser sandboxes.",
    h1: "Neural Tinker Home Assistant App Store",
    searchPlaceholder: "Search apps, cards & integrations…",
    searchAriaLabel: "Search Home Assistant apps, cards, and integrations",
    manifestName: "Neural Tinker · HA App Store",
    manifestShortName: "NT · HA Store",
    manifestThemeColor: "#006494",
  },
  {
    id: "pwa",
    shortLabel: "PWA",
    label: "Web Apps & PWAs",
    subtitle: "Installable web apps & tools",
    outDir: "pwa",
    href: "/pwa/",
    manifestHref: "/pwa/manifest.webmanifest",
    dataTab: "pwa",
    title: "Neural Tinker · Web Apps & PWAs",
    ogTitle: "Neural Tinker · Web Apps & PWAs Store",
    description:
      "Open-source installable Progressive Web Apps (PWAs) and standalone browser tools by @neural-tinker.",
    ogDescription:
      "Installable open-source Progressive Web Apps and standalone browser tools by @neural-tinker.",
    h1: "Neural Tinker Web Apps & PWAs Store",
    searchPlaceholder: "Search web apps & PWAs…",
    searchAriaLabel: "Search web apps and PWAs",
    manifestName: "Neural Tinker · Web Apps & PWAs",
    manifestShortName: "NT · PWAs",
    manifestThemeColor: "#0b6b58",
  },
];

function esc(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

async function readCatalogMeta() {
  try {
    const raw = await readFile(join(ROOT_DIR, "data", "catalog.json"), "utf8");
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed.items) ? parsed.items : [];
    const catalogVersion = createHash("sha256")
      .update(JSON.stringify(items))
      .digest("hex")
      .slice(0, 10);
    return {
      counts: {
        all: items.length,
        ha: items.filter((i) => i.tab === "ha").length,
        pwa: items.filter((i) => i.tab === "pwa").length,
      },
      catalogVersion,
    };
  } catch {
    return {
      counts: { all: 0, ha: 0, pwa: 0 },
      catalogVersion: "",
    };
  }
}

function renderMenuLinks(activeStoreId, counts) {
  return STORES.map((s) => {
    const isCurrent = s.id === activeStoreId;
    const count = counts[s.id] ?? 0;
    const menuIcon = STORE_ICONS[s.id].replace('width="14" height="14"', 'width="18" height="18"');
    return `              <li>
                <a
                  class="store-menu-item"
                  href="${esc(s.href)}"
                  data-store-link="${esc(s.id)}"${isCurrent ? '\n                  aria-current="page"' : ""}
                >
                  <span class="store-item-icon" data-store-accent="${esc(s.id)}">${menuIcon}</span>
                  <span class="store-item-copy">
                    <span class="store-item-label">${esc(s.label)}</span>
                    <span class="store-item-sub">${esc(s.subtitle)}</span>
                  </span>
                  <span class="store-item-meta">
                    <span class="store-item-count" data-store-count="${esc(s.id)}">${count}</span>
                    ${isCurrent ? CHECK_SVG : '<span class="store-item-check-slot" aria-hidden="true"></span>'}
                  </span>
                </a>
              </li>`;
  }).join("\n");
}

function renderStoreHtml(store, counts, catalogVersion) {
  const triggerIcon = STORE_ICONS[store.id];
  const menuLinks = renderMenuLinks(store.id, counts);
  const versionAttr = catalogVersion ? ` data-catalog-version="${esc(catalogVersion)}"` : "";

  return `<!DOCTYPE html>
<html lang="en" data-tab="${esc(store.dataTab)}" data-store="${esc(store.id)}"${versionAttr}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f5f8fc" id="meta-theme-color">
  <script>
    try {
      const metaScheme = document.querySelector('meta[name="color-scheme"]');
      const metaTheme = document.getElementById("meta-theme-color");
      let saved = localStorage.getItem("color-scheme");
      if (!saved) {
        const legacy = localStorage.getItem("theme");
        if (legacy === "light" || legacy === "dark") {
          saved = legacy;
          localStorage.setItem("color-scheme", legacy);
          localStorage.removeItem("theme");
        }
      }
      if (saved === "light" || saved === "dark") {
        metaScheme.content = saved;
      }
      const isDark = saved
        ? saved === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.dataset.resolvedTheme = isDark ? "dark" : "light";
      if (metaTheme) metaTheme.content = isDark ? "#0e1318" : "#f5f8fc";
    } catch {}
  </script>
  <meta name="referrer" content="no-referrer">
  <meta name="description" content="${esc(store.description)}">
  <meta property="og:title" content="${esc(store.ogTitle)}">
  <meta property="og:description" content="${esc(store.ogDescription)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${AVATAR_BASE}&size=512">
  <title>${esc(store.title)}</title>
  <link rel="icon" href="${AVATAR_BASE}&size=64">
  <link rel="apple-touch-icon" href="${AVATAR_BASE}&size=180">
  <link rel="manifest" href="${esc(store.manifestHref)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">
  <link rel="stylesheet" href="/styles.css?v=${ASSET_VERSION}">
</head>
<body>
  <div id="scroll-sentinel" class="scroll-sentinel" aria-hidden="true"></div>

  <header id="app-bar" class="app-bar">
    <div class="app-bar-inner">
      <div class="brand-lockup">
        <a id="brand-avatar-link" class="brand-avatar-link" href="/" aria-label="Neural Tinker App Store home">
          <span class="brand-mark" aria-hidden="true">
            <img id="brand-avatar" src="${AVATAR_BASE}&size=128" alt="" width="40" height="40">
          </span>
        </a>
        <div class="brand-text">
          <a id="brand-handle" class="brand-title" href="/">@neural-tinker</a>
          <nav class="store-switcher" aria-label="Switch App Store">
            <button
              id="store-switcher-btn"
              class="store-switcher-btn"
              type="button"
              popovertarget="store-switcher-menu"
              aria-controls="store-switcher-menu"
              aria-expanded="false"
            >
              <span class="store-switcher-prefix">App Store</span>
              <span class="store-switcher-dot" aria-hidden="true">·</span>
              <span id="store-switcher-badge" class="store-switcher-badge">
                ${triggerIcon}
                <span id="store-switcher-short">${esc(store.shortLabel)}</span>
              </span>
              <svg class="store-switcher-chevron" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </button>
            <div id="store-switcher-menu" class="store-menu" popover="auto">
              <div class="store-menu-header">Choose Storefront</div>
              <ul class="store-menu-list">
${menuLinks}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <div class="search-shell" role="search">
        <span class="search-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="m20 20-3.5-3.5"></path>
          </svg>
        </span>
        <input
          id="app-search"
          class="search-input"
          type="search"
          placeholder="${esc(store.searchPlaceholder)}"
          aria-label="${esc(store.searchAriaLabel)}"
          autocomplete="off"
          spellcheck="false"
        >
        <kbd id="search-kbd" class="search-kbd" aria-hidden="true">/</kbd>
        <button id="search-clear" class="icon-btn search-clear-btn" type="button" aria-label="Clear search" hidden>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"></path>
          </svg>
        </button>
      </div>

      <div class="app-bar-actions">
        <a
          id="github-profile-btn"
          class="icon-btn"
          href="https://github.com/neural-tinker"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open GitHub profile"
          title="GitHub profile"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"></path>
          </svg>
        </a>
        <button id="theme-toggle" class="icon-btn" type="button" aria-label="Toggle light or dark theme" title="Toggle theme">
          <svg id="theme-icon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"></svg>
        </button>
      </div>
    </div>
  </header>

  <main id="app-main" class="container" tabindex="-1">
    <h1 class="visually-hidden">${esc(store.h1)}</h1>
    <div class="skeleton-shell" aria-busy="true" aria-label="Loading app catalog">
      <div class="skeleton-chips">
        <span class="sk-pill"></span>
        <span class="sk-pill"></span>
        <span class="sk-pill"></span>
        <span class="sk-pill"></span>
      </div>
      <div class="skeleton-hero"></div>
      <div class="skeleton-grid">
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <span id="footer-stats" class="footer-stats">Open-Source Catalog</span>
      <span id="footer-sync" class="footer-sync" title="Last synced"></span>
    </div>
  </footer>

  <dialog id="app-sheet" class="app-sheet" closedby="any" aria-labelledby="sheet-app-title">
    <div id="app-sheet-surface" class="sheet-surface">
      <div id="sheet-drag-zone" class="sheet-drag-zone" aria-hidden="true">
        <span class="sheet-drag-handle"></span>
      </div>
      <div id="app-sheet-content" class="sheet-content"></div>
    </div>
  </dialog>

  <div id="toast-region" class="toast-region" role="region" aria-label="Notifications"></div>
  <p class="visually-hidden">Screen reader announcements</p>
  <div id="sr-announcer" class="visually-hidden" aria-live="polite"></div>

  <script type="module" src="/app.js?v=${ASSET_VERSION}"></script>
</body>
</html>
`;
}

function renderManifest(store) {
  return (
    JSON.stringify(
      {
        name: store.manifestName,
        short_name: store.manifestShortName,
        description: store.description,
        start_url: store.href,
        scope: store.href,
        display: "standalone",
        background_color: "#0e1318",
        theme_color: store.manifestThemeColor,
        icons: [
          {
            src: `${AVATAR_BASE}&size=192`,
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: `${AVATAR_BASE}&size=512`,
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
        ],
      },
      null,
      2
    ) + "\n"
  );
}

const { counts, catalogVersion } = await readCatalogMeta();

for (const store of STORES) {
  const dir = store.outDir ? join(ROOT_DIR, store.outDir) : ROOT_DIR;
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), renderStoreHtml(store, counts, catalogVersion));
  await writeFile(join(dir, "manifest.webmanifest"), renderManifest(store));
  console.log(
    `Generated ${store.href}index.html & manifest.webmanifest (count: ${counts[store.id]}, v: ${catalogVersion || "none"})`
  );
}

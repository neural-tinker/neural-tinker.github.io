const HA_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z"/>' +
  '<path d="M12 21V11M12 17.5 8.8 13.8M12 16l3.2-3.2"/>' +
  '<circle cx="12" cy="9.5" r="1.4" fill="currentColor" stroke="none"/>' +
  '<circle cx="8" cy="13" r="1.4" fill="currentColor" stroke="none"/>' +
  '<circle cx="16" cy="12" r="1.4" fill="currentColor" stroke="none"/>' +
  "</svg>";

const LOVELACE_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M3 3h8v10H3V3zm10 0h8v6h-8V3zM3 15h8v6H3v-6zm10-4h8v10h-8V11z"/>' +
  "</svg>";

const PUZZLE_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5A2.5 2.5 0 0 0 10.5 1 2.5 2.5 0 0 0 8 3.5V5H4a2 2 0 0 0-2 2v3.8h1.5c1.5 0 2.7 1.2 2.7 2.7S5 16.2 3.5 16.2H2V20a2 2 0 0 0 2 2h3.8v-1.5c0-1.5 1.2-2.7 2.7-2.7s2.7 1.2 2.7 2.7V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5Z"/>' +
  "</svg>";

const PWA_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
  '<path d="M16 20h4v-4h-4m0-2h4v-4h-4m-6-2h4V4h-4m6 4h4V4h-4m-6 10h4v-4h-4m-6 4h4v-4H4m0 10h4v-4H4m6 4h4v-4h-4M4 8h4V4H4v4Z"/>' +
  "</svg>";

const GAME_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
  '<path d="M7 6h10a6 6 0 0 1 6 6 6 6 0 0 1-6 6c-1.78 0-3.37-.77-4.47-2h-1.06c-1.1 1.23-2.69 2-4.47 2a6 6 0 0 1-6-6 6 6 0 0 1 6-6m-1 3v2H4v2h2v2h2v-2h2v-2H8V9H6m10.5 3a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5 1.5 1.5 0 0 0-1.5-1.5m2-3a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5A1.5 1.5 0 0 0 18.5 9Z"/>' +
  "</svg>";

const SYNC_ICON =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
  '<path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 20 12c0-4.42-3.58-8-8-8zM12 18c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74A7.93 7.93 0 0 0 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>' +
  "</svg>";

const HISTORY_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
  '<path d="M13.5 8H12v5l4.28 2.54.72-1.21-3.5-2.08V8M13 3a9 9 0 0 0-9 9H1l3.96 4.03L9 12H6a7 7 0 0 1 7-7 7 7 0 0 1 7 7 7 7 0 0 1-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.896 8.896 0 0 0 13 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9Z"/>' +
  "</svg>";

const PLAY_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
  '<path d="M8 5.14v14l11-7-11-7Z"/>' +
  "</svg>";

const EXPAND_ICON =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">' +
  '<path d="M10 21v-2H6.41l4.5-4.5-1.41-1.41-4.5 4.5V14H3v7h7m11-11V3h-7v2h3.59l-4.5 4.5 1.41 1.41 4.5-4.5V10h2Z"/>' +
  "</svg>";

const CLOSE_ICON =
  '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
  '<path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41Z"/>' +
  "</svg>";

const HACS_BADGE_SRC = "https://my.home-assistant.io/badges/hacs_repository.svg";

const TAB_CONFIG = [
  { id: "ha", label: "Home Assistant", icon: HA_ICON },
  { id: "pwa", label: "Apps & PWAs", icon: PWA_ICON },
  { id: "game", label: "Games", icon: GAME_ICON },
];

const SUN_ICON = '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM4.22 5.64a1 1 0 0 1 1.42 0l1.41 1.41a1 1 0 1 1-1.41 1.42L4.22 7.05a1 1 0 0 1 0-1.41zm12.73 12.73a1 1 0 0 1 1.41 0l1.42 1.41a1 1 0 1 1-1.42 1.42l-1.41-1.42a1 1 0 0 1 0-1.41zM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm17 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM5.64 19.78a1 1 0 0 1 0-1.41l1.41-1.42a1 1 0 1 1 1.42 1.42l-1.42 1.41a1 1 0 0 1-1.41 0zM18.36 7.05a1 1 0 0 1 0-1.41l1.42-1.42a1 1 0 1 1 1.41 1.42l-1.41 1.41a1 1 0 0 1-1.42 0z"/>';
const MOON_ICON = '<path d="M12.3 2a10 10 0 1 0 9.7 12.2 1 1 0 0 0-1.3-1.15A7.5 7.5 0 0 1 10.95 3.3 1 1 0 0 0 12.3 2z"/>';

let activeObserver = null;
const loadedGifs = new Set();

function esc(str = "") {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.getElementById("theme-icon").innerHTML = theme === "dark" ? SUN_ICON : MOON_ICON;
}

function renderSyncFooter(iso) {
  const el = document.getElementById("footer-sync");
  if (!iso || !el) return;
  const dateStr = new Date(iso).toLocaleDateString();
  el.innerHTML = `${SYNC_ICON}<span>${dateStr}</span>`;
  el.setAttribute("aria-label", `Synced ${dateStr}`);
}

function formatShortDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function hacsUrl(owner, slug, category) {
  return `https://my.home-assistant.io/redirect/hacs_repository/?owner=${encodeURIComponent(owner)}&repository=${encodeURIComponent(slug)}&category=${category}`;
}

function releaseUrl(repoUrl, version) {
  return `${repoUrl}/releases/tag/${encodeURIComponent(version)}`;
}

function ensureLightbox() {
  let dialog = document.getElementById("gif-lightbox");
  if (dialog) return dialog;

  dialog = document.createElement("dialog");
  dialog.id = "gif-lightbox";
  dialog.className = "lightbox";
  dialog.innerHTML = `
    <div class="lightbox-bar">
      <span class="lightbox-title"></span>
      <button type="button" class="icon-btn" data-close aria-label="Close preview">${CLOSE_ICON}</button>
    </div>
    <img class="lightbox-img" alt="">
  `;

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });

  dialog.addEventListener("close", () => {
    dialog.querySelector(".lightbox-img").removeAttribute("src");
  });

  document.body.appendChild(dialog);
  return dialog;
}

function openLightbox(title, gifUrl) {
  const dialog = ensureLightbox();
  dialog.querySelector(".lightbox-title").textContent = title;
  const img = dialog.querySelector(".lightbox-img");
  img.src = gifUrl;
  img.alt = title;
  dialog.showModal();
}

function setMediaPlaying(mediaEl, play) {
  const img = mediaEl.querySelector("img");
  const gifUrl = mediaEl.dataset.gif;
  const posterUrl = mediaEl.dataset.poster;
  if (!img || !gifUrl) return;

  const token = String(Number(mediaEl.dataset.loadToken || 0) + 1);
  mediaEl.dataset.loadToken = token;

  if (!play) {
    mediaEl.classList.remove("is-loading", "is-playing");
    if (img.getAttribute("src") !== posterUrl) img.setAttribute("src", posterUrl);
    return;
  }

  if (loadedGifs.has(gifUrl)) {
    mediaEl.classList.remove("is-loading");
    mediaEl.classList.add("is-playing");
    if (img.getAttribute("src") !== gifUrl) img.setAttribute("src", gifUrl);
    return;
  }

  mediaEl.classList.add("is-loading");
  const preloader = new Image();
  preloader.onload = () => {
    loadedGifs.add(gifUrl);
    if (mediaEl.dataset.loadToken !== token) return;
    mediaEl.classList.remove("is-loading");
    mediaEl.classList.add("is-playing");
    img.setAttribute("src", gifUrl);
  };
  preloader.onerror = () => {
    if (mediaEl.dataset.loadToken !== token) return;
    mediaEl.classList.remove("is-loading");
  };
  preloader.src = gifUrl;
}

function setupMediaPlayback(container) {
  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  const mediaNodes = [...container.querySelectorAll(".card-media[data-gif]")];
  if (!mediaNodes.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  for (const mediaEl of mediaNodes) {
    const hoverTarget = mediaEl.closest(".project-card, .integration-tile") || mediaEl;

    mediaEl.addEventListener("click", () => {
      openLightbox(mediaEl.dataset.title, mediaEl.dataset.gif);
    });

    if (canHover && !reducedMotion) {
      hoverTarget.addEventListener("mouseenter", () => setMediaPlaying(mediaEl, true));
      hoverTarget.addEventListener("mouseleave", () => setMediaPlaying(mediaEl, false));
    }
  }

  if (!canHover && !reducedMotion) {
    const visible = new Set();
    const updateCentered = () => {
      let best = null;
      let bestDist = Infinity;
      const midY = window.innerHeight / 2;

      for (const el of visible) {
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - midY);
        if (dist < bestDist) {
          bestDist = dist;
          best = el;
        }
      }
      for (const el of mediaNodes) {
        setMediaPlaying(el, el === best);
      }
    };

    activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        updateCentered();
      },
      { rootMargin: "-25% 0px -25% 0px", threshold: 0.25 }
    );

    mediaNodes.forEach((el) => activeObserver.observe(el));
  }
}

function renderRecentStrip(items) {
  const recent = items.slice(0, 3);
  if (!recent.length) return "";

  return `
    <div class="recent-strip" aria-label="Recently updated">
      <span class="recent-lead" title="Recently updated">${HISTORY_ICON}</span>
      ${recent
        .map((item) => {
          const meta = [item.version, formatShortDate(item.updatedAt)].filter(Boolean).join(" · ");
          return `
            <a class="recent-chip" href="${esc(item.repoUrl)}" target="_blank" rel="noopener noreferrer">
              <span class="recent-chip-name">${esc(item.name)}</span>
              ${meta ? `<span class="recent-chip-meta">${esc(meta)}</span>` : ""}
            </a>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderActionBar(item, owner, hacsCategory) {
  return `
    <div class="card-actions">
      <a class="hacs-badge-link" href="${esc(hacsUrl(owner, item.slug, hacsCategory))}" target="_blank" rel="noopener noreferrer" title="Open repository in HACS">
        <img src="${HACS_BADGE_SRC}" alt="Open repository in HACS" loading="lazy">
      </a>
      ${
        item.demoUrl
          ? `<a class="btn-filled btn-demo" href="${esc(item.demoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Live demo" title="Live demo">${PLAY_ICON}</a>`
          : ""
      }
    </div>
  `;
}

function renderHaCardTile(item, owner) {
  const mediaHtml = item.poster
    ? `
      <div class="card-media" data-poster="${esc(item.poster)}" data-gif="${esc(item.gifUrl || "")}" data-title="${esc(item.name)}">
        <img src="${esc(item.poster)}" alt="${esc(item.name)}" loading="lazy">
        ${item.gifUrl ? '<span class="media-spinner" aria-hidden="true"></span>' : ""}
        ${item.gifUrl ? '<span class="media-badge">GIF</span>' : ""}
        ${
          item.gifUrl
            ? `<button type="button" class="media-expand-btn" aria-label="Expand preview" title="Expand">${EXPAND_ICON}</button>`
            : ""
        }
      </div>
    `
    : `<div class="card-media"><div class="card-media-fallback">${LOVELACE_ICON}</div></div>`;

  return `
    <article class="project-card">
      ${mediaHtml}
      <div class="card-body">
        <div class="card-head">
          <a class="card-repo-link" href="${esc(item.repoUrl)}" target="_blank" rel="noopener noreferrer" title="${esc(item.name)}">
            <span class="card-app-icon">${LOVELACE_ICON}</span>
            <h3 class="card-title">${esc(item.name)}</h3>
          </a>
          ${
            item.version
              ? `<a class="version-pill" href="${esc(releaseUrl(item.repoUrl, item.version))}" target="_blank" rel="noopener noreferrer" title="Release notes">${esc(item.version)}</a>`
              : ""
          }
        </div>
        ${item.description ? `<p class="card-desc">${esc(item.description)}</p>` : ""}
        ${renderActionBar(item, owner, "plugin")}
      </div>
    </article>
  `;
}

function renderHaIntegrationTile(item, owner) {
  const iconHtml = item.iconUrl
    ? `<img src="${esc(item.iconUrl)}" alt="" loading="lazy">`
    : LOVELACE_ICON;

  const thumbHtml = item.poster
    ? `
      <div class="card-media integration-thumb" data-poster="${esc(item.poster)}" data-gif="${esc(item.gifUrl || "")}" data-title="${esc(item.name)}" title="Expand preview">
        <img src="${esc(item.poster)}" alt="${esc(item.name)}" loading="lazy">
        ${item.gifUrl ? '<span class="media-spinner" aria-hidden="true"></span>' : ""}
        ${item.gifUrl ? '<span class="media-badge">GIF</span>' : ""}
      </div>
    `
    : "";

  return `
    <article class="integration-tile">
      <div class="integration-top">
        <a class="integration-app-icon ${item.iconUrl ? "" : "is-fallback"}" href="${esc(item.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(item.name)}">
          ${iconHtml}
        </a>
        <div class="integration-info">
          <div class="integration-head">
            <a class="integration-title-link" href="${esc(item.repoUrl)}" target="_blank" rel="noopener noreferrer" title="${esc(item.name)}">
              <h3 class="card-title">${esc(item.name)}</h3>
            </a>
            ${
              item.version
                ? `<a class="version-pill" href="${esc(releaseUrl(item.repoUrl, item.version))}" target="_blank" rel="noopener noreferrer" title="Release notes">${esc(item.version)}</a>`
                : ""
            }
          </div>
          ${item.description ? `<p class="card-desc">${esc(item.description)}</p>` : ""}
        </div>
        ${thumbHtml}
      </div>
      ${renderActionBar(item, owner, "integration")}
    </article>
  `;
}

async function init() {
  initTheme();

  const main = document.getElementById("app-main");
  let catalog;

  try {
    const res = await fetch("data/catalog.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    catalog = await res.json();
  } catch (err) {
    main.innerHTML = `<div class="status-card"><h1>Unable to load catalog</h1><p>${esc(err.message)}</p></div>`;
    return;
  }

  const owner = catalog.owner || "Projects";
  document.title = `@${owner}`;
  document.getElementById("brand-handle").textContent = `@${owner}`;
  document.getElementById("github-profile-link").href = `https://github.com/${owner}`;
  renderSyncFooter(catalog.generatedAt);

  const items = catalog.items || [];
  const populatedTabs = TAB_CONFIG.filter((t) => items.some((item) => item.tab === t.id));

  const tabsList = document.getElementById("tabs-list");
  let activeTab = populatedTabs[0]?.id || "ha";

  function renderTabContent(tabId) {
    activeTab = tabId;
    document.documentElement.dataset.tab = tabId;

    tabsList.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.tabId === tabId));
    });

    const tabItems = items.filter((item) => item.tab === tabId);
    let html = renderRecentStrip(items);

    if (tabId === "ha") {
      const cards = tabItems.filter((i) => i.section === "card");
      const integrations = tabItems.filter((i) => i.section === "integration");

      if (cards.length) {
        html += `
          <section class="section-block" aria-label="Lovelace Cards">
            <h2 class="section-header">
              <span class="section-header-icon">${LOVELACE_ICON}</span>
              <span>Cards</span>
              <span class="section-count">${cards.length}</span>
            </h2>
            <div class="cards-grid">
              ${cards.map((item) => renderHaCardTile(item, owner)).join("")}
            </div>
          </section>
        `;
      }

      if (integrations.length) {
        html += `
          <section class="section-block" aria-label="Custom Integrations">
            <h2 class="section-header">
              <span class="section-header-icon">${PUZZLE_ICON}</span>
              <span>Integrations</span>
              <span class="section-count">${integrations.length}</span>
            </h2>
            <div class="integrations-grid">
              ${integrations.map((item) => renderHaIntegrationTile(item, owner)).join("")}
            </div>
          </section>
        `;
      }
    }

    main.innerHTML = html;
    setupMediaPlayback(main);
  }

  tabsList.innerHTML = populatedTabs
    .map((tab) => {
      const count = items.filter((i) => i.tab === tab.id).length;
      return `
        <button class="tab-btn" role="tab" type="button" data-tab-id="${tab.id}" aria-selected="false">
          <span class="tab-icon">${tab.icon}</span>
          <span>${tab.label}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    })
    .join("");

  tabsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (btn) renderTabContent(btn.dataset.tabId);
  });

  renderTabContent(activeTab);
}

init();

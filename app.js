const HA_ICON =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z"/>' +
  '<path d="M12 21V11M12 17.5 8.8 13.8M12 16l3.2-3.2"/>' +
  '<circle cx="12" cy="9.5" r="1.4" fill="currentColor" stroke="none"/>' +
  '<circle cx="8" cy="13" r="1.4" fill="currentColor" stroke="none"/>' +
  '<circle cx="16" cy="12" r="1.4" fill="currentColor" stroke="none"/>' +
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

const TAB_CONFIG = [
  { id: "ha", label: "Home Assistant", icon: HA_ICON },
  { id: "pwa", label: "Apps & PWAs", icon: PWA_ICON },
  { id: "game", label: "Games", icon: GAME_ICON },
];

const SUN_ICON = '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM4.22 5.64a1 1 0 0 1 1.42 0l1.41 1.41a1 1 0 1 1-1.41 1.42L4.22 7.05a1 1 0 0 1 0-1.41zm12.73 12.73a1 1 0 0 1 1.41 0l1.42 1.41a1 1 0 1 1-1.42 1.42l-1.41-1.42a1 1 0 0 1 0-1.41zM2 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1zm17 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM5.64 19.78a1 1 0 0 1 0-1.41l1.41-1.42a1 1 0 1 1 1.42 1.42l-1.42 1.41a1 1 0 0 1-1.41 0zM18.36 7.05a1 1 0 0 1 0-1.41l1.42-1.42a1 1 0 1 1 1.41 1.42l-1.41 1.41a1 1 0 0 1-1.42 0z"/>';
const MOON_ICON = '<path d="M12.3 2a10 10 0 1 0 9.7 12.2 1 1 0 0 0-1.3-1.15A7.5 7.5 0 0 1 10.95 3.3 1 1 0 0 0 12.3 2z"/>';

function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const current = saved || (prefersDark ? "dark" : "light");

  applyTheme(current);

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

async function init() {
  initTheme();

  const main = document.getElementById("app-main");
  let catalog;

  try {
    const res = await fetch("data/catalog.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    catalog = await res.json();
  } catch (err) {
    main.innerHTML = `<div class="status-card"><h1>Unable to load catalog</h1><p>${err.message}</p></div>`;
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
    const cards = tabItems.filter((i) => i.section === "card").length;
    const integrations = tabItems.filter((i) => i.section === "integration").length;
    const tabMeta = TAB_CONFIG.find((t) => t.id === tabId);

    main.innerHTML = `
      <div class="status-card">
        <h1>${tabMeta?.label || tabId}</h1>
        <p>Shell verified — loaded <strong>${tabItems.length}</strong> projects from <code>data/catalog.json</code>${
          tabId === "ha" ? ` (${cards} Cards, ${integrations} Integrations)` : ""
        }.</p>
      </div>
    `;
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

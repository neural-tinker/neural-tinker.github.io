const TAB_CONFIG = [
  { id: "ha", label: "Home Assistant" },
  { id: "pwa", label: "Apps & PWAs" },
  { id: "game", label: "Games" },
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

function formatSyncDate(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  return `Catalog synced ${date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
}

async function init() {
  initTheme();
  document.getElementById("footer-domain").textContent = window.location.hostname || "localhost";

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
  document.getElementById("footer-sync").textContent = formatSyncDate(catalog.generatedAt);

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

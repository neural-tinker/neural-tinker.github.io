import { mkdir, writeFile } from "node:fs/promises";

const OWNER = process.env.GITHUB_REPOSITORY_OWNER;
const TOKEN = process.env.GITHUB_TOKEN;

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "github-pages-hub-builder",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function getJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) return null;
  return res.json();
}

async function urlExists(url) {
  const res = await fetch(url, { method: "HEAD" });
  return res.ok;
}

function classify(topics = []) {
  const set = new Set(topics.map((t) => t.toLowerCase()));
  if (set.has("custom-integration")) return { tab: "ha", section: "integration" };
  if (set.has("lovelace-card")) return { tab: "ha", section: "card" };
  if (set.has("pwa")) return { tab: "pwa", section: "pwa" };
  if (set.has("game")) return { tab: "game", section: "game" };
  return null;
}

const repos = await getJson(
  `https://api.github.com/users/${OWNER}/repos?type=owner&per_page=100&sort=pushed`
);

if (!Array.isArray(repos)) {
  throw new Error("Failed to fetch repository list from GitHub API.");
}

const items = [];

for (const repo of repos) {
  if (repo.fork || repo.archived || repo.private) continue;
  if (repo.name.toLowerCase() === `${OWNER.toLowerCase()}.github.io`) continue;

  const category = classify(repo.topics);
  if (!category) continue;

  const branch = repo.default_branch || "main";
  const rawBase = `https://raw.githubusercontent.com/${OWNER}/${repo.name}/${branch}`;

  const [release, hacs] = await Promise.all([
    getJson(`https://api.github.com/repos/${OWNER}/${repo.name}/releases/latest`),
    getJson(`${rawBase}/hacs.json`),
  ]);

  const gifUrl = `${rawBase}/dist/${repo.name}-story.gif`;
  const hasGif = await urlExists(gifUrl);

  items.push({
    slug: repo.name,
    name: hacs?.name || repo.name,
    description: repo.description || "",
    tab: category.tab,
    section: category.section,
    version: release?.tag_name || null,
    updatedAt: release?.published_at || repo.pushed_at,
    repoUrl: repo.html_url,
    demoUrl: repo.homepage || null,
    gifUrl: hasGif ? gifUrl : null,
    stars: repo.stargazers_count,
  });
}

items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

await mkdir("data", { recursive: true });
await writeFile(
  "data/catalog.json",
  JSON.stringify({ generatedAt: new Date().toISOString(), owner: OWNER, items }, null, 2) + "\n"
);

console.log(`Wrote ${items.length} projects to data/catalog.json`);

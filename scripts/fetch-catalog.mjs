import { execFile } from "node:child_process";
import { mkdir, rm, stat, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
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

async function extractPoster(slug, gifUrl) {
  const res = await fetch(gifUrl);
  if (!res.ok) return null;

  const tmpGif = `/tmp/${slug}.gif`;
  const posterPath = `media/${slug}.webp`;

  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(tmpGif, buf);

  // Extract frame 1 -> static WebP thumbnail
  await execFileAsync("ffmpeg", [
    "-y",
    "-i", tmpGif,
    "-vframes", "1",
    "-vf", "scale='min(960,iw)':-1:flags=lanczos",
    "-q:v", "82",
    posterPath,
  ]);

  const posterStat = await stat(posterPath);
  await rm(tmpGif, { force: true });

  const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
  console.log(`  ${slug}: ${kb(buf.length)} GIF -> ${kb(posterStat.size)} WebP poster`);

  return posterPath;
}

async function findIntegrationIcon(repoName, branch) {
  const entries = await getJson(
    `https://api.github.com/repos/${OWNER}/${repoName}/contents/custom_components`
  );
  if (!Array.isArray(entries)) return null;

  const domainDir = entries.find((e) => e.type === "dir");
  if (!domainDir) return null;

  const candidate = `https://raw.githubusercontent.com/${OWNER}/${repoName}/${branch}/custom_components/${domainDir.name}/brand/icon@2x.png`;
  return (await urlExists(candidate)) ? candidate : null;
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

await rm("media", { recursive: true, force: true });
await mkdir("media", { recursive: true });

const items = [];

for (const repo of repos) {
  if (repo.fork || repo.archived || repo.private) continue;
  if (repo.name.toLowerCase() === `${OWNER.toLowerCase()}.github.io`) continue;

  const category = classify(repo.topics);
  if (!category) continue;

  const branch = repo.default_branch || "main";
  const rawBase = `https://raw.githubusercontent.com/${OWNER}/${repo.name}/${branch}`;

  const [release, hacs, iconUrl] = await Promise.all([
    getJson(`https://api.github.com/repos/${OWNER}/${repo.name}/releases/latest`),
    getJson(`${rawBase}/hacs.json`),
    category.section === "integration" ? findIntegrationIcon(repo.name, branch) : null,
  ]);

  const gifUrl = `${rawBase}/dist/${repo.name}-story.gif`;
  const poster = await extractPoster(repo.name, gifUrl);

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
    gifUrl: poster ? gifUrl : null,
    poster,
    iconUrl,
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

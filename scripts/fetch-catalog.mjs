import { execFile } from "node:child_process";
import { mkdir, rm, stat, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const OWNER = process.env.GITHUB_REPOSITORY_OWNER || "neural-tinker";
const TOKEN = process.env.GITHUB_TOKEN;

const apiHeaders = {
  Accept: "application/vnd.github+json",
  "User-Agent": "github-pages-hub-builder",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function getJson(url) {
  const isApi = url.startsWith("https://api.github.com/");
  if (isApi && !TOKEN) {
    try {
      const endpoint = url.replace("https://api.github.com/", "");
      const { stdout } = await execFileAsync("gh", ["api", endpoint], {
        maxBuffer: 10 * 1024 * 1024,
      });
      return JSON.parse(stdout);
    } catch {
      return null;
    }
  }
  const res = await fetch(url, isApi ? { headers: apiHeaders } : undefined);
  if (!res.ok) return null;
  return res.json();
}

async function urlExists(url) {
  const res = await fetch(url, { method: "HEAD" });
  return res.ok;
}

function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };

  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
  else if (max === gn) h = ((bn - rn) / d + 2) / 6;
  else h = ((rn - gn) / d + 4) / 6;

  return { h: Math.round(h * 360) % 360, s, l };
}

function fallbackHueFromSlug(slug) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

async function extractSeedHue(imagePathOrUrl, slug) {
  if (!imagePathOrUrl) return fallbackHueFromSlug(slug);
  try {
    const { stdout } = await execFileAsync(
      "ffmpeg",
      [
        "-v", "error",
        "-i", imagePathOrUrl,
        "-vframes", "1",
        "-vf", "scale=24:24:flags=area",
        "-f", "rawvideo",
        "-pix_fmt", "rgb24",
        "pipe:1",
      ],
      { encoding: "buffer", maxBuffer: 1024 * 1024 }
    );

    // Accumulate weighted chroma buckets across 12 hue bins (30 deg each)
    const bins = Array.from({ length: 12 }, () => ({ weight: 0, sin: 0, cos: 0 }));
    let totalWeight = 0;

    for (let i = 0; i + 2 < stdout.length; i += 3) {
      const r = stdout[i];
      const g = stdout[i + 1];
      const b = stdout[i + 2];
      const { h, s, l } = rgbToHsl(r, g, b);

      // Ignore near-black, near-white, and desaturated UI background pixels
      if (s < 0.22 || l < 0.14 || l > 0.88) continue;
      const lumFactor = 1 - Math.abs(l - 0.52);
      const w = s * s * Math.max(0.2, lumFactor);
      const bin = Math.floor(h / 30) % 12;
      const rad = (h * Math.PI) / 180;
      bins[bin].weight += w;
      bins[bin].sin += Math.sin(rad) * w;
      bins[bin].cos += Math.cos(rad) * w;
      totalWeight += w;
    }

    if (totalWeight < 0.05) return fallbackHueFromSlug(slug);
    const best = bins.reduce((a, b) => (b.weight > a.weight ? b : a), bins[0]);
    const angle = Math.round((Math.atan2(best.sin, best.cos) * 180) / Math.PI);
    return ((angle % 360) + 360) % 360;
  } catch {
    return fallbackHueFromSlug(slug);
  }
}

async function extractMedia(slug, gifUrl) {
  const res = await fetch(gifUrl);
  if (!res.ok) return { poster: null, video: null };

  const tmpGif = `/tmp/${slug}.gif`;
  const posterPath = `media/${slug}.webp`;
  const videoPath = `media/${slug}.mp4`;

  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(tmpGif, buf);

  // 1. Extract frame 1 -> crisp static WebP poster
  await execFileAsync("ffmpeg", [
    "-y",
    "-i", tmpGif,
    "-vframes", "1",
    "-vf", "scale='min(960,iw)':-1:flags=lanczos",
    "-q:v", "82",
    posterPath,
  ]);

  // 2. Transcode animated GIF -> compact hardware-decoded H.264 MP4 loop
  let hasVideo = false;
  try {
    await execFileAsync("ffmpeg", [
      "-y",
      "-i", tmpGif,
      "-vf", "fps=20,scale='trunc(min(960,iw)/2)*2':-2:flags=lanczos",
      "-c:v", "libx264",
      "-profile:v", "main",
      "-preset", "slow",
      "-crf", "27",
      "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      "-an",
      videoPath,
    ]);
    hasVideo = true;
  } catch (err) {
    console.warn(`  ${slug}: MP4 transcode skipped (${err.message})`);
  }

  const posterStat = await stat(posterPath);
  const videoStat = hasVideo ? await stat(videoPath) : null;
  await rm(tmpGif, { force: true });

  const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
  console.log(
    `  ${slug}: ${kb(buf.length)} GIF -> ${kb(posterStat.size)} WebP` +
      (videoStat ? ` + ${kb(videoStat.size)} MP4` : "")
  );

  return {
    poster: posterPath,
    video: hasVideo ? videoPath : null,
  };
}

async function findAppIcon(repoName, branch, section) {
  const rawBase = `https://raw.githubusercontent.com/${OWNER}/${repoName}/${branch}`;

  if (section === "integration") {
    const entries = await getJson(
      `https://api.github.com/repos/${OWNER}/${repoName}/contents/custom_components`
    );
    if (Array.isArray(entries)) {
      const domainDir = entries.find((e) => e.type === "dir");
      if (domainDir) {
        for (const file of ["icon@2x.png", "icon.png"]) {
          const candidate = `${rawBase}/custom_components/${domainDir.name}/brand/${file}`;
          if (await urlExists(candidate)) return candidate;
        }
      }
    }
  }

  for (const relPath of ["brand/icon@2x.png", "brand/icon.png", "docs/icon.png", "docs/icon.svg", "icon.png"]) {
    const candidate = `${rawBase}/${relPath}`;
    if (await urlExists(candidate)) return candidate;
  }

  return null;
}

function formatScreenshotLabel(filename) {
  return filename
    .replace(/\.(png|webp|jpe?g)$/i, "")
    .replace(/^\d+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

async function inspectDistAssets(repoName, branch) {
  const entries = await getJson(
    `https://api.github.com/repos/${OWNER}/${repoName}/contents/dist`
  );
  if (!Array.isArray(entries)) return { hasStoryGif: false, screenshots: [] };

  const rawDist = `https://raw.githubusercontent.com/${OWNER}/${repoName}/${branch}/dist`;
  const storyName = `${repoName}-story.gif`;
  const hasStoryGif = entries.some((e) => e.type === "file" && e.name === storyName);

  const screenshots = entries
    .filter(
      (e) =>
        e.type === "file" &&
        /\.(png|webp|jpe?g)$/i.test(e.name) &&
        !/icon|logo|badge/i.test(e.name)
    )
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    .slice(0, 8)
    .map((e) => ({
      url: `${rawDist}/${e.name}`,
      label: formatScreenshotLabel(e.name),
    }));

  return { hasStoryGif, screenshots };
}

function parseReleaseNotes(body) {
  if (!body || typeof body !== "string") return [];
  const lines = body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /^[-*•]\s+/.test(l))
    .map((l) =>
      l
        .replace(/^[-*•]\s+/, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/\*+/g, "")
        .trim()
    )
    .filter(Boolean);

  if (lines.length) return lines.slice(0, 4);

  const paragraphs = body
    .split(/\r?\n\r?\n/)
    .map((p) => p.replace(/\s+/g, " ").replace(/[#*_`]/g, "").trim())
    .filter((p) => p.length > 12);

  return paragraphs.slice(0, 2);
}

function deriveTags(repo, category) {
  const hay = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();
  const tags = [];

  if (/piano|noise|audio|sound|music|speaker|mp3|wav|synth/.test(hay)) tags.push("Audio & Media");
  if (/metric|telemetry|gauge|sparkline|chart|diagnostic|rest|command/.test(hay)) tags.push("Telemetry & Tools");
  if (/grocery|aisle|receipt|manual|warranty|household|chronicle|streak|rpg/.test(hay)) tags.push("Household");
  if (/webgl|isometric|floorplan|room|3d|2\.5d|spatial|screensaver/.test(hay)) tags.push("3D & Spatial");

  if (!tags.length) {
    if (category.section === "integration") tags.push("Integration");
    else if (category.section === "pwa") tags.push("Web App");
    else tags.push("Dashboard");
  }
  return tags.slice(0, 2);
}

const RESERVED_SLUGS = new Set(["ha", "pwa", "data", "media", "scripts"]);

function classify(topics = []) {
  const set = new Set(topics.map((t) => t.toLowerCase()));
  if (set.has("custom-integration")) return { tab: "ha", section: "integration" };
  if (set.has("lovelace-card")) return { tab: "ha", section: "card" };
  if (set.has("pwa") || set.has("webapp") || set.has("web-app")) return { tab: "pwa", section: "pwa" };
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
  if (RESERVED_SLUGS.has(repo.name.toLowerCase())) continue;

  const category = classify(repo.topics);
  if (!category) continue;

  const branch = repo.default_branch || "main";
  const rawBase = `https://raw.githubusercontent.com/${OWNER}/${repo.name}/${branch}`;

  const [release, hacs, iconUrl, distAssets] = await Promise.all([
    getJson(`https://api.github.com/repos/${OWNER}/${repo.name}/releases/latest`),
    getJson(`${rawBase}/hacs.json`),
    findAppIcon(repo.name, branch, category.section),
    inspectDistAssets(repo.name, branch),
  ]);

  const gifUrl = `${rawBase}/dist/${repo.name}-story.gif`;
  const media = await extractMedia(repo.name, gifUrl);

  let seedHue = await extractSeedHue(media.poster || iconUrl, repo.name);
  if (iconUrl && !media.poster) {
    seedHue = await extractSeedHue(iconUrl, repo.name);
  }
  const ignoredTopics = new Set([
    repo.name.toLowerCase(),
    "hacs",
    "home-assistant",
    "home-assistant-dashboard",
    "lovelace",
    "lovelace-card",
    "custom-integration",
  ]);
  const topics = (repo.topics || []).filter((t) => !ignoredTopics.has(t.toLowerCase()));

  items.push({
    slug: repo.name,
    name: hacs?.name || repo.name,
    description: repo.description || "",
    tab: category.tab,
    section: category.section,
    tags: deriveTags(repo, category),
    topics,
    version: release?.tag_name || null,
    releaseNotes: parseReleaseNotes(release?.body),
    updatedAt: release?.published_at || repo.pushed_at,
    createdAt: repo.created_at || null,
    repoUrl: repo.html_url,
    demoUrl: repo.homepage || null,
    gifUrl: media.poster ? gifUrl : null,
    poster: media.poster,
    video: media.video,
    screenshots: distAssets.screenshots,
    iconUrl,
    seedHue,
    stars: repo.stargazers_count || 0,
    license: repo.license?.spdx_id || null,
  });
}

items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

await mkdir("data", { recursive: true });
await writeFile(
  "data/catalog.json",
  JSON.stringify({ generatedAt: new Date().toISOString(), owner: OWNER, items }, null, 2) + "\n"
);

console.log(`Wrote ${items.length} projects to data/catalog.json`);

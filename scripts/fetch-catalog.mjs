import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const OWNER = process.env.GITHUB_REPOSITORY_OWNER || "neural-tinker";
const TOKEN = process.env.GITHUB_TOKEN;
const FORCE_TRANSCODE = process.argv.includes("--force");

const apiHeaders = {
  Accept: "application/vnd.github+json",
  "Cache-Control": "no-cache",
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
  const res = await fetch(url, isApi ? { headers: apiHeaders } : { cache: "no-cache" });
  if (!res.ok) return null;
  return res.json();
}

async function fetchGitBlobBuffer(repoName, blobSha, fallbackUrl) {
  const endpoint = `repos/${OWNER}/${repoName}/git/blobs/${blobSha}`;
  if (TOKEN) {
    const res = await fetch(`https://api.github.com/${endpoint}`, {
      headers: {
        ...apiHeaders,
        Accept: "application/vnd.github.raw+json",
      },
    });
    if (res.ok) {
      return Buffer.from(await res.arrayBuffer());
    }
  } else {
    try {
      const { stdout } = await execFileAsync(
        "gh",
        ["api", "-H", "Accept: application/vnd.github.raw+json", endpoint],
        { encoding: "buffer", maxBuffer: 50 * 1024 * 1024 }
      );
      if (stdout?.length) return stdout;
    } catch {
      // Fall through to direct fetch fallback when gh is unavailable
    }
  }

  if (!fallbackUrl) return null;
  const fallbackRes = await fetch(fallbackUrl, { cache: "no-cache" });
  if (!fallbackRes.ok) return null;
  return Buffer.from(await fallbackRes.arrayBuffer());
}

async function fileExists(path) {
  try {
    const s = await stat(path);
    return s.isFile() && s.size > 0;
  } catch {
    return false;
  }
}

function shortSha(sha) {
  return typeof sha === "string" && sha.length ? sha.slice(0, 10) : "";
}

function latestIsoDate(...dates) {
  let best = null;
  let bestMs = -Infinity;
  for (const d of dates) {
    if (!d) continue;
    const ms = Date.parse(d);
    if (Number.isFinite(ms) && ms > bestMs) {
      bestMs = ms;
      best = d;
    }
  }
  return best;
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

async function resolveMedia({ slug, storyGif, fallbackGifUrl, prevItem, activeMediaFiles }) {
  if (!storyGif?.sha) {
    return { poster: null, video: null, posterDiskPath: null, reused: false };
  }

  const ver = shortSha(storyGif.sha);
  const posterFile = `${slug}.webp`;
  const videoFile = `${slug}.mp4`;
  const posterPath = `media/${posterFile}`;
  const videoPath = `media/${videoFile}`;

  const hasPosterOnDisk = await fileExists(posterPath);
  const hasVideoOnDisk = await fileExists(videoPath);
  const prevExpectedVideo = prevItem ? Boolean(prevItem.video) : true;

  if (
    !FORCE_TRANSCODE &&
    prevItem?.storyGifSha === storyGif.sha &&
    hasPosterOnDisk &&
    (!prevExpectedVideo || hasVideoOnDisk)
  ) {
    activeMediaFiles.add(posterFile);
    if (hasVideoOnDisk) activeMediaFiles.add(videoFile);
    console.log(`  ${slug}: story GIF unchanged (${ver}), reusing cached media`);
    return {
      poster: `${posterPath}?v=${ver}`,
      video: hasVideoOnDisk ? `${videoPath}?v=${ver}` : null,
      posterDiskPath: posterPath,
      reused: true,
    };
  }

  const buf = await fetchGitBlobBuffer(slug, storyGif.sha, `${fallbackGifUrl}?v=${ver}`);
  if (!buf) {
    return { poster: null, video: null, posterDiskPath: null, reused: false };
  }

  const tmpGif = `/tmp/${slug}-${ver}.gif`;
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
  await rm(videoPath, { force: true });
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

  activeMediaFiles.add(posterFile);
  if (hasVideo) activeMediaFiles.add(videoFile);

  const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
  console.log(
    `  ${slug}: ${kb(buf.length)} GIF (${ver}) -> ${kb(posterStat.size)} WebP` +
      (videoStat ? ` + ${kb(videoStat.size)} MP4` : "")
  );

  return {
    poster: `${posterPath}?v=${ver}`,
    video: hasVideo ? `${videoPath}?v=${ver}` : null,
    posterDiskPath: posterPath,
    reused: false,
  };
}

async function findAppIcon(repoName, branch, section) {
  const rawBase = `https://raw.githubusercontent.com/${OWNER}/${repoName}/${branch}`;
  const refQuery = `?ref=${encodeURIComponent(branch)}`;

  if (section === "integration") {
    const entries = await getJson(
      `https://api.github.com/repos/${OWNER}/${repoName}/contents/custom_components${refQuery}`
    );
    if (Array.isArray(entries)) {
      const domainDir = entries.find((e) => e.type === "dir");
      if (domainDir) {
        const brandEntries = await getJson(
          `https://api.github.com/repos/${OWNER}/${repoName}/contents/custom_components/${domainDir.name}/brand${refQuery}`
        );
        if (Array.isArray(brandEntries)) {
          for (const file of ["icon@2x.png", "icon.png"]) {
            const hit = brandEntries.find((e) => e.type === "file" && e.name === file);
            if (hit) {
              const ver = hit.sha ? `?v=${shortSha(hit.sha)}` : "";
              return `${rawBase}/custom_components/${domainDir.name}/brand/${file}${ver}`;
            }
          }
        }
      }
    }
  }

  for (const dir of ["brand", "docs", ""]) {
    const endpoint = dir
      ? `https://api.github.com/repos/${OWNER}/${repoName}/contents/${dir}${refQuery}`
      : `https://api.github.com/repos/${OWNER}/${repoName}/contents${refQuery}`;
    const candidates =
      dir === "brand"
        ? ["icon@2x.png", "icon.png"]
        : dir === "docs"
          ? ["icon.png", "icon.svg"]
          : ["icon.png"];
    const entries = await getJson(endpoint);
    if (!Array.isArray(entries)) continue;
    for (const file of candidates) {
      const hit = entries.find((e) => e.type === "file" && e.name === file);
      if (hit) {
        const relPath = dir ? `${dir}/${file}` : file;
        const ver = hit.sha ? `?v=${shortSha(hit.sha)}` : "";
        return `${rawBase}/${relPath}${ver}`;
      }
    }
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
    `https://api.github.com/repos/${OWNER}/${repoName}/contents/dist?ref=${encodeURIComponent(branch)}`
  );
  if (!Array.isArray(entries)) return { storyGif: null, screenshots: [] };

  const rawDist = `https://raw.githubusercontent.com/${OWNER}/${repoName}/${branch}/dist`;
  const storyName = `${repoName}-story.gif`;
  const storyEntry = entries.find((e) => e.type === "file" && e.name === storyName);
  const storyGif = storyEntry?.sha
    ? { sha: storyEntry.sha, size: storyEntry.size || 0 }
    : null;

  const screenshots = entries
    .filter(
      (e) =>
        e.type === "file" &&
        /\.(png|webp|jpe?g)$/i.test(e.name) &&
        !/icon|logo|badge/i.test(e.name)
    )
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
    .slice(0, 8)
    .map((e) => {
      const ver = e.sha ? `?v=${shortSha(e.sha)}` : "";
      return {
        url: `${rawDist}/${e.name}${ver}`,
        label: formatScreenshotLabel(e.name),
      };
    });

  return { storyGif, screenshots };
}

async function fetchStoryGifUpdatedAt(repoName, branch) {
  const commits = await getJson(
    `https://api.github.com/repos/${OWNER}/${repoName}/commits?path=${encodeURIComponent(
      `dist/${repoName}-story.gif`
    )}&sha=${encodeURIComponent(branch)}&per_page=1`
  );
  if (Array.isArray(commits) && commits[0]?.commit) {
    return commits[0].commit.committer?.date || commits[0].commit.author?.date || null;
  }
  return null;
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

let prevCatalog = null;
try {
  prevCatalog = JSON.parse(await readFile("data/catalog.json", "utf8"));
} catch {
  prevCatalog = null;
}
const prevBySlug = new Map(
  Array.isArray(prevCatalog?.items) ? prevCatalog.items.map((item) => [item.slug, item]) : []
);

const repos = await getJson(
  `https://api.github.com/users/${OWNER}/repos?type=owner&per_page=100&sort=pushed`
);

if (!Array.isArray(repos)) {
  throw new Error("Failed to fetch repository list from GitHub API.");
}

await mkdir("media", { recursive: true });
const activeMediaFiles = new Set();
const items = [];

for (const repo of repos) {
  if (repo.fork || repo.archived || repo.private) continue;
  if (repo.name.toLowerCase() === `${OWNER.toLowerCase()}.github.io`) continue;
  if (RESERVED_SLUGS.has(repo.name.toLowerCase())) continue;

  const category = classify(repo.topics);
  if (!category) continue;

  const branch = repo.default_branch || "main";
  const rawBase = `https://raw.githubusercontent.com/${OWNER}/${repo.name}/${branch}`;
  const prevItem = prevBySlug.get(repo.name) || null;

  // Home Assistant Marketplace still reads repository display metadata from hacs.json
  const [release, marketplaceMeta, iconUrl, distAssets] = await Promise.all([
    getJson(`https://api.github.com/repos/${OWNER}/${repo.name}/releases/latest`),
    getJson(`${rawBase}/hacs.json`),
    findAppIcon(repo.name, branch, category.section),
    inspectDistAssets(repo.name, branch),
  ]);

  const storyGif = distAssets.storyGif;
  const storyGifUpdatedAt = storyGif
    ? await fetchStoryGifUpdatedAt(repo.name, branch)
    : null;

  const fallbackGifUrl = `${rawBase}/dist/${repo.name}-story.gif`;
  const media = await resolveMedia({
    slug: repo.name,
    storyGif,
    fallbackGifUrl,
    prevItem,
    activeMediaFiles,
  });

  const seedSource = media.posterDiskPath || iconUrl;
  let seedHue =
    media.reused && Number.isFinite(prevItem?.seedHue)
      ? prevItem.seedHue
      : await extractSeedHue(seedSource, repo.name);
  if (iconUrl && !media.posterDiskPath && !(media.reused && Number.isFinite(prevItem?.seedHue))) {
    seedHue = await extractSeedHue(iconUrl, repo.name);
  }

  const ignoredTopics = new Set([
    repo.name.toLowerCase(),
    "hacs",
    "marketplace",
    "home-assistant",
    "home-assistant-marketplace",
    "home-assistant-dashboard",
    "lovelace",
    "lovelace-card",
    "custom-integration",
  ]);
  const topics = (repo.topics || []).filter((t) => !ignoredTopics.has(t.toLowerCase()));
  const gifVer = storyGif?.sha ? `?v=${shortSha(storyGif.sha)}` : "";

  items.push({
    slug: repo.name,
    name: marketplaceMeta?.name || repo.name,
    description: repo.description || "",
    tab: category.tab,
    section: category.section,
    tags: deriveTags(repo, category),
    topics,
    version: release?.tag_name || null,
    releaseNotes: parseReleaseNotes(release?.body),
    updatedAt: latestIsoDate(release?.published_at, storyGifUpdatedAt) || repo.pushed_at,
    createdAt: repo.created_at || null,
    repoUrl: repo.html_url,
    demoUrl: repo.homepage || null,
    storyGifSha: storyGif?.sha || null,
    storyGifUpdatedAt,
    gifUrl: media.poster ? `${fallbackGifUrl}${gifVer}` : null,
    poster: media.poster,
    video: media.video,
    screenshots: distAssets.screenshots,
    iconUrl,
    seedHue,
    stars: repo.stargazers_count || 0,
    license: repo.license?.spdx_id || null,
  });
}

const existingMedia = await readdir("media").catch(() => []);
for (const file of existingMedia) {
  if (!activeMediaFiles.has(file)) {
    await rm(`media/${file}`, { force: true });
    console.log(`  Removed orphaned media/${file}`);
  }
}

items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

const prevItemsJson = Array.isArray(prevCatalog?.items)
  ? JSON.stringify(prevCatalog.items)
  : null;
const nextItemsJson = JSON.stringify(items);
const generatedAt =
  !FORCE_TRANSCODE &&
  prevCatalog?.generatedAt &&
  prevCatalog?.owner === OWNER &&
  prevItemsJson === nextItemsJson
    ? prevCatalog.generatedAt
    : new Date().toISOString();

await mkdir("data", { recursive: true });
await writeFile(
  "data/catalog.json",
  JSON.stringify({ generatedAt, owner: OWNER, items }, null, 2) + "\n"
);

console.log(`Wrote ${items.length} projects to data/catalog.json`);

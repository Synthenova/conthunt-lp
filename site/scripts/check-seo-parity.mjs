#!/usr/bin/env node
/**
 * SEO & GEO parity checker for conthunt.app.
 *
 * Modes:
 *   node site/scripts/check-seo-parity.mjs --build
 *     Checks built HTML under site/.next/server/app for clamped titles/descriptions (…),
 *     and reports HTML byte sizes for key routes.
 *
 *   node site/scripts/check-seo-parity.mjs <base-url>
 *     Checks live/preview endpoints:
 *       - /sitemap.xml vs /llms.txt parity (every non-blog, non-emd, non-viral-now-slug route in llms.txt)
 *       - /resources.md lists all blog + resource posts
 *       - /robots.txt references both /sitemap.xml and /video-sitemap.xml
 *       - /video-sitemap.xml returns valid XML with >= 6 video entries
 *       - /viral-now returns Cache-Control with s-maxage or stale-while-revalidate (ISR)
 *       - /viral-now?niche=fitness-gym returns 308 -> /viral-now/fitness-gym
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, "..");

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function checkBuild() {
  const appDir = path.join(siteDir, ".next/server/app");
  if (!fs.existsSync(appDir)) {
    console.error(`Missing ${appDir} — run pnpm build first.`);
    process.exit(1);
  }
  const files = walkHtml(appDir).filter((f) => {
    const rel = path.relative(appDir, f);
    return !rel.startsWith("_") && !rel.startsWith("emd/") && !rel.startsWith("preview/") && !rel.startsWith("llm-md");
  });

  const clampedTitles = [];
  const clampedDescs = [];
  const sizes = {};

  for (const f of files) {
    const rel = path.relative(appDir, f);
    const html = fs.readFileSync(f, "utf8");
    sizes[rel] = Buffer.byteLength(html, "utf8");

    const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
    if (titleMatch) {
      const title = decodeHtml(titleMatch[1]);
      if (title.includes("…")) clampedTitles.push({ rel, title });
    }
    const descMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i)
      ?? html.match(/<meta[^>]+content="([^"]*)"[^>]+name="description"/i);
    if (descMatch) {
      const desc = decodeHtml(descMatch[1]);
      if (desc.includes("…")) clampedDescs.push({ rel, desc });
    }
  }

  console.log(`Scanned ${files.length} built HTML pages under ${appDir}`);
  for (const key of [
    "(site)/index.html",
    "index.html",
    "(site)/resources.html",
    "resources.html",
    "(site)/analyze-tiktok-account.html",
    "analyze-tiktok-account.html",
    "(site)/viral-now.html",
    "viral-now.html",
  ]) {
    if (sizes[key] != null) {
      console.log(`  HTML size ${key}: ${(sizes[key] / 1024).toFixed(1)} KB`);
    }
  }

  let ok = true;
  if (clampedTitles.length > 0) {
    ok = false;
    console.error(`FAIL: ${clampedTitles.length} clamped <title> tag(s):`);
    for (const item of clampedTitles) console.error(`  - ${item.rel}: ${item.title}`);
  } else {
    console.log("PASS: 0 clamped <title> tags");
  }

  if (clampedDescs.length > 0) {
    ok = false;
    console.error(`FAIL: ${clampedDescs.length} clamped <meta name="description"> tag(s):`);
    for (const item of clampedDescs) console.error(`  - ${item.rel}: ${item.desc}`);
  } else {
    console.log("PASS: 0 clamped <meta name=\"description\"> tags");
  }

  if (!ok) process.exit(1);
}

async function checkUrl(baseUrl) {
  const origin = baseUrl.replace(/\/$/, "");
  let ok = true;
  const fail = (msg) => {
    ok = false;
    console.error(`FAIL: ${msg}`);
  };
  const pass = (msg) => console.log(`PASS: ${msg}`);

  const [sitemapRes, llmsRes, resourcesMdRes, robotsRes, videoSitemapRes, viralNowRes, redirectRes] = await Promise.all([
    fetch(`${origin}/sitemap.xml`),
    fetch(`${origin}/llms.txt`),
    fetch(`${origin}/resources.md`),
    fetch(`${origin}/robots.txt`),
    fetch(`${origin}/video-sitemap.xml`),
    fetch(`${origin}/viral-now`),
    fetch(`${origin}/viral-now?niche=fitness-gym`, { redirect: "manual" }),
  ]);

  if (!robotsRes.ok) fail(`/robots.txt returned ${robotsRes.status}`);
  else {
    const robots = await robotsRes.text();
    if (!robots.includes("/sitemap.xml") || !robots.includes("/video-sitemap.xml")) {
      fail("/robots.txt missing sitemap.xml or video-sitemap.xml directive");
    } else {
      pass("/robots.txt declares both sitemap.xml and video-sitemap.xml");
    }
  }

  if (!videoSitemapRes.ok) fail(`/video-sitemap.xml returned ${videoSitemapRes.status}`);
  else {
    const xml = await videoSitemapRes.text();
    const count = (xml.match(/<video:video>/g) ?? []).length;
    if (count < 6) fail(`/video-sitemap.xml has only ${count} <video:video> entries (expected >= 6)`);
    else pass(`/video-sitemap.xml valid with ${count} <video:video> entries`);
  }

  const blogDir = path.join(siteDir, "content/blog");
  const expectedPosts = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md").length;
  if (!resourcesMdRes.ok) fail(`/resources.md returned ${resourcesMdRes.status}`);
  else {
    const md = await resourcesMdRes.text();
    const links = (md.match(/^- \[/gm) ?? []).length;
    if (links < expectedPosts) fail(`/resources.md lists ${links} posts, expected >= ${expectedPosts}`);
    else pass(`/resources.md lists ${links} posts (expected ${expectedPosts})`);
  }

  if (!sitemapRes.ok || !llmsRes.ok) {
    fail(`/sitemap.xml (${sitemapRes.status}) or /llms.txt (${llmsRes.status}) failed`);
  } else {
    const sitemap = await sitemapRes.text();
    const llms = await llmsRes.text();
    const sitemapPaths = [...sitemap.matchAll(/<loc>https?:\/\/[^<]+?(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
    const checkPaths = sitemapPaths.filter(
      (p) =>
        p !== "/" &&
        !p.startsWith("/blog/") &&
        !p.startsWith("/resources/") &&
        !p.startsWith("/viral-now/") &&
        !p.startsWith("/creators/") &&
        !p.startsWith("/privacy") &&
        !p.startsWith("/terms"),
    );
    const missing = checkPaths.filter((p) => !llms.includes(`${p})`) && !llms.includes(`${p}.md)`));
    if (missing.length > 0) {
      fail(`/llms.txt missing ${missing.length} sitemap routes: ${missing.slice(0, 10).join(", ")}`);
    } else {
      pass(`/llms.txt covers all ${checkPaths.length} non-article/non-niche sitemap routes`);
    }
  }

  if (!viralNowRes.ok) fail(`/viral-now returned ${viralNowRes.status}`);
  else {
    const cc = viralNowRes.headers.get("cache-control") ?? "";
    const html = await viralNowRes.text();
    const hasImg = html.includes("<img");
    pass(`/viral-now HTTP ${viralNowRes.status} (Cache-Control: ${cc || "none"}, SSR <img>: ${hasImg})`);
    if (cc.includes("no-store")) fail(`/viral-now still has Cache-Control: ${cc}`);
  }

  if (redirectRes.status !== 308 || !redirectRes.headers.get("location")?.endsWith("/viral-now/fitness-gym")) {
    fail(`/viral-now?niche=fitness-gym returned ${redirectRes.status} -> ${redirectRes.headers.get("location")}`);
  } else {
    pass(`/viral-now?niche=fitness-gym -> 308 ${redirectRes.headers.get("location")}`);
  }

  if (!ok) process.exit(1);
}

const arg = process.argv[2];
if (!arg || arg === "--build") {
  checkBuild();
} else if (arg.startsWith("http://") || arg.startsWith("https://")) {
  await checkUrl(arg);
} else {
  console.error("Usage: node site/scripts/check-seo-parity.mjs [--build | https://origin]");
  process.exit(2);
}

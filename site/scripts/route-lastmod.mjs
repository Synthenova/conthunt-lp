#!/usr/bin/env node
/**
 * Writes src/content/seo-growth/route-lastmod.json: { "<path>": "YYYY-MM-DD" } for the static and
 * programmatic routes in the sitemap that have no post date of their own.
 *
 * A route's date is the newest git commit date (committer date, %cs) across its source files:
 * the files directly in its src/app/(site)/<route> folder plus the content, page-component,
 * section and growth-data modules those files import. A source with uncommitted changes counts
 * as today, because it ships in the commit being prepared. Nothing is dated "now" by default:
 * a route whose sources have no git history is left out (no lastmod beats a wrong one).
 *
 * The Docker build has no .git, so the JSON is generated here and committed. Re-run before a
 * deploy that changes these pages:  node scripts/route-lastmod.mjs
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(SITE, "src/app/(site)");
const OUT = path.join(SITE, "src/content/seo-growth/route-lastmod.json");

const git = (...args) => execFileSync("git", args, { cwd: SITE, encoding: "utf8" }).trim();
const today = new Date().toISOString().slice(0, 10);
const dirty = new Set(
  git("status", "--porcelain", "--", ".")
    .split("\n")
    .filter(Boolean)
    .map((line) => path.resolve(git("rev-parse", "--show-toplevel"), line.slice(3).replace(/^"|"$/g, ""))),
);

/** Imports that shape a page's visible content. Shared layout, metadata and schema helpers are not counted. */
const CONTENT_IMPORT = /from\s+"@\/((?:content|components\/pages|components\/sections|lib\/growth)\/[^"]+)"/g;
const SKIP_IMPORT = /^lib\/growth\/(metadata|schema)$/;

function resolveImport(spec) {
  const base = path.join(SITE, "src", spec);
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, `${base}.json`, path.join(base, "index.ts"), path.join(base, "index.tsx")]) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

function sourcesFor(routeDir) {
  const dir = path.join(APP, routeDir);
  if (!existsSync(dir)) return [];
  const files = readdirSync(dir)
    .map((name) => path.join(dir, name))
    .filter((file) => statSync(file).isFile() && /\.(tsx?|mdx?)$/.test(file));
  const sources = new Set(files);
  for (const file of files) {
    for (const match of readFileSync(file, "utf8").matchAll(CONTENT_IMPORT)) {
      if (SKIP_IMPORT.test(match[1])) continue;
      const resolved = resolveImport(match[1]);
      if (resolved) sources.add(resolved);
    }
  }
  return [...sources];
}

function dateOf(file) {
  if (dirty.has(file) || [...dirty].some((d) => d.startsWith(`${file}${path.sep}`))) return today;
  const out = git("log", "-1", "--format=%cs", "--", path.relative(SITE, file));
  return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
}

function newest(files) {
  return files.map(dateOf).filter(Boolean).sort().at(-1) ?? null;
}

/** Route path -> folder under src/app/(site). Dynamic pages share their [slug] folder and data module. */
async function routes() {
  const slugs = (file, exportName) => {
    const text = readFileSync(path.join(SITE, "src/content/seo-growth", file), "utf8");
    const start = text.indexOf(`export const ${exportName}`);
    if (start < 0) throw new Error(`${exportName} not found in ${file}`);
    const rest = text.slice(start);
    const end = rest.indexOf("\n];");
    return [...rest.slice(0, end).matchAll(/^\s{4}slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
  };
  const map = {
    "/": "",
    "/pricing": "pricing",
    "/support": "support",
    "/tools": "tools",
    "/chrome-extension": "chrome-extension",
    "/tools/tiktok-engagement-rate-calculator": "tools/tiktok-engagement-rate-calculator",
    "/tools/instagram-engagement-rate-calculator": "tools/instagram-engagement-rate-calculator",
    "/integrations": "integrations",
    "/compare": "compare",
    "/data": "data",
    "/data/viral-hooks": "data/viral-hooks",
    "/data/trending-hashtags": "data/trending-hashtags",
    "/boards": "boards",
    "/creators": "creators",
    "/use-cases": "use-cases",
    "/glossary": "glossary",
    "/newsletter": "newsletter",
    "/partners": "partners",
    "/viral-index": "viral-index",
    "/about": "about",
    "/authors": "authors",
    "/editorial": "editorial",
    "/viral-now": "viral-now",
  };
  for (const slug of slugs("integrations.ts", "INTEGRATION_PAGES")) map[`/integrations/${slug}`] = "integrations/[slug]";
  for (const slug of slugs("comparisons.ts", "COMPARISON_PAGES")) map[`/compare/${slug}`] = "compare/[slug]";
  for (const slug of slugs("entities-and-hubs.ts", "USE_CASE_PAGES")) map[`/use-cases/${slug}`] = "use-cases/[slug]";
  for (const slug of slugs("entities-and-hubs.ts", "GLOSSARY_TERMS")) map[`/glossary/${slug}`] = "glossary/[slug]";
  for (const slug of slugs("analyzers-and-tools.ts", "ANALYZER_PAGES")) map[`/${slug}`] = slug;
  for (const name of ["FREE_UTILITY_PAGES", "GATED_TOOL_PAGES"]) {
    for (const slug of slugs("analyzers-and-tools.ts", name)) map[`/tools/${slug}`] = "tools/[slug]";
  }
  return map;
}

const result = {};
for (const [route, dir] of Object.entries(await routes())) {
  const date = newest(sourcesFor(dir));
  if (date) result[route] = date;
}
writeFileSync(OUT, `${JSON.stringify(result, null, 2)}\n`);
console.log(`route-lastmod: ${Object.keys(result).length} routes -> ${path.relative(SITE, OUT)}`);

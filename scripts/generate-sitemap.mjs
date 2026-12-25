#!/usr/bin/env node
/**
 * Deterministically generates `public/sitemap.xml` from:
 * - Non-redirect static routes in `src/App.tsx`
 * - Hand-written essays in `src/content/articles/*.md`
 * - Imported Medium essays in `src/content/medium/index.json` (including hreflang alternates)
 *
 * Run:
 *   node scripts/generate-sitemap.mjs          # write public/sitemap.xml
 *   node scripts/generate-sitemap.mjs --check  # exit 1 if public/sitemap.xml is out of date
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.join(__dirname, "..");

/** Authoritative sitemap host matching `links.siteUrl` in `src/data/socials.ts`. */
export const SITE_URL = "https://amsborse.github.io";

/**
 * Canonical indexable non-redirect static routes listed in `src/App.tsx`.
 * Excludes client-side redirects (`/writing`, `/contact`, `/arsenal`, `/algorithm`, `/motion`,
 * `/aether-lab`), `noindex` pages (`/experiments`, `/404`), error routes (`*`), and parameterized
 * routes (`:slug`, `:problemId`).
 */
export const STATIC_ROUTES = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/sessions",
  "/resume",
  "/learning",
  "/learning/coding-patterns",
  "/learning/coding-patterns/sliding-window",
  "/learning/system-design-concepts",
  "/learning/system-design-concepts/consistency",
  "/learning/system-design-concepts/load-balancing",
  "/learning/system-design-concepts/caching",
  "/learning/system-design-concepts/database-sharding",
  "/learning/system-design-concepts/cdn",
  "/learning/algorithm",
  "/learning/algorithm/search",
  "/learning/algorithm/graph",
  "/learning/algorithm/dp",
  "/learning/algorithm/greedy",
  "/learning/algorithm/trees",
  "/arsenal/writing",
  "/arsenal/future-projects",
  "/arsenal/algorithm",
  "/arsenal/celestial-grid",
  "/arsenal/particle-core",
  "/arsenal/anomaly-matrix",
  "/arsenal/gravity-well",
  "/arsenal/quantum-mesh",
];

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function readFrontmatterDate(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
  if (!match) return undefined;
  const line = match[1].split(/\r?\n/).find((l) => l.startsWith("date:"));
  if (!line) return undefined;
  const value = line
    .slice(line.indexOf(":") + 1)
    .trim()
    .replace(/^["']|["']$/g, "");
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

export function loadSitemapEntries(root = DEFAULT_ROOT) {
  const entries = STATIC_ROUTES.map((route) => ({
    loc: `${SITE_URL}${route}`,
    lastmod: undefined,
    alternates: [],
  }));

  const handWrittenDir = path.join(root, "src", "content", "articles");
  const handWrittenFiles = fs
    .readdirSync(handWrittenDir)
    .filter((f) => f.endsWith(".md"))
    .sort();
  for (const file of handWrittenFiles) {
    const slug = file.replace(/\.md$/i, "");
    const raw = fs.readFileSync(path.join(handWrittenDir, file), "utf8");
    entries.push({
      loc: `${SITE_URL}/arsenal/writing/${slug}`,
      lastmod: readFrontmatterDate(raw),
      alternates: [],
    });
  }

  const mediumIndexPath = path.join(root, "src", "content", "medium", "index.json");
  const medium = JSON.parse(fs.readFileSync(mediumIndexPath, "utf8"));
  const bySlug = new Map(medium.map((item) => [item.slug, item]));
  const translationsByOriginal = new Map();
  for (const item of medium) {
    if (!item.translationOf) continue;
    const list = translationsByOriginal.get(item.translationOf) ?? [];
    list.push(item);
    translationsByOriginal.set(item.translationOf, list);
  }

  const sortedMedium = [...medium].sort((a, b) => a.slug.localeCompare(b.slug));
  for (const item of sortedMedium) {
    const originalSlug = item.translationOf ?? item.slug;
    const original = bySlug.get(originalSlug);
    const translations = (translationsByOriginal.get(originalSlug) ?? []).sort((a, b) =>
      a.slug.localeCompare(b.slug)
    );
    const alternates = [];
    if (original && translations.length > 0) {
      alternates.push({
        hrefLang: original.lang || "en",
        href: `${SITE_URL}/arsenal/writing/${original.slug}`,
      });
      for (const tr of translations) {
        if (tr.lang) {
          alternates.push({
            hrefLang: tr.lang,
            href: `${SITE_URL}/arsenal/writing/${tr.slug}`,
          });
        }
      }
      alternates.push({
        hrefLang: "x-default",
        href: `${SITE_URL}/arsenal/writing/${original.slug}`,
      });
    }
    entries.push({
      loc: `${SITE_URL}/arsenal/writing/${item.slug}`,
      lastmod: /^\d{4}-\d{2}-\d{2}$/.test(item.date ?? "") ? item.date : undefined,
      alternates,
    });
  }

  return entries;
}

export function generateSitemapXml(root = DEFAULT_ROOT) {
  const entries = loadSitemapEntries(root);
  const hasAlternates = entries.some((entry) => entry.alternates.length > 0);
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>'];
  lines.push(
    hasAlternates
      ? '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
      : '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  );

  for (const entry of entries) {
    const loc = escapeXml(entry.loc);
    if (!entry.lastmod && entry.alternates.length === 0) {
      lines.push(`  <url><loc>${loc}</loc></url>`);
      continue;
    }
    lines.push("  <url>");
    lines.push(`    <loc>${loc}</loc>`);
    if (entry.lastmod) lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    for (const alt of entry.alternates) {
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hrefLang)}" href="${escapeXml(alt.href)}" />`
      );
    }
    lines.push("  </url>");
  }

  lines.push("</urlset>");
  lines.push("");
  return lines.join("\n");
}

function main() {
  const check = process.argv.includes("--check");
  const outPath = path.join(DEFAULT_ROOT, "public", "sitemap.xml");
  const xml = generateSitemapXml(DEFAULT_ROOT);
  if (check) {
    const current = fs.existsSync(outPath) ? fs.readFileSync(outPath, "utf8") : "";
    if (current !== xml) {
      console.error("public/sitemap.xml is out of date. Run: node scripts/generate-sitemap.mjs");
      process.exit(1);
    }
    console.log(
      `public/sitemap.xml is up to date (${loadSitemapEntries(DEFAULT_ROOT).length} URLs).`
    );
    return;
  }
  fs.writeFileSync(outPath, xml, "utf8");
  console.log(`Wrote ${loadSitemapEntries(DEFAULT_ROOT).length} URLs to public/sitemap.xml.`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}

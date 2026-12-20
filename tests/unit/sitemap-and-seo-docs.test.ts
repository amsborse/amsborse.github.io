import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { generateSitemapXml, SITE_URL, STATIC_ROUTES } from "../../scripts/generate-sitemap.mjs";

const ROOT = process.cwd();
const SITEMAP_PATH = path.join(ROOT, "public/sitemap.xml");
const ROBOTS_PATH = path.join(ROOT, "public/robots.txt");
const APP_PATH = path.join(ROOT, "src/App.tsx");
const MEDIUM_INDEX_PATH = path.join(ROOT, "src/content/medium/index.json");
const MEDIUM_REPORT_PATH = path.join(ROOT, "src/content/medium/import-report.json");
const HAND_WRITTEN_DIR = path.join(ROOT, "src/content/articles");
const BACKLOG_PATH = path.join(ROOT, "docs/seo/idea-backlog.json");
const BACKLOG_MD_PATH = path.join(ROOT, "docs/seo/idea-backlog.md");
const PILOT_PATH = path.join(ROOT, "docs/seo/pilot-proposals.md");

const mediumIndex = JSON.parse(fs.readFileSync(MEDIUM_INDEX_PATH, "utf8")) as {
  slug: string;
  date: string;
  lang?: string;
  translationOf?: string;
}[];
const mediumReport = JSON.parse(fs.readFileSync(MEDIUM_REPORT_PATH, "utf8")) as {
  imported: unknown[];
  skipped: { file: string; reason: string }[];
};
const handWrittenSlugs = fs
  .readdirSync(HAND_WRITTEN_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.slice(0, -3));
const allArticleSlugs = new Set([...handWrittenSlugs, ...mediumIndex.map((m) => m.slug)]);

describe("sitemap.xml and robots.txt", () => {
  it("matches the deterministic generator output byte-for-byte", () => {
    expect(fs.readFileSync(SITEMAP_PATH, "utf8")).toBe(generateSitemapXml(ROOT));
  });

  it("uses a single authoritative host, valid lastmod dates, and no duplicate locs", () => {
    const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBeGreaterThan(allArticleSlugs.size);
    expect(new Set(locs).size).toBe(locs.length);
    for (const loc of locs) {
      expect(loc.startsWith(`${SITE_URL}/`)).toBe(true);
    }
    const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
    for (const d of lastmods) {
      expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(fs.readFileSync(ROBOTS_PATH, "utf8")).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it("covers every indexable non-redirect static route in App.tsx and excludes redirect and noIndex routes", () => {
    const app = fs.readFileSync(APP_PATH, "utf8");
    const noIndexRoutes = new Set(["/experiments", "/404"]);
    const redirectRoutes = new Set(
      [
        ...app.matchAll(/<Route\s+path="([^"]+)"\s+element={<(?:Redirect|WritingSlugRedirect)/g),
      ].map((m) => `/${m[1]}`)
    );
    const nonRedirectStatic = new Set(["/"]);
    for (const match of app.matchAll(
      /<Route\s+path="([^"]+)"\s+element={<(?!Redirect|WritingSlugRedirect)/g
    )) {
      const route = `/${match[1]}`;
      if (route.includes(":") || route === "/*" || noIndexRoutes.has(route)) continue;
      nonRedirectStatic.add(route);
    }

    const staticSet = new Set(STATIC_ROUTES);
    for (const route of nonRedirectStatic) {
      expect(staticSet.has(route), `missing route in STATIC_ROUTES: ${route}`).toBe(true);
    }
    for (const route of redirectRoutes) {
      expect(staticSet.has(route), `redirect route should not be in sitemap: ${route}`).toBe(false);
    }
    for (const route of noIndexRoutes) {
      expect(staticSet.has(route), `noIndex route should not be in sitemap: ${route}`).toBe(false);
    }
  });

  it("includes every essay and bidirectional hreflang alternates for all translation pairs", () => {
    const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
    for (const slug of allArticleSlugs) {
      expect(xml).toContain(`<loc>${SITE_URL}/arsenal/writing/${slug}</loc>`);
    }
    const translations = mediumIndex.filter((m) => m.translationOf);
    expect(translations).toHaveLength(3);
    for (const tr of translations) {
      expect(xml).toContain(`hreflang="en" href="${SITE_URL}/arsenal/writing/${tr.translationOf}"`);
      expect(xml).toContain(`hreflang="${tr.lang}" href="${SITE_URL}/arsenal/writing/${tr.slug}"`);
      expect(xml).toContain(
        `hreflang="x-default" href="${SITE_URL}/arsenal/writing/${tr.translationOf}"`
      );
    }
  });
});

describe("SEO Phase 1 & Phase 2 docs", () => {
  it("keeps idea-backlog.json valid, deduplicated, synced with corpus counts and markdown, and ideas-only", () => {
    const backlog = JSON.parse(fs.readFileSync(BACKLOG_PATH, "utf8")) as {
      meta: {
        deduplicatedAgainst: {
          publishedMediumEssays: number;
          publishedHandWrittenEssays: number;
          checkedUnpublishedMediumDrafts: number;
        };
      };
      ideas: {
        id: string;
        workingTitle: string;
        githubIssueTitle: string;
        status: string;
        labels: string[];
        audienceQuestion: string;
        searchIntent: string;
        evidence: string;
        relatedExistingEssays: string[];
        deduplicationCheck: string;
        uniqueThesis: string;
        sourceSuggestions: string[];
        outline: string[];
        estimatedEffort: string;
        priority: string;
      }[];
    };

    const unpublishedDrafts = mediumReport.skipped.filter(
      (item) => item.reason === "unpublished draft"
    );
    expect(backlog.meta.deduplicatedAgainst.publishedMediumEssays).toBe(mediumIndex.length);
    expect(backlog.meta.deduplicatedAgainst.publishedHandWrittenEssays).toBe(
      handWrittenSlugs.length
    );
    expect(backlog.meta.deduplicatedAgainst.checkedUnpublishedMediumDrafts).toBe(
      unpublishedDrafts.length
    );

    const backlogMd = fs.readFileSync(BACKLOG_MD_PATH, "utf8");
    const normalizedMd = backlogMd.replaceAll("*", "");

    expect(backlog.ideas.length).toBeGreaterThanOrEqual(6);
    const ids = new Set<string>();
    const titles = new Set<string>();
    for (const idea of backlog.ideas) {
      expect(ids.has(idea.id), `duplicate id: ${idea.id}`).toBe(false);
      ids.add(idea.id);
      expect(titles.has(idea.workingTitle), `duplicate title: ${idea.workingTitle}`).toBe(false);
      titles.add(idea.workingTitle);
      expect(idea.status).toBe("idea");
      expect(idea.labels).toContain("idea");
      expect(idea.githubIssueTitle.length).toBeGreaterThan(10);
      expect(idea.audienceQuestion.length).toBeGreaterThan(10);
      expect(idea.searchIntent.length).toBeGreaterThan(3);
      expect(idea.evidence.length).toBeGreaterThan(20);
      expect(idea.deduplicationCheck.length).toBeGreaterThan(20);
      expect(idea.uniqueThesis.length).toBeGreaterThan(20);
      expect(idea.sourceSuggestions.length).toBeGreaterThanOrEqual(2);
      expect(idea.outline.length).toBeGreaterThanOrEqual(3);
      expect(idea.priority).toMatch(/^P[1-3]$/);
      expect(idea.relatedExistingEssays.length).toBeGreaterThanOrEqual(2);
      for (const slug of idea.relatedExistingEssays) {
        expect(allArticleSlugs.has(slug), `unknown related slug: ${slug}`).toBe(true);
      }
      expect(allArticleSlugs.has(idea.id)).toBe(false);
      expect(backlogMd).toContain(`\`${idea.id}\``);
      expect(backlogMd).toContain(idea.priority);
      expect(normalizedMd).toContain(idea.workingTitle);
    }
  });

  it("references 3 real pilot essays in pilot-proposals.md", () => {
    const md = fs.readFileSync(PILOT_PATH, "utf8");
    const pilots = [...md.matchAll(/^## Pilot \d+: `([^`]+)`$/gm)].map((m) => m[1]);
    expect(pilots).toHaveLength(3);
    for (const slug of pilots) {
      expect(allArticleSlugs.has(slug), `unknown pilot slug: ${slug}`).toBe(true);
    }
  });
});

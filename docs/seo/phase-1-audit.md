# Phase 1 SEO Audit — Imported Medium Essays

Scope: `amsborse.github.io` essay discoverability audit for GitHub issue [#20](https://github.com/amsborse/amsborse.github.io/issues/20). No essay bodies were modified and no content was published.

## Executive Summary

The existing writing library (68 imported Medium essays + 5 hand-written engineering essays) has strong reader engagement once discovered (~49% overall read/view ratio across 4,303 Medium views / 2,108 reads per `scripts/Medium_Performance_Analysis.md`), and the article reader scores 100 SEO / 100 Accessibility on Lighthouse. The primary bottlenecks are technical discoverability, missing structured data, domain inconsistency, and front-door metadata inherited verbatim from Medium.

## 1. Canonical URLs vs. Medium

- **Current behavior**: `ArticleReader` sets self-canonical `<link rel="canonical" href="https://amsborse.github.io/arsenal/writing/<slug>" />` via `src/components/Seo.tsx`. Every imported essay stores its original Medium URL in frontmatter (`mediumUrl`, 68/68 present) and renders an outbound `"Read on the original"` link.
- **Change made in this branch**: JSON-LD `BlogPosting` now links `isBasedOn` to `post.mediumUrl` so search engines understand provenance without overriding the site's canonical tag.
- **Decision required from owner**:
  - **Option A (recommended for owning search equity)**: Keep self-canonical on `amsborse.github.io` (or custom domain once unified) and update Medium Story Settings → *Advanced Settings → Canonical link* on imported essays to point to the portfolio URL. This avoids duplicate-content suppression against Medium.
  - **Option B (Medium remains canonical)**: Point `<link rel="canonical">` on this site to `post.mediumUrl`. This cleanly deduplicates in favor of Medium, but instructs Google **not** to index the portfolio copy.

## 2. Domain Split (`amsborse.github.io` vs. `amsborse.com`)

Before this change, two domains were mixed across SEO files:

| Location | Domain before | Domain after |
| --- | --- | --- |
| `src/data/socials.ts` (`links.siteUrl`) | `https://amsborse.github.io` | `https://amsborse.github.io` (unchanged) |
| `public/robots.txt` | `https://amsborse.github.io/sitemap.xml` | `https://amsborse.github.io/sitemap.xml` (unchanged) |
| `public/sitemap.xml` | Mixed: 19× `amsborse.github.io` + 1× `https://amsborse.com/sessions` | Unified: 102× `https://amsborse.github.io` via `scripts/generate-sitemap.mjs` |
| `scripts/copy-404.mjs` | `https://amsborse.com/sessions/` | Flagged for owner decision (left unchanged) |
| `src/pages/Sessions.tsx` | `path="/sessions"` (resolves to `amsborse.github.io`), `image="https://amsborse.com/..."` | Flagged for owner decision (left unchanged) |

Cross-domain URLs inside a sitemap are rejected by Google Search Console unless both domains are verified and intentionally coordinated. **Open question**: confirm whether `amsborse.com` or `amsborse.github.io` is the long-term canonical host, then update `links.siteUrl`, `public/robots.txt`, `scripts/generate-sitemap.mjs`, and `scripts/copy-404.mjs` together.

## 3. Redirects

`src/App.tsx` defines client-side React Router `<Navigate replace />` redirects:

- `/arsenal` → `/projects`
- `/writing` → `/arsenal/writing`
- `/writing/:slug` → `/arsenal/writing/:slug`
- `/contact` → `/about#contact`
- `/algorithm` → `/arsenal/algorithm`
- `/motion` → `/arsenal/celestial-grid`
- `/aether-lab` → `/arsenal`

Also `public/timeline/index.html` uses `<meta http-equiv="refresh" content="0; url=site/index.html" />` with a relative canonical `<link rel="canonical" href="site/index.html" />` (should be an absolute canonical URL if `/timeline` is intended to be indexed).

**Risk**: GitHub Pages serves static files without server-side 301 rules. Client-side `<Navigate>` redirects rely on JS execution and are excluded from `public/sitemap.xml`. Avoid linking internally to redirected aliases.

## 4. Sitemap & Robots

- **`public/robots.txt`**: Valid (`User-agent: *`, `Allow: /`, `Sitemap: https://amsborse.github.io/sitemap.xml`).
- **`public/sitemap.xml` (before)**: Only **20 URLs**. Missing all **68 imported Medium essays**, missing 10+ learning/lab routes, missing `<lastmod>` dates, missing `hreflang` alternates for the 3 Marathi/English pairs, and included cross-domain `https://amsborse.com/sessions`.
- **`public/sitemap.xml` (after)**: Generated deterministically by `scripts/generate-sitemap.mjs` with **102 URLs**:
  - 29 indexable non-redirect static routes from `src/App.tsx` (excludes `/experiments` and `/404`, which render `<Seo noIndex />`)
  - 5 hand-written engineering essays with `<lastmod>`
  - 68 imported Medium essays with `<lastmod>` and bidirectional `xhtml:link rel="alternate" hreflang` (`en`, `mr`, `x-default`) for all 3 English ↔ Marathi translation pairs.
- Guardrail: `node scripts/generate-sitemap.mjs --check` and `tests/unit/sitemap-and-seo-docs.test.ts` fail if `public/sitemap.xml` drifts out of sync.

## 5. Crawlability & Pre-rendered Metadata

- **Current gap**: On GitHub Pages, only `/`, `/sessions/` (via `scripts/copy-404.mjs`), and `/timeline/` return HTTP 200. Every `/arsenal/writing/<slug>` URL falls back to `dist/404.html`, returning **HTTP 404** with generic `<head>` tags (`"Akshay Borse — Engineer & Writer"`).
- **Impact**:
  - Social crawlers (LinkedIn, X, Slack, Discord) that do not execute JavaScript display the generic homepage title/description/favicon instead of the essay's title, subtitle, and cover image.
  - Search engines generally deprioritize URLs that return HTTP 404 headers even when the SPA renders content client-side.
- **Recommended follow-up (requires owner approval before adding build artifacts)**: Extend `scripts/copy-404.mjs` (or add a lightweight post-build script) to emit static `dist/arsenal/writing/<slug>/index.html` shells with route-specific `<title>`, `<meta name="description">`, `rel="canonical"`, OpenGraph/Twitter tags, `hreflang`, and JSON-LD `<script type="application/ld+json">`.

## 6. Metadata, Headings & Image Alt Audit (68 Imported Medium Essays)

Measured directly from `src/content/medium/index.json` and `src/content/articles/medium/*.md`:

| Metric | Count | % of 68 essays | Notes |
| --- | --- | --- | --- |
| Total imported essays | 68 | 100% | 65 English (`en`), 3 Marathi (`mr`) |
| Essays with `mediumUrl` | 68 | 100% | Stored in frontmatter & JSON-LD `isBasedOn` |
| Essays with cover image | 65 | 95.6% | 3 Marathi translations have no images |
| `description === subtitle` | 57 | 83.8% | Medium subtitle copied directly as meta description |
| Descriptions < 70 characters | 37 | 54.4% | Often too short to summarize search intent/value |
| Descriptions > 160 characters | 0 | 0% | No truncation risk from length alone |
| Titles > 60 chars (UTF-16 length) | 27 | 39.7% | Risk of SERP title truncation |
| Titles containing emoji | 31 | 45.6% | Inconsistent SERP display; preserve in H1 if desired, review for `<title>` |
| Titles/descriptions with `\u00a0` or `\u200a` | 48 | 70.6% | Now normalized at runtime in `src/utils/seo.ts` for meta & JSON-LD |
| Duplicate authored `"Table of Contents"` heading | 6 | 8.8% | Visually hidden in `articleHelpers.ts`, but text remains in DOM |
| Series coverage | 10 | 14.7% | `Alchemy of the Mind` (5), `The Yoga Sutras` (2), `Life` (1), `Thinking About Thinking` (1), `A Note to Myself` (1) |
| Collection coverage | 16 | 23.5% | `Invisible Thinking Loops` (9), `New Earth Consciousness` (7) |
| Total `<img>` tags across 68 essays | 503 | — | All local WebP with `srcset` and dimensions |
| Images with empty `alt=""` | 493 / 503 | 98.0% | Major accessibility & image-search discoverability gap |

## 7. Structured Data (JSON-LD)

- **Before**: Zero JSON-LD (`<script type="application/ld+json">`) anywhere in the site. `og:type` was hardcoded to `"website"` and `twitter:card` to `"summary"` even on essay pages with 1600px cover images. No `hreflang` `<link rel="alternate">` tags were emitted.
- **After (implemented in this branch)**:
  - `src/utils/seo.ts` emits a Schema.org `@graph` containing `Person`, `BlogPosting`, and `BreadcrumbList` with `headline`, `description`, `datePublished`, `inLanguage`, `timeRequired` (ISO 8601), `image`, `articleSection`, `keywords`, `isBasedOn` (`mediumUrl`), and `translationOfWork`/`workTranslation` for bilingual pairs.
  - `src/components/Seo.tsx` emits `og:type="article"`, `article:published_time`, `article:author`, `article:tag`, `twitter:card="summary_large_image"` (when cover exists), `hreflang` alternates (`en`, `mr`, `x-default`), and cleans up all dynamically managed tags on route change/unmount.
  - Existing essay Markdown bodies are untouched (`tests/unit/mediumContent.test.ts` SHA-256 checks still pass).

## 8. Mobile Performance Baseline

From the committed Lighthouse report (`docs/revamp/lighthouse/final/summary.json`):

| Page | Mobile Perf | Mobile LCP | Mobile CLS | Mobile TBT | Mobile A11y | Mobile SEO | Desktop Perf |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `article` | 91 | 3,018 ms | 0 | 207 ms | 100 | 100 | 100 |
| `writing` | 89 | 2,944 ms | 0 | 275 ms | 100 | 100 | 100 |
| `about` | 95 | 2,511 ms | 0 | 160 ms | 100 | 100 | 100 |
| `experience` | 93 | 2,765 ms | 0 | 205 ms | 100 | 100 | 100 |
| `projects` | 67 | 4,389 ms | 0 | 726 ms | 100 | 100 | 91 |
| `home` | 58 | 4,006 ms | 0 | 3,252 ms | 96 | 100 | 73 |

Key mobile observations for essays:
- Essay pages are already healthy (91 mobile / 100 desktop, CLS 0), though **mobile LCP (3.02 s)** sits slightly above Google's "Good" threshold (2.5 s) because the cover image and article chunk load after JS hydration on SPA routes.
- Pre-rendering static HTML shells (Section 5) and adding `<link rel="preload" as="image">` for each essay's cover image would directly reduce mobile LCP.
- `home` mobile TBT (3,252 ms) and `target-size` failure affect site-wide crawl/UX perception indirectly; tracked separately from this essay SEO scope.

## 9. Search Console Indexing & 4–8 Week Measurement Baseline

> **Note**: Google Search Console (GSC) access is not available in this autonomous environment. No fabricated traffic numbers are included. Fill in the baseline row immediately after submitting the updated `sitemap.xml` and re-measure after 4–8 weeks.

| Essay slug | Submitted in sitemap | Canonical selected by Google | Baseline clicks (28d) | Baseline impressions (28d) | Baseline CTR | Baseline avg. pos | 4–8 wk clicks | 4–8 wk impressions | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `self-respect-knowing-when-to-step-away-from-a-conversation` | Pending deploy | TBD | TBD | TBD | TBD | TBD | TBD | TBD | Pilot #1 |
| `beyond-fate-understanding-karma-as-possibility` | Pending deploy | TBD | TBD | TBD | TBD | TBD | TBD | TBD | Pilot #2 |
| `stoicism-the-emperors-mirror-meditation-by-marcus-aurelius` | Pending deploy | TBD | TBD | TBD | TBD | TBD | TBD | TBD | Pilot #3 (`hreflang` pair) |
| `stoicism-the-emperors-mirror-meditation-by-marcus-aurelius-marathi` | Pending deploy | TBD | TBD | TBD | TBD | TBD | TBD | TBD | Marathi alternate |

### Post-deploy validation steps
1. Deploy updated `dist/` and submit `https://amsborse.github.io/sitemap.xml` in Search Console.
2. Run **URL Inspection** on all 3 pilot essays (plus the Marathi translation) and confirm `Google-selected canonical` matches the intended canonical URL.
3. Validate live rendered JSON-LD with Google Rich Results Test (`BlogPosting`, `BreadcrumbList`) and Schema.org Validator (`Person` `@id` graph).
4. Record 28-day baseline metrics in the table above; schedule review in 4–8 weeks.

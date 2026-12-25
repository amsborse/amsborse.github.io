# Repeatable SEO Workflow for Imported Medium Essays

This workflow scales the Phase 1 pilot process across all 68+ imported Medium essays without altering the author's voice, breaking the SHA-256 content-integrity guard, or autonomously publishing content.

## Guardrails (Non-Negotiable)

1. **No autonomous edits to essay prose**: Proposals live in review documents/PRs until the owner approves specific changes.
2. **Integrity invariant**: `tests/unit/mediumContent.test.ts` verifies every imported essay's body character count and SHA-256 hash against `src/content/medium/manifest.json`. Do **not** alter Markdown body text unless the owner approves both the edit and the corresponding manifest update (or moves the essay out of strict verbatim import tracking).
3. **Preserve voice & primary sources**: Never replace first-person lived reflections with generic SEO filler. Preserve Sanskrit diacritics/Devanagari, scriptural attribution, and cross-faith nuances. Verify verbatim quotes before citing Book/Verse numbers.
4. **No autonomous publication of new ideas**: Phase 2 concepts remain `idea` proposals/issues only until explicitly approved for drafting.

## Step-by-Step Batch Workflow (Recommended: 5–8 Essays per Batch)

### 1. Select the next batch

Prioritize using `scripts/Medium_Stats_With_Scoring.csv` and `src/content/medium/index.json`:

1. **Meaningful-sample posts first** (≥ 20 views and strong read/view ratio ≥ 0.45) — proven resonance once discovered.
2. **High-presentation / low-CTR posts** (e.g., `21-questions-...`, `surrendering-to-the-universe-...`, `what-yogis-knew-about-emotions-...`) — packaging and meta description bottlenecks.
3. **Series & bilingual pairs** — finish `The Yoga Sutras`, `Alchemy of the Mind`, `Invisible Thinking Loops`, and the 3 English ↔ Marathi pairs together so internal links and `hreflang` stay coherent.
4. **Long-tail low-exposure essays** — group by theme (`consciousness`, `emotions`, `self-awareness`, `growth`, `philosophy`, `invisible-patterns`, `engineering`).

### 2. Audit current state (automated, read-only)

For each essay in the batch, inspect:

- Title length (flag > 60 chars) and leading emojis / special spaces (`\u00a0`, `\u200a`).
- Meta description length (flag < 70 chars or > 160 chars) and whether `description === subtitle`.
- Image count and missing `alt` attributes (`alt=""`).
- Heading hierarchy (`h2`/`h3`) and duplicate authored `Table of Contents` headings.
- `mediumUrl` presence and whether a translation pair (`lang` / `translationOf`) exists.
- Internal links (inbound/outbound related essays within the same theme/series).
- Scriptural / philosophical quotes requiring accurate attribution check.

### 3. Research reader questions (no keyword stuffing)

- Map 3–5 genuine questions real readers search (how/why/difference-between phrasing).
- If Google Search Console data is available, pull top queries with high impressions and low CTR for that URL.
- If GSC data is not yet available (new indexing), mark queries clearly as qualitative hypotheses pending GSC verification.

### 4. Draft optimization proposal (for owner review)

Record in a PR or batch proposal under `docs/seo/`:

- Proposed `<title>` (≤ 60 chars, keeping the author's tone; preserve URL slug so existing links never break).
- Proposed `<meta name="description">` (135–158 chars, crisp summary of the essay's distinct insight).
- 2–3 concise FAQ answers (only if genuinely useful and faithful to the essay's text).
- 3–5 contextual internal links using **verified existing slugs**.
- Descriptive `alt` text proposals after visually inspecting the local WebP images in `public/writing/<slug>/`.
- Primary-source / scripture / cross-tradition attribution notes (distinguishing verbatim quotes from paraphrases).
- Confirm canonical strategy (`self-canonical` + Medium Story Settings canonical link vs. `mediumUrl`).

### 5. Apply approved metadata & regenerate sitemap

After owner sign-off:

1. Apply approved frontmatter fields (`title` / `description` / etc.) — remember `src/content/medium/index.json` must be updated in lockstep (or re-imported via `scripts/import-medium.mjs`).
2. Keep `ArticleReader.tsx` + `src/utils/seo.ts` automatically generating `BlogPosting`, `Person`, `BreadcrumbList`, OpenGraph, Twitter Card, and `hreflang`.
3. Regenerate `public/sitemap.xml`:
   ```bash
   node scripts/generate-sitemap.mjs
   ```

### 6. Run local validation

```bash
node scripts/generate-sitemap.mjs --check
npm run validate
```

Verify that:
- `tests/unit/seo.test.ts` passes (JSON-LD `@graph`, `hreflang`, tag cleanup).
- `tests/unit/sitemap-and-seo-docs.test.ts` passes (sitemap freshness, single host, zero redirects, all 73 essays present).
- `tests/unit/mediumContent.test.ts` passes (SHA-256 text & image integrity preserved).
- `scripts/check-bundle-size.mjs` stays within budget.

### 7. Post-deploy indexing & 4–8 week review loop

1. Submit `https://amsborse.github.io/sitemap.xml` in Google Search Console (only once per major change or after adding URLs).
2. Inspect changed URLs in GSC URL Inspection to verify `Google-selected canonical` matches intended canonical.
3. Validate rendered markup in Google Rich Results Test (`BlogPosting`, `BreadcrumbList`) and Schema.org Validator.
4. Record 28-day baseline clicks, impressions, CTR, and average position.
5. Re-evaluate after 4–8 weeks:
   - High impressions + low CTR → test sharper `<title>` / `<meta description>`.
   - Indexed + low impressions → review topic depth, internal links, and whether a companion essay belongs in `idea-backlog.json`.
   - Not indexed / "Alternate page with proper canonical tag" → audit Medium canonical setting and SPA HTTP 404 fallback behavior.

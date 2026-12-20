/** Pure SEO helpers: URL normalization, meta-text cleanup, and Schema.org JSON-LD builders. */

export type SeoAlternate = { hrefLang: string; path: string };
type TranslationRef = { slug: string; title: string; lang?: string };

export type ArticleJsonLdInput = {
  siteUrl: string;
  siteName: string;
  authorSameAs?: readonly string[];
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  readingMinutes: number;
  lang?: string;
  image?: string;
  tags?: readonly string[];
  section?: string;
  mediumUrl?: string;
  translationOf?: TranslationRef;
  translations?: readonly TranslationRef[];
};

const B = "/arsenal/writing";

/** Replaces Medium hair/non-breaking spaces and collapses repeated whitespace for meta/JSON-LD. */
export const normalizeMetaText = (s: string): string =>
  s
    .replace(/[\u00a0\u2009-\u200b]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Resolves a site-relative path (or passes through an http(s) URL) against the canonical base. */
export const absoluteUrl = (siteUrl: string, path: string): string =>
  /^https?:\/\//i.test(path)
    ? path
    : `${siteUrl.replace(/\/$/, "")}${path ? (path[0] === "/" ? path : `/${path}`) : "/"}`;

/** Formats reading duration as an ISO 8601 duration string (e.g. `PT5M`). */
export const isoReadingDuration = (m: number): string =>
  `PT${Number.isFinite(m) && m > 0 ? Math.round(m) : 1}M`;

/** Builds a Schema.org `@graph` with `Person`, `BlogPosting`, and `BreadcrumbList`. */
export function buildArticleJsonLd(x: ArticleJsonLdInput): Record<string, unknown> {
  const base = x.siteUrl.replace(/\/$/, "");
  const pid = `${base}/#person`;
  const blog = `${base}${B}`;
  const url = `${blog}/${x.slug}`;
  const headline = normalizeMetaText(x.title);
  const sameAs = x.authorSameAs?.filter(Boolean);
  const ref = (t: TranslationRef, d: string) => ({
    "@type": "BlogPosting",
    url: `${blog}/${t.slug}`,
    name: normalizeMetaText(t.title),
    inLanguage: t.lang || d,
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": pid,
        name: x.siteName,
        url: `${base}/`,
        ...(sameAs?.length ? { sameAs } : {}),
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        url,
        headline,
        description: normalizeMetaText(x.description),
        datePublished: x.datePublished,
        inLanguage: x.lang || "en",
        author: { "@id": pid },
        publisher: { "@id": pid },
        isPartOf: {
          "@type": "Blog",
          "@id": `${blog}#blog`,
          name: `Writing · ${x.siteName}`,
          url: blog,
        },
        timeRequired: isoReadingDuration(x.readingMinutes),
        ...(x.image ? { image: absoluteUrl(base, x.image) } : {}),
        ...(x.section ? { articleSection: x.section } : {}),
        ...(x.tags?.length
          ? { keywords: x.tags.map(normalizeMetaText).filter(Boolean).join(", ") }
          : {}),
        ...(x.mediumUrl ? { isBasedOn: x.mediumUrl } : {}),
        ...(x.translationOf ? { translationOfWork: ref(x.translationOf, "en") } : {}),
        ...(x.translations?.length
          ? { workTranslation: x.translations.map((t) => ref(t, "und")) }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          ["Home", `${base}/`],
          ["Writing", blog],
          [headline, url],
        ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };
}

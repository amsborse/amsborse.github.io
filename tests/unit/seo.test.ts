import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Seo } from "@/components/Seo";
import {
  absoluteUrl,
  buildArticleJsonLd,
  isoReadingDuration,
  normalizeMetaText,
} from "@/utils/seo";

let root: Root | undefined;
let host: HTMLDivElement | undefined;

afterEach(async () => {
  if (root) await act(async () => root?.unmount());
  host?.remove();
  root = undefined;
  host = undefined;
  document.head.innerHTML = "";
  document.title = "";
  vi.unstubAllGlobals();
});

async function mountSeo(props: Parameters<typeof Seo>[0]) {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => root!.render(createElement(Seo, props)));
}

describe("seo helpers", () => {
  it("normalizes hair spaces, non-breaking spaces, and repeated whitespace", () => {
    expect(normalizeMetaText("Stoicism\u200a—\u200aThe Mirror\u00a0here  now")).toBe(
      "Stoicism — The Mirror here now"
    );
  });

  it("resolves relative paths and preserves absolute URLs", () => {
    expect(absoluteUrl("https://amsborse.github.io/", "/arsenal/writing/test")).toBe(
      "https://amsborse.github.io/arsenal/writing/test"
    );
    expect(absoluteUrl("https://amsborse.github.io", "about")).toBe(
      "https://amsborse.github.io/about"
    );
    expect(absoluteUrl("https://amsborse.github.io", "https://example.com/img.webp")).toBe(
      "https://example.com/img.webp"
    );
    expect(absoluteUrl("https://amsborse.github.io/", "")).toBe("https://amsborse.github.io/");
  });

  it("formats reading time as ISO 8601 duration", () => {
    expect(isoReadingDuration(10)).toBe("PT10M");
    expect(isoReadingDuration(0)).toBe("PT1M");
    expect(isoReadingDuration(4.6)).toBe("PT5M");
    expect(isoReadingDuration(Number.NaN)).toBe("PT1M");
  });

  it("builds a valid Person + BlogPosting + BreadcrumbList JSON-LD @graph", () => {
    const graph = buildArticleJsonLd({
      siteUrl: "https://amsborse.github.io",
      siteName: "Akshay Borse",
      authorSameAs: ["https://github.com/amsborse", "https://medium.com/@amsborse"],
      slug: "stoicism-test",
      title: "Stoicism\u200a—\u200aMeditations",
      description: "Notes on Marcus Aurelius\u00a0and control.",
      datePublished: "2025-08-01",
      readingMinutes: 6,
      lang: "en",
      image: "/writing/stoicism/cover.webp",
      tags: ["Stoicism", "Philosophy"],
      section: "Philosophy",
      mediumUrl: "https://medium.com/@amsborse/stoicism-test",
      translations: [{ slug: "stoicism-test-mr", title: "स्टोइसिझम", lang: "mr" }],
    });

    expect(graph["@context"]).toBe("https://schema.org");
    const nodes = graph["@graph"] as Record<string, unknown>[];
    expect(nodes).toHaveLength(3);

    const [person, posting, breadcrumb] = nodes;
    expect(person["@type"]).toBe("Person");
    expect(person.sameAs).toEqual(["https://github.com/amsborse", "https://medium.com/@amsborse"]);

    expect(posting["@type"]).toBe("BlogPosting");
    expect(posting.headline).toBe("Stoicism — Meditations");
    expect(posting.description).toBe("Notes on Marcus Aurelius and control.");
    expect(posting.datePublished).toBe("2025-08-01");
    expect(posting.inLanguage).toBe("en");
    expect(posting.timeRequired).toBe("PT6M");
    expect(posting.image).toBe("https://amsborse.github.io/writing/stoicism/cover.webp");
    expect(posting.isBasedOn).toBe("https://medium.com/@amsborse/stoicism-test");
    expect(posting.articleSection).toBe("Philosophy");
    expect(posting.keywords).toBe("Stoicism, Philosophy");
    expect(posting.workTranslation).toEqual([
      {
        "@type": "BlogPosting",
        url: "https://amsborse.github.io/arsenal/writing/stoicism-test-mr",
        name: "स्टोइसिझम",
        inLanguage: "mr",
      },
    ]);

    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
    const items = breadcrumb.itemListElement as { position: number; name: string; item: string }[];
    expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(items[2].item).toBe("https://amsborse.github.io/arsenal/writing/stoicism-test");
  });

  it("links translationOfWork for translated essays without empty optional keys", () => {
    const graph = buildArticleJsonLd({
      siteUrl: "https://amsborse.github.io",
      siteName: "Akshay Borse",
      slug: "stoicism-test-mr",
      title: "स्टोइसिझम",
      description: "Marathi essay",
      datePublished: "2025-07-31",
      readingMinutes: 5,
      lang: "mr",
      translationOf: { slug: "stoicism-test", title: "Stoicism", lang: "en" },
    });

    const posting = (graph["@graph"] as Record<string, unknown>[])[1];
    expect(posting.translationOfWork).toEqual({
      "@type": "BlogPosting",
      url: "https://amsborse.github.io/arsenal/writing/stoicism-test",
      name: "Stoicism",
      inLanguage: "en",
    });
    expect(posting).not.toHaveProperty("image");
    expect(posting).not.toHaveProperty("isBasedOn");
    expect(posting).not.toHaveProperty("keywords");
  });
});

describe("Seo component", () => {
  it("writes article meta, hreflang alternates, and JSON-LD, then cleans up on unmount", async () => {
    const jsonLd = buildArticleJsonLd({
      siteUrl: "https://amsborse.github.io",
      siteName: "Akshay Borse",
      slug: "pilot-essay",
      title: "Pilot Essay",
      description: "A clean\u00a0summary.",
      datePublished: "2026-01-24",
      readingMinutes: 5,
    });

    await mountSeo({
      title: "Pilot Essay",
      description: "A clean\u00a0summary.",
      path: "/arsenal/writing/pilot-essay",
      image: "/writing/pilot.webp",
      type: "article",
      twitterCard: "summary_large_image",
      publishedTime: "2026-01-24",
      author: "Akshay Borse",
      tags: ["Philosophy", "Boundaries"],
      alternates: [
        { hrefLang: "en", path: "/arsenal/writing/pilot-essay" },
        { hrefLang: "mr", path: "/arsenal/writing/pilot-essay-mr" },
        { hrefLang: "x-default", path: "/arsenal/writing/pilot-essay" },
      ],
      jsonLd,
    });

    expect(document.title).toBe("Pilot Essay · Akshay Borse");
    expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(
      "A clean summary."
    );
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe(
      "article"
    );
    expect(document.querySelector('meta[name="twitter:card"]')?.getAttribute("content")).toBe(
      "summary_large_image"
    );
    expect(
      document.querySelector('meta[property="article:published_time"]')?.getAttribute("content")
    ).toBe("2026-01-24");
    expect(document.querySelector('meta[property="article:author"]')?.getAttribute("content")).toBe(
      "Akshay Borse"
    );
    expect(
      Array.from(document.querySelectorAll('meta[property="article:tag"]'), (el) =>
        el.getAttribute("content")
      )
    ).toEqual(["Philosophy", "Boundaries"]);
    expect(
      Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'), (el) => [
        el.getAttribute("hreflang"),
        el.getAttribute("href"),
      ])
    ).toEqual([
      ["en", "https://amsborse.github.io/arsenal/writing/pilot-essay"],
      ["mr", "https://amsborse.github.io/arsenal/writing/pilot-essay-mr"],
      ["x-default", "https://amsborse.github.io/arsenal/writing/pilot-essay"],
    ]);

    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(JSON.parse(script!.textContent!)).toEqual(jsonLd);

    await act(async () => root!.unmount());
    root = undefined;
    expect(document.querySelector('script[type="application/ld+json"]')).toBeNull();
    expect(document.querySelectorAll("[data-seo-managed]")).toHaveLength(0);
    expect(document.querySelector('meta[property="article:published_time"]')).toBeNull();
    expect(document.querySelector('meta[property="article:author"]')).toBeNull();
  });

  it("handles tags containing pipes, blanks, noIndex, and route transitions without stale tags", async () => {
    await mountSeo({
      title: "Akshay Borse — Notes",
      description: "Testing edge cases.",
      path: "/arsenal/writing/edge",
      type: "article",
      noIndex: true,
      tags: ["Faith | Reason", "   ", "\u00a0Mindfulness\u200a"],
      alternates: [
        { hrefLang: "en", path: "/arsenal/writing/edge" },
        { hrefLang: "mr", path: "https://amsborse.github.io/arsenal/writing/edge-mr" },
      ],
    });

    expect(document.title).toBe("Akshay Borse — Notes");
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
    expect(
      Array.from(document.querySelectorAll('meta[property="article:tag"]'), (el) =>
        el.getAttribute("content")
      )
    ).toEqual(["Faith | Reason", "Mindfulness"]);
    expect(
      Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'), (el) => [
        el.getAttribute("hreflang"),
        el.getAttribute("href"),
      ])
    ).toEqual([
      ["en", "https://amsborse.github.io/arsenal/writing/edge"],
      ["mr", "https://amsborse.github.io/arsenal/writing/edge-mr"],
    ]);

    await act(async () =>
      root!.render(createElement(Seo, { title: "Home", path: "/", type: "website" }))
    );
    expect(document.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe(
      "index, follow"
    );
    expect(document.querySelectorAll("[data-seo-managed]")).toHaveLength(0);
    expect(document.querySelector('meta[property="article:tag"]')).toBeNull();
  });
});

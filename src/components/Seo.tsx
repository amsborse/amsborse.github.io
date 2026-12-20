import { useEffect } from "react";
import { site } from "@/data";
import { absoluteUrl, normalizeMetaText, type SeoAlternate } from "@/utils/seo";

type SeoProps = {
  title: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  image?: string;
  type?: "website" | "article";
  twitterCard?: "summary" | "summary_large_image";
  publishedTime?: string;
  author?: string;
  tags?: readonly string[];
  alternates?: readonly SeoAlternate[];
  jsonLd?: Record<string, unknown>;
};

const add = (tag: string, attrs: Record<string, string>, text?: string) => {
  const el = document.createElement(tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (text) el.textContent = text;
  el.setAttribute("data-seo-managed", "1");
  document.head.appendChild(el);
};

export function Seo({
  title,
  description = site.description,
  path = "",
  noIndex,
  image = "/favicon.svg",
  type = "website",
  twitterCard = "summary",
  publishedTime,
  author,
  tags,
  alternates,
  jsonLd,
}: SeoProps) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";
  const altKey = alternates?.map((a) => `${a.hrefLang}:${a.path}`).join("|") ?? "";
  const tagKey = tags?.join("|") ?? "";

  useEffect(() => {
    const t = normalizeMetaText(title);
    const d = normalizeMetaText(description);
    document.title = t.includes(site.name) ? t : `${t} · ${site.name}`;
    const url = absoluteUrl(site.url, path || "/");
    const img = absoluteUrl(site.url, image);
    const set = (name: string, attr: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el)
        document.head.appendChild((el = document.createElement("meta"))).setAttribute(attr, name);
      el.setAttribute("content", content);
    };
    const clear = () =>
      document.querySelectorAll("[data-seo-managed]").forEach((el) => el.remove());

    for (const [k, a, v] of [
      ["description", "name", d],
      ["robots", "name", noIndex ? "noindex" : "index, follow"],
      ["og:title", "property", t],
      ["og:description", "property", d],
      ["og:url", "property", url],
      ["og:type", "property", type],
      ["og:image", "property", img],
      ["twitter:card", "name", twitterCard],
      ["twitter:title", "name", t],
      ["twitter:description", "name", d],
      ["twitter:image", "name", img],
    ])
      set(k, a, v);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) (link = document.createElement("link")).rel = "canonical";
    link.href = url;
    if (!link.isConnected) document.head.appendChild(link);

    clear();
    if (type === "article") {
      if (publishedTime)
        add("meta", { property: "article:published_time", content: publishedTime });
      if (author) add("meta", { property: "article:author", content: author });
      if (tagKey) {
        for (const g of tagKey.split("|")) {
          if (g) add("meta", { property: "article:tag", content: normalizeMetaText(g) });
        }
      }
    }
    if (altKey) {
      for (const e of altKey.split("|")) {
        const i = e.indexOf(":");
        if (i > 0) {
          add("link", {
            rel: "alternate",
            hreflang: e.slice(0, i),
            href: absoluteUrl(site.url, e.slice(i + 1)),
          });
        }
      }
    }
    if (ld) add("script", { type: "application/ld+json" }, ld);
    return clear;
  }, [
    title,
    description,
    path,
    noIndex,
    image,
    type,
    twitterCard,
    publishedTime,
    author,
    tagKey,
    altKey,
    ld,
  ]);

  return null;
}

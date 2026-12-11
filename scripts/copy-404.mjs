import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, "..", "dist");
const indexHtml = path.join(dist, "index.html");
const notFound = path.join(dist, "404.html");

if (fs.existsSync(indexHtml)) {
  fs.copyFileSync(indexHtml, notFound);
  console.log("Wrote dist/404.html for GitHub Pages SPA fallback.");

  // Static /sessions/index.html gives HTTP 200 and clean OpenGraph tags for LinkedIn/social unfurls.
  const sessionsDir = path.join(dist, "sessions");
  fs.mkdirSync(sessionsDir, { recursive: true });
  const rawHtml = fs.readFileSync(indexHtml, "utf8");
  const ogTitle = "1:1 Sessions | AI Agent Systems, Engineering & Clarity";
  const ogDesc =
    "Book free 1:1 sessions with Akshay Borse (Senior AI Engineer at Microsoft, ex-Amazon) on multi-agent AI architecture, senior engineering interviews, or career clarity.";
  const ogUrl = "https://amsborse.com/sessions/";
  const ogImg = "https://amsborse.com/sessions-assets/hero-prism.jpg";

  const sessionsHtml = rawHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${ogTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${ogDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${ogTitle}" />\n    <meta property="og:description" content="${ogDesc}" />\n    <meta property="og:url" content="${ogUrl}" />\n    <meta property="og:image" content="${ogImg}" />\n    <meta property="og:image:type" content="image/jpeg" />\n    <meta property="og:image:width" content="1344" />\n    <meta property="og:image:height" content="756" />`
    )
    .replace(
      /<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${ogTitle}" />\n    <meta name="twitter:description" content="${ogDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${ogImg}" />`
    );

  fs.writeFileSync(path.join(sessionsDir, "index.html"), sessionsHtml, "utf8");
  console.log("Wrote dist/sessions/index.html with OpenGraph metadata.");
} else {
  console.warn("dist/index.html missing; skip 404.html copy.");
}

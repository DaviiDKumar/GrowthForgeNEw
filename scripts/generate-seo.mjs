import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const distDirArg = process.argv.find((arg) => arg.startsWith("--outDir="));
const distDir = distDirArg
  ? path.resolve(distDirArg.slice("--outDir=".length))
  : path.join(rootDir, "dist");

const DEFAULT_SITE_URL = "https://growthbasket.online";
const canonicalOrigin = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(
  /\/+$/,
  ""
);

// Import single-source SEO & blog configuration
const { resolvePageSeo, getAllIndexablePaths } = await import("../src/config/seo.js");

const indexableRoutes = getAllIndexablePaths();

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadTags(route) {
  const seo = resolvePageSeo(route);
  const isIndexable = !String(seo.robots).includes("noindex");
  const canonicalUrl =
    canonicalOrigin && isIndexable
      ? `${canonicalOrigin}${route === "/" ? "/" : route}`
      : "";

  const lines = [
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
    `<meta property="og:site_name" content="GrowthBasket" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    canonicalUrl ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />` : "",
    seo.image ? `<meta property="og:image" content="${escapeHtml(seo.image)}" />` : "",
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    seo.image ? `<meta name="twitter:image" content="${escapeHtml(seo.image)}" />` : "",
    canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />` : "",
    ...seo.schemas.map(
      (schema) =>
        `<script type="application/ld+json" data-gb-jsonld="true">${JSON.stringify(
          schema
        )}</script>`
    ),
  ].filter(Boolean);

  return { title: seo.title, headTags: lines.join("\n  ") };
}

function injectPageHtml(templateHtml, route, bodyHtml) {
  const { title, headTags } = buildHeadTags(route);
  let html = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`
  );
  html = html.replace("</head>", `  ${headTags}\n</head>`);
  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${bodyHtml}</div>`
  );
  return html;
}

const templatePath = path.join(distDir, "index.html");
if (!fs.existsSync(templatePath)) {
  console.error(`Missing template at ${templatePath}. Run Vite build first.`);
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, "utf8");

// Start Vite SSR module loader for genuine React body prerendering
const vite = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "silent",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

  for (const route of indexableRoutes) {
    const bodyHtml = await render(route);
    const html = injectPageHtml(templateHtml, route, bodyHtml);
    if (route === "/") {
      fs.writeFileSync(templatePath, html, "utf8");
    } else {
      // Emit clean-URL .html files (e.g. /aboutus -> dist/aboutus.html)
      // so Cloudflare Pages serves HTTP 200 directly without 307 trailing-slash redirects.
      const cleanName = route.replace(/^\/+/, "");
      const outPath = path.join(distDir, `${cleanName}.html`);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html, "utf8");
    }
  }

  // Emit prerendered 404.html for Cloudflare Pages real HTTP 404 status on unknown paths
  const notFoundBodyHtml = await render("/404");
  const notFoundHtml = injectPageHtml(templateHtml, "/404", notFoundBodyHtml);
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");
} finally {
  await vite.close();
}

// Emit Cloudflare Pages _redirects for canonical trailing-slash normalization and real 404 fallback
const trailingSlashRedirects = indexableRoutes
  .filter((route) => route !== "/")
  .map((route) => `${route}/ ${route} 301`);

const redirectsContent = [
  "# Normalize trailing slashes to canonical non-trailing-slash URLs",
  ...trailingSlashRedirects,
  "",
  "# Serve custom 404.html with real HTTP 404 status for unknown paths",
  "/* /404.html 404",
  "",
].join("\n");
fs.writeFileSync(path.join(distDir, "_redirects"), redirectsContent, "utf8");

// Emit sitemap.xml and sync robots.txt with canonical origin
if (canonicalOrigin) {
  const lastmod = new Date().toISOString().split("T")[0];
  const urls = indexableRoutes
    .map(
      (route) =>
        `  <url>\n    <loc>${escapeHtml(
          `${canonicalOrigin}${route === "/" ? "/" : route}`
        )}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join("\n");
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  const robotsPath = path.join(distDir, "robots.txt");
  const publicRobotsPath = path.join(rootDir, "public", "robots.txt");
  const robotsTxt = fs.existsSync(publicRobotsPath)
    ? fs
        .readFileSync(publicRobotsPath, "utf8")
        .replace(/https:\/\/growthbasket\.online/g, canonicalOrigin)
    : `User-agent: *\nAllow: /\nSitemap: ${canonicalOrigin}/sitemap.xml\n`;
  fs.writeFileSync(robotsPath, robotsTxt, "utf8");
}

console.log(
  `Prerendered ${indexableRoutes.length} routes + 404.html + _redirects in ${distDir} (canonicalOrigin=${canonicalOrigin})`
);

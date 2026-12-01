import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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

// Import blog posts directly so article metadata stays single-sourced.
const { blogPosts } = await import("../src/data/blogPosts.js");

const staticPages = [
  {
    route: "/",
    title: "GrowthBasket — High-Converting Websites, Meta Ads & Search Visibility",
    description:
      "Digital growth agency building fast conversion-focused websites, targeted Meta Ads campaigns, UI/UX design, and search visibility systems.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/aboutus",
    title: "About GrowthBasket — Connected Digital Growth Studio",
    description:
      "Learn how GrowthBasket connects discovery, first impressions, website clarity, and enquiry conversion into one cohesive system.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/services",
    title: "Services — Websites, Meta Ads, SEO, UI/UX & CRO | GrowthBasket",
    description:
      "Explore GrowthBasket's five core disciplines: custom high-converting websites, Meta Ads campaigns, SEO & search visibility, UI/UX design, and CRO.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/services/high-converting-websites",
    title: "High-Converting Websites & Custom Web Development | GrowthBasket",
    description:
      "Custom, fast, mobile-first websites engineered to clarify your offer, earn visitor trust, and convert traffic into enquiries.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/services/meta-ads",
    title: "Meta Ads Campaigns & Lead Generation | GrowthBasket",
    description:
      "Targeted Meta Ads strategy, creative direction, and conversion tracking built to turn paid attention into real customer enquiries.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/services/seo-visibility",
    title: "SEO & Search Visibility Architecture | GrowthBasket",
    description:
      "Technical SEO, structured data, and search-intent content architecture built for Google, Bing, and modern AI answer systems.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/services/ui-ux-design",
    title: "UI/UX Design & Interface Systems | GrowthBasket",
    description:
      "Intentional UI/UX design, responsive layouts, and cohesive design systems built around clarity and usability.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/services/conversion-optimisation",
    title: "Conversion Rate Optimisation (CRO) | GrowthBasket",
    description:
      "Turn more of your existing website and ad traffic into real enquiries by fixing clarity, trust signals, and funnel friction.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/pricing",
    title: "Pricing & Engagement Scope | GrowthBasket",
    description:
      "Compare GrowthBasket's Meta Ads, Website, and Scale engagement tiers side-by-side and request a tailored scope.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/blog",
    title: "Insights & Strategy Journal | GrowthBasket",
    description:
      "Practical notes on Meta Ads efficiency, 10-second website clarity, trust signals, search visibility, and conversion optimisation.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/why-meta-ads",
    title: "Why Meta Ads Fail Without Funnel Alignment | GrowthBasket",
    description:
      "Interactive Meta Ads efficiency model showing how ad clicks leak without clear landing pages and offer alignment.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/why-website",
    title: "Why Your Website & Search Visibility Decide Trust | GrowthBasket",
    description:
      "Compare outdated vs modern website experiences and see how search engines and AI answer systems evaluate clarity and trust.",
    ogType: "website",
    robots: "index, follow",
  },
  {
    route: "/contactus",
    title: "Contact GrowthBasket — Start Your Project",
    description:
      "Share a brief about your website, Meta Ads, or conversion goals and connect directly with the GrowthBasket team.",
    ogType: "website",
    robots: "index, follow",
  },
  ...blogPosts.map((post) => ({
    route: `/blog/${post.id}`,
    title: `${post.title} | GrowthBasket`,
    description: post.excerpt,
    ogType: "article",
    robots: "index, follow",
  })),
];

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHeadTags({ route, title, description, ogType, robots }) {
  const isIndexable = !String(robots).includes("noindex");
  const canonicalUrl =
    canonicalOrigin && isIndexable
      ? `${canonicalOrigin}${route === "/" ? "/" : route}`
      : "";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GrowthBasket",
    sameAs: ["https://www.instagram.com/growthbasket.in/"],
    ...(canonicalOrigin
      ? { url: `${canonicalOrigin}/`, logo: `${canonicalOrigin}/gb3.png` }
      : {}),
  };

  const lines = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<meta property="og:site_name" content="GrowthBasket" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    canonicalUrl ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />` : "",
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />` : "",
    `<script type="application/ld+json" data-gb-jsonld="true">${JSON.stringify(orgSchema)}</script>`,
  ].filter(Boolean);

  return lines.join("\n  ");
}

function injectMetadata(templateHtml, page) {
  let html = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(page.title)}</title>`
  );
  html = html.replace("</head>", `  ${buildHeadTags(page)}\n</head>`);
  return html;
}

const templatePath = path.join(distDir, "index.html");
if (!fs.existsSync(templatePath)) {
  console.error(`Missing template at ${templatePath}. Run Vite build first.`);
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, "utf8");

for (const page of staticPages) {
  const html = injectMetadata(templateHtml, page);
  if (page.route === "/") {
    fs.writeFileSync(templatePath, html, "utf8");
  } else {
    const outPath = path.join(distDir, page.route.replace(/^\/+/, ""), "index.html");
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf8");
  }
}

// Emit dedicated 404.html for Cloudflare Pages real HTTP 404 status on unknown paths
const notFoundHtml = injectMetadata(templateHtml, {
  route: "/404",
  title: "Page Not Found | GrowthBasket",
  description: "The requested page could not be found on GrowthBasket.",
  ogType: "website",
  robots: "noindex, nofollow",
});
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

// Emit sitemap.xml only when VITE_SITE_URL is explicitly configured
if (canonicalOrigin) {
  const urls = staticPages
    .map(
      (page) =>
        `  <url>\n    <loc>${escapeHtml(
          `${canonicalOrigin}${page.route === "/" ? "/" : page.route}`
        )}</loc>\n  </url>`
    )
    .join("\n");
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  const robotsPath = path.join(distDir, "robots.txt");
  const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${canonicalOrigin}/sitemap.xml\n`;
  fs.writeFileSync(robotsPath, robotsTxt, "utf8");
}

console.log(
  `Generated static SEO head HTML for ${staticPages.length} routes + 404.html in ${distDir}${
    canonicalOrigin ? ` (canonicalOrigin=${canonicalOrigin})` : " (canonicalOrigin unset)"
  }`
);

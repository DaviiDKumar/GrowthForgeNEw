import { siteConfig, buildCanonicalUrl } from "./site.js";
import { SERVICES_DATA } from "../data/services.js";
import { blogPosts } from "../data/blogPosts.js";

export const HOME_FAQS = [
  {
    q: "What services do you offer?",
    a: "We specialize in high-converting websites, brand & UI/UX design, SEO and search visibility, conversion optimisation, and performance-focused Meta Ads campaigns.",
  },
  {
    q: "How long does a project take?",
    a: "Focused single-page or starter builds typically launch within 3–5 days, while comprehensive custom websites and multi-channel setups are usually delivered within 2 weeks.",
  },
  {
    q: "What is your pricing structure?",
    a: "Our pricing is transparent and aligned with scope. We offer fixed-scope project builds for websites and structured management models for ongoing Meta Ads and optimisation.",
  },
  {
    q: "Do I own the work?",
    a: "Yes. All custom source code, design assets, and ad account data built for your engagement belong to you upon completion with no vendor lock-in.",
  },
  {
    q: "Can I request revisions?",
    a: "Yes. We iterate closely with your feedback during design and development so the final launch reflects your business accurately and clearly.",
  },
  {
    q: "How do I get started?",
    a: "Send us a short brief through the contact page or email us directly. We review your current website or campaign setup and outline a clear next step within 24 hours.",
  },
];

const BASE_ROUTE_SEO = {
  "/": {
    title: "GrowthBasket — High-Converting Websites, Meta Ads & Search Visibility",
    description:
      "Digital growth agency building fast conversion-focused websites, targeted Meta Ads campaigns, UI/UX design, and search visibility systems.",
    type: "website",
    indexable: true,
    breadcrumbs: [{ name: "Home", path: "/" }],
  },
  "/aboutus": {
    title: "About GrowthBasket — Connected Digital Growth Studio",
    description:
      "Learn how GrowthBasket connects discovery, first impressions, website clarity, and enquiry conversion into one cohesive system.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/aboutus" },
    ],
  },
  "/services": {
    title: "Services — Websites, Meta Ads, SEO, UI/UX & CRO | GrowthBasket",
    description:
      "Explore GrowthBasket's five core disciplines: custom high-converting websites, Meta Ads campaigns, SEO & search visibility, UI/UX design, and CRO.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
  },
  "/pricing": {
    title: "Pricing & Engagement Scope | GrowthBasket",
    description:
      "Compare GrowthBasket's Meta Ads, Website, and Scale engagement tiers side-by-side and request a tailored scope.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ],
  },
  "/blog": {
    title: "Insights & Strategy Journal | GrowthBasket",
    description:
      "Practical notes on Meta Ads efficiency, 10-second website clarity, trust signals, search visibility, and conversion optimisation.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ],
  },
  "/why-meta-ads": {
    title: "Why Meta Ads Fail Without Funnel Alignment | GrowthBasket",
    description:
      "Interactive Meta Ads efficiency model showing how ad clicks leak without clear landing pages and offer alignment.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Why Meta Ads", path: "/why-meta-ads" },
    ],
  },
  "/why-website": {
    title: "Why Your Website & Search Visibility Decide Trust | GrowthBasket",
    description:
      "Compare outdated vs modern website experiences and see how search engines and AI answer systems evaluate clarity and trust.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Why a Website", path: "/why-website" },
    ],
  },
  "/ai-search-visibility": {
    title: "AI Search Visibility (AEO & GEO) | GrowthBasket",
    description:
      "See how buyers discover businesses across traditional search results, AI summaries, and AI assistants through AEO and GEO.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "AI Search Visibility", path: "/ai-search-visibility" },
    ],
  },
  "/contactus": {
    title: "Contact GrowthBasket — Start Your Project",
    description:
      "Share a brief about your website, Meta Ads, or conversion goals and connect directly with the GrowthBasket team.",
    type: "website",
    indexable: true,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contactus" },
    ],
  },
};

function buildOrganizationSchema() {
  const canonical = buildCanonicalUrl("/");
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    description:
      "Digital growth agency building high-converting websites, targeted Meta Ads campaigns, UI/UX design, conversion optimisation, and SEO / AI search visibility foundations.",
    email: siteConfig.contact.email,
    sameAs: [siteConfig.contact.instagramHref],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.contact.email,
      availableLanguage: ["English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "GrowthBasket Digital Growth Services",
      itemListElement: SERVICES_DATA.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: buildCanonicalUrl(service.href) || service.href,
        },
      })),
    },
  };

  if (canonical) {
    org.url = canonical;
    org.logo = `${siteConfig.canonicalOrigin}/gb3.png`;
  }

  return org;
}

function buildWebsiteSchema() {
  const canonical = buildCanonicalUrl("/");
  const site = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brandName,
  };
  if (canonical) {
    site.url = canonical;
  }
  return site;
}

function buildBreadcrumbSchema(breadcrumbs = []) {
  if (!breadcrumbs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, idx) => {
      const itemUrl = buildCanonicalUrl(crumb.path);
      const entry = {
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
      };
      if (itemUrl) {
        entry.item = itemUrl;
      }
      return entry;
    }),
  };
}

function buildFaqSchema(faqs = []) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

/**
 * Resolves full SEO metadata and verified-only JSON-LD blocks for any pathname.
 */
export function resolvePageSeo(pathname = "/") {
  const normalized =
    pathname === "/" ? "/" : `/${pathname.replace(/^\/+/, "").replace(/\/+$/, "")}`;

  const defaultImage = siteConfig.canonicalOrigin
    ? `${siteConfig.canonicalOrigin}/gb3.png`
    : "/gb3.png";

  // Service detail routes
  const matchedService = SERVICES_DATA.find((s) => s.href === normalized);
  if (matchedService) {
    const canonical = buildCanonicalUrl(normalized);
    const breadcrumbs = [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: matchedService.title, path: normalized },
    ];
    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: matchedService.title,
      serviceType: matchedService.category,
      description: matchedService.description,
      provider: {
        "@type": "Organization",
        name: siteConfig.brandName,
      },
    };
    if (canonical) {
      serviceSchema.url = canonical;
    }

    const schemas = [
      buildOrganizationSchema(),
      buildBreadcrumbSchema(breadcrumbs),
      serviceSchema,
      buildFaqSchema(matchedService.faqs || []),
    ].filter(Boolean);

    return {
      title: matchedService.seo.title,
      description: matchedService.seo.description,
      canonical,
      image: defaultImage,
      robots: "index, follow",
      ogType: "website",
      schemas,
    };
  }

  // Blog article routes
  if (normalized.startsWith("/blog/")) {
    const id = normalized.slice("/blog/".length);
    const post = blogPosts.find((p) => p.id === id);

    if (!post) {
      return {
        title: "Article Not Found | GrowthBasket",
        description: "The requested article could not be found.",
        canonical: "",
        robots: "noindex, nofollow",
        ogType: "website",
        schemas: [],
      };
    }

    const canonical = buildCanonicalUrl(normalized);
    const breadcrumbs = [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: normalized },
    ];

    const parsedDate = Date.parse(post.date);
    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      articleSection: post.category,
      author: {
        "@type": "Organization",
        name: siteConfig.brandName,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.brandName,
      },
    };
    if (!Number.isNaN(parsedDate)) {
      articleSchema.datePublished = new Date(parsedDate).toISOString().split("T")[0];
    }
    if (canonical) {
      articleSchema.mainEntityOfPage = canonical;
    }

    return {
      title: `${post.title} | GrowthBasket`,
      description: post.excerpt,
      canonical,
      image: defaultImage,
      robots: "index, follow",
      ogType: "article",
      schemas: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        articleSchema,
      ].filter(Boolean),
    };
  }

  // Known static routes
  const base = BASE_ROUTE_SEO[normalized];
  if (base) {
    const canonical = buildCanonicalUrl(normalized);
    const schemas = [
      buildOrganizationSchema(),
      normalized === "/" ? buildWebsiteSchema() : null,
      buildBreadcrumbSchema(base.breadcrumbs),
      normalized === "/" ? buildFaqSchema(HOME_FAQS) : null,
    ].filter(Boolean);

    return {
      title: base.title,
      description: base.description,
      canonical,
      image: defaultImage,
      robots: base.indexable ? "index, follow" : "noindex, nofollow",
      ogType: base.type,
      schemas,
    };
  }

  // Unknown 404 route
  return {
    title: "Page Not Found | GrowthBasket",
    description: "The requested page could not be found on GrowthBasket.",
    canonical: "",
    image: "",
    robots: "noindex, nofollow",
    ogType: "website",
    schemas: [],
  };
}

export function getAllIndexablePaths() {
  return [
    ...Object.keys(BASE_ROUTE_SEO),
    ...SERVICES_DATA.map((s) => s.href),
    ...blogPosts.map((p) => `/blog/${p.id}`),
  ];
}

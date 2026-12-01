/**
 * Centralized route, theme, and future SEO metadata registry.
 * Theme worlds:
 *  - "editorial": Light Editorial homepage world (#F6F4EF / #C87543)
 *  - "architectural": Dark Architectural inner-page world (#050608 / #2451FF)
 */
export const THEME_WORLDS = {
  EDITORIAL: "editorial",
  ARCHITECTURAL: "architectural",
};

export const ROUTE_CONFIG = [
  {
    path: "/",
    theme: THEME_WORLDS.EDITORIAL,
    isSubpage: false,
    seoKey: "home",
    indexable: true,
    title: "GrowthBasket",
  },
  {
    path: "/aboutus",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "about",
    indexable: true,
    title: "About Us | GrowthBasket",
  },
  {
    path: "/pricing",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "pricing",
    indexable: true,
    title: "Pricing | GrowthBasket",
  },
  {
    path: "/contactus",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "contact",
    indexable: true,
    title: "Contact | GrowthBasket",
  },
  {
    path: "/blog",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "blog",
    indexable: true,
    title: "Blog | GrowthBasket",
  },
  {
    path: "/blog/:id",
    prefix: "/blog/",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "blog-post",
    indexable: true,
    title: "Article | GrowthBasket",
  },
  {
    path: "/why-meta-ads",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "why-meta-ads",
    indexable: true,
    title: "Why Meta Ads | GrowthBasket",
  },
  {
    path: "/why-website",
    theme: THEME_WORLDS.EDITORIAL,
    isSubpage: true,
    seoKey: "why-website",
    indexable: true,
    title: "Why a Website | GrowthBasket",
  },
  {
    path: "/ai-search-visibility",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "ai-search-visibility",
    indexable: true,
    title: "AI Search Visibility | GrowthBasket",
  },
  {
    path: "/services",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "services",
    indexable: true,
    title: "Services | GrowthBasket",
  },
  {
    path: "/services/:slug",
    prefix: "/services/",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "service-detail",
    indexable: true,
    title: "Service | GrowthBasket",
  },
];

function normalizePathname(pathname = "/") {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

/**
 * Resolves route metadata, active visual theme, and subpage status for any pathname.
 */
export function getRouteMeta(pathname = "/") {
  const normalized = normalizePathname(pathname);

  const exactMatch = ROUTE_CONFIG.find((route) => route.path === normalized);
  if (exactMatch) return exactMatch;

  const prefixMatch = ROUTE_CONFIG.find(
    (route) => route.prefix && normalized.startsWith(route.prefix)
  );
  if (prefixMatch) return prefixMatch;

  return {
    path: "*",
    theme: THEME_WORLDS.ARCHITECTURAL,
    isSubpage: true,
    seoKey: "not-found",
    indexable: false,
    title: "Page Not Found | GrowthBasket",
  };
}

export function isSubpageRoute(pathname = "/") {
  return getRouteMeta(pathname).isSubpage;
}

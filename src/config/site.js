/**
 * Centralized site configuration.
 * Canonical production URL defaults to https://growthbasket.online
 * and can be overridden via VITE_SITE_URL.
 */
const DEFAULT_SITE_URL = "https://growthbasket.online";
const DEFAULT_WHATSAPP_NUMBER = "917976853420";
const rawWhatsappNumber = (
  import.meta.env?.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER
).replace(/\D+/g, "");
const rawWeb3FormsKey = (import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || "").trim();
const isPlaceholderKey =
  !rawWeb3FormsKey ||
  rawWeb3FormsKey === "YOUR_WEB3FORMS_ACCESS_KEY" ||
  rawWeb3FormsKey.startsWith("YOUR_");

export const siteConfig = {
  brandName: "GrowthBasket",
  canonicalOrigin: (import.meta.env?.VITE_SITE_URL || DEFAULT_SITE_URL).replace(
    /\/+$/,
    ""
  ),
  web3FormsAccessKey: isPlaceholderKey ? "" : rawWeb3FormsKey,
  defaultTitle: "GrowthBasket",
  navLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/aboutus" },
    { name: "Services", href: "/services" },
    { name: "AI Search Visibility", href: "/ai-search-visibility" },
    { name: "Pricing", href: "/pricing" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contactus" },
  ],
  serviceLinks: [
    {
      key: "websites",
      name: "High-Converting Websites",
      href: "/services/high-converting-websites",
    },
    {
      key: "meta-ads",
      name: "Meta Ads Campaigns",
      href: "/services/meta-ads",
    },
    {
      key: "seo",
      name: "SEO & Visibility",
      href: "/services/seo-visibility",
    },
    {
      key: "ui-ux",
      name: "UI/UX Design",
      href: "/services/ui-ux-design",
    },
    {
      key: "conversion",
      name: "Conversion Optimisation",
      href: "/services/conversion-optimisation",
    },
  ],
  contact: {
    email: "david.bkbiet2025@gmail.com",
    deliveryEmail: "david.bkbiet2025@gmail.com",
    whatsappNumber: rawWhatsappNumber,
    whatsappHref: rawWhatsappNumber ? `https://wa.me/${rawWhatsappNumber}` : "",
    instagramHref: "https://www.instagram.com/growthbasket.in/",
  },
};

/**
 * Builds a WhatsApp chat URL using the configured number (VITE_WHATSAPP_NUMBER)
 * with optional pre-filled text. Falls back to wa.me when no number is set yet.
 */
export function buildWhatsappHref(text = "") {
  const base = rawWhatsappNumber
    ? `https://wa.me/${rawWhatsappNumber}`
    : "https://wa.me/";
  const trimmed = text.trim();
  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base;
}

/**
 * Builds a canonical URL only when canonicalOrigin is configured.
 * Returns "" safely when unconfigured so Phase 4 can enable canonicals cleanly.
 */
export function buildCanonicalUrl(pathname = "/") {
  if (!siteConfig.canonicalOrigin) return "";
  const normalized =
    pathname === "/"
      ? "/"
      : `/${pathname.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  return `${siteConfig.canonicalOrigin}${normalized}`;
}

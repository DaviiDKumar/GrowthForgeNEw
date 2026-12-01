import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { resolvePageSeo } from "../config/seo";
import { siteConfig } from "../config/site";

function upsertMetaTag(attribute, key, content) {
  const selector = `meta[${attribute}="${key}"]`;
  let tag = document.head.querySelector(selector);
  if (!content) {
    if (tag) tag.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Synchronizes route-specific document title, meta tags, canonicals (when
 * configured), and verified JSON-LD structured data during client navigation.
 */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolvePageSeo(pathname);

    document.title = seo.title;
    upsertMetaTag("name", "description", seo.description);
    upsertMetaTag("name", "robots", seo.robots);
    upsertMetaTag("property", "og:site_name", siteConfig.brandName);
    upsertMetaTag("property", "og:title", seo.title);
    upsertMetaTag("property", "og:description", seo.description);
    upsertMetaTag("property", "og:type", seo.ogType);
    upsertMetaTag("property", "og:url", seo.canonical);
    upsertMetaTag("property", "og:image", seo.image);
    upsertMetaTag("name", "twitter:card", "summary");
    upsertMetaTag("name", "twitter:title", seo.title);
    upsertMetaTag("name", "twitter:description", seo.description);
    upsertMetaTag("name", "twitter:image", seo.image);
    upsertCanonical(seo.canonical);

    document.head
      .querySelectorAll('script[data-gb-jsonld="true"]')
      .forEach((node) => node.remove());

    seo.schemas.forEach((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.gbJsonld = "true";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname]);

  return null;
}

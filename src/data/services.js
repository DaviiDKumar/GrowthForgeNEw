import { Globe, PenTool, Search, Target, TrendingUp } from "lucide-react";

/**
 * Single source of truth for all 5 GrowthBasket services.
 * Shared across Homepage, ServicesPage, ServicePage, Navbar, and SEO metadata.
 */
export const SERVICES_DATA = [
  {
    key: "websites",
    slug: "high-converting-websites",
    href: "/services/high-converting-websites",
    number: "01",
    category: "Digital architecture",
    shortLabel: "Websites",
    title: "High-Converting Websites",
    accentLabel: "Website",
    summary:
      "Fast, conversion-focused websites built to make people understand what you offer, trust your business, and take the next step.",
    description:
      "Your website should do more than look good. It should make people understand your business, trust it, and know exactly what to do next.",
    whoItIsFor:
      "Businesses whose current website looks outdated, loads slowly, or leaves prospective customers unclear on what to do next.",
    icon: Globe,
    highlights: [
      "Custom responsive development",
      "Conversion-first page hierarchy",
      "Fast, lightweight architecture",
      "Lead & enquiry integration",
    ],
    features: [
      [
        "Custom website development",
        "Engineered specifically for your offer rather than a generic template.",
      ],
      [
        "Conversion-focused structure",
        "Page hierarchy guides visitors naturally from problem to enquiry.",
      ],
      [
        "Mobile-first responsive design",
        "Clean reading order and tap targets across every screen width.",
      ],
      [
        "Fast and lightweight architecture",
        "Minimal bundle footprint so visitors never bounce waiting to load.",
      ],
      [
        "Clear calls-to-action",
        "Unambiguous next steps placed where decisions happen.",
      ],
      [
        "Lead and enquiry setup",
        "Connected contact and enquiry flows ready from day one.",
      ],
    ],
    process: [
      [
        "01",
        "Understand",
        "We understand your business, customers and goals before designing anything.",
      ],
      [
        "02",
        "Build",
        "We turn that strategy into a clean, responsive and purposeful website.",
      ],
      [
        "03",
        "Optimise",
        "We refine the experience so visitors can move from interest to action.",
      ],
    ],
    faqs: [
      {
        q: "How long does a custom business website take?",
        a: "Focused single-page or starter deployments typically take 3–5 days, while multi-page custom builds are usually delivered within 2 weeks depending on scope.",
      },
      {
        q: "Do I own the website code and design assets?",
        a: "Yes. All source code and design assets built for your project are transferred to you upon completion with no vendor lock-in.",
      },
    ],
    seo: {
      title: "High-Converting Websites & Custom Web Development | GrowthBasket",
      description:
        "Custom, fast, mobile-first websites engineered to clarify your offer, earn visitor trust, and convert traffic into enquiries.",
    },
  },
  {
    key: "meta-ads",
    slug: "meta-ads",
    href: "/services/meta-ads",
    number: "02",
    category: "Paid growth",
    shortLabel: "Meta Ads",
    title: "Meta Ads Campaigns",
    accentLabel: "Meta Ads",
    summary:
      "Targeted Meta Ads setup and creative direction built to reach high-intent prospects and turn attention into qualified enquiries.",
    description:
      "Getting clicks is easy. Getting the right people to pay attention, understand your offer and take action is where the real work begins.",
    whoItIsFor:
      "Businesses running ads that generate clicks without enquiries, or ready to launch structured lead-generation campaigns on Meta.",
    icon: Target,
    highlights: [
      "Audience research & targeting",
      "Ad creative & copy direction",
      "Pixel & conversion tracking",
      "Ongoing performance optimisation",
    ],
    features: [
      [
        "Campaign strategy",
        "Structured around qualified leads instead of vanity clicks.",
      ],
      [
        "Audience research",
        "Focused targeting built for local and high-intent buyers.",
      ],
      [
        "Ad creative direction",
        "Clear messaging that filters out unqualified browsers.",
      ],
      [
        "Campaign setup",
        "Pixel, event tracking, and clean ad-set structure.",
      ],
      [
        "Performance tracking",
        "Transparent reporting tied directly to enquiries.",
      ],
      [
        "Ongoing optimisation",
        "Iterative testing to keep cost per lead disciplined.",
      ],
    ],
    process: [
      [
        "01",
        "Target",
        "We identify the people most likely to need what your business offers.",
      ],
      [
        "02",
        "Launch",
        "We build campaigns around clear messaging, audiences and measurable goals.",
      ],
      [
        "03",
        "Optimise",
        "We monitor performance and improve campaigns based on what the data shows.",
      ],
    ],
    faqs: [
      {
        q: "Why do Meta Ads sometimes bring clicks without leads?",
        a: "Clicks fail to convert when ad targeting is too broad or when the landing page fails to reinforce the ad's offer and make the next step obvious.",
      },
      {
        q: "Can you pair Meta Ads with a dedicated landing page?",
        a: "Yes. Aligning campaign messaging directly with a fast, focused landing page is the core of our connected growth system.",
      },
    ],
    seo: {
      title: "Meta Ads Campaigns & Lead Generation | GrowthBasket",
      description:
        "Targeted Meta Ads strategy, creative direction, and conversion tracking built to turn paid attention into real customer enquiries.",
    },
  },
  {
    key: "seo",
    slug: "seo-visibility",
    href: "/services/seo-visibility",
    number: "03",
    category: "Search & AI visibility",
    shortLabel: "SEO & Visibility",
    title: "SEO & Search Visibility",
    accentLabel: "SEO & Visibility",
    summary:
      "Clean technical SEO, search-intent page structure, and clear authority signals for Google, Bing, and AI answer engines.",
    description:
      "Being online isn't enough. Your business needs clean technical foundations, clear service pages, and strong trust signals so search engines and AI systems can accurately understand and surface what you offer.",
    whoItIsFor:
      "Businesses that lose high-intent searches to competitors simply because their site structure and entity signals are unclear.",
    icon: Search,
    highlights: [
      "Technical & on-page SEO",
      "Structured data & entity clarity",
      "Search-intent content structure",
      "Local & service visibility foundations",
    ],
    features: [
      [
        "Google & Bing on-page SEO",
        "Clean headings, metadata, and intent-aligned service pages.",
      ],
      [
        "Structured entity & answer clarity",
        "Clear factual positioning and schema so search and AI systems understand your services.",
      ],
      [
        "Technical & structured data optimisation",
        "Fast crawlability, valid JSON-LD signals, and zero broken routes.",
      ],
      [
        "Local & service visibility",
        "Clear regional and service framing where relevant to buyer intent.",
      ],
      [
        "Keyword & search-intent direction",
        "Pages structured around real customer search phrasing.",
      ],
      [
        "Authority & content organisation",
        "Consistent internal linking across service pages and editorial insights.",
      ],
    ],
    process: [
      [
        "01",
        "Audit",
        "We identify technical, structural, and content clarity gaps holding back organic discoverability.",
      ],
      [
        "02",
        "Structure",
        "We build a clean, crawlable, schema-backed foundation around how buyers search.",
      ],
      [
        "03",
        "Strengthen",
        "We refine internal linking, supporting content, and Core Web Vitals over time.",
      ],
    ],
    faqs: [
      {
        q: "Do you guarantee #1 rankings on Google or AI tools?",
        a: "No ethical agency can guarantee specific algorithmic placements. We build the technical foundations, clarity, and structured authority that make your site genuinely discoverable and competitive.",
      },
      {
        q: "Why does technical performance matter for SEO?",
        a: "Slow pages, missing metadata, and broken client-side rendering hinder both crawlability and user engagement metrics.",
      },
    ],
    seo: {
      title: "SEO & Search Visibility Architecture | GrowthBasket",
      description:
        "Technical SEO, structured data, and search-intent content architecture built for Google, Bing, and modern AI answer systems.",
    },
  },
  

];

export const SERVICES_BY_KEY = Object.fromEntries(
  SERVICES_DATA.map((service) => [service.key, service])
);

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Check, ChevronRight, Minus } from "lucide-react";
import { Link } from "react-router-dom";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const plans = [
  {
    id: "01",
    key: "meta-ads",
    name: "Meta Ads",
    label: "Get discovered",
    description:
      "Put your business in front of the right people and create a steady stream of attention from potential customers.",
    features: [
      "Meta Ads setup",
      "Audience & campaign strategy",
      "Ad creative direction",
      "Campaign tracking",
      "Monthly performance review",
    ],
    featured: false,
  },
  {
    id: "02",
    key: "website",
    name: "Website",
    label: "Make it clear",
    description:
      "Turn visitors into interested prospects with a website that clearly explains your business and makes the next step obvious.",
    features: [
      "Custom business website",
      "Conversion-focused structure",
      "Mobile-first responsive design",
      "Clear service presentation",
      "Lead & enquiry setup",
      "Performance optimisation",
    ],
    featured: true,
  },
  {
    id: "03",
    key: "scale",
    name: "Scale",
    label: "Turn attention into growth",
    description:
      "Bring your advertising, website and conversion journey together so your digital presence can keep improving as you grow.",
    features: [
      "Meta Ads management",
      "Ongoing website optimisation",
      "Conversion improvements",
      "Lead journey optimisation",
      "Performance tracking",
      "Priority support",
    ],
    featured: false,
  },
];

const comparisonRows = [
  { feature: "Meta Ads setup & targeting", ads: true, website: false, scale: true },
  { feature: "Custom conversion website", ads: false, website: true, scale: true },
  { feature: "Search & visibility structure", ads: false, website: true, scale: true },
  { feature: "Lead & enquiry tracking", ads: true, website: true, scale: true },
  { feature: "Ongoing campaign & CRO iteration", ads: false, website: false, scale: true },
  { feature: "Priority support", ads: false, website: false, scale: true },
];

const Pricing = () => {
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: mainRef });
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <main
      ref={mainRef}
      className="relative min-h-screen overflow-x-clip bg-[#08090A] text-[#F1F0ED]"
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress, transformOrigin: "left" }}
          className="fixed left-0 top-0 z-[115] h-[2px] w-full bg-[#B9B8B2]"
        />
      )}

      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 pt-28 text-xs text-[#777873]"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#D4D2CC]">Pricing</span>
        </nav>

        {/* HERO */}
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#92928D]">
              <span className="h-px w-12 bg-[#777873]" />
              Pricing &amp; engagements
            </div>

            <h1 className="mt-8 font-display text-[clamp(2.75rem,7vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.045em]">
              Pick the exact piece your business needs
              <span className="text-[#777873]">.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-[1.9] text-[#A5A49F] sm:text-lg">
              Compare all three engagement models side-by-side below. Every
              scope is quoted transparently around your goals after a short
              discovery review.
            </p>
          </div>
        </section>

        {/* 3-COLUMN MONOCHROME TIERS */}
        <section className="border-t border-white/10 py-16 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.key}
                className={`flex flex-col justify-between border p-8 sm:p-10 ${
                  plan.featured
                    ? "border-white/35 bg-[#101112]"
                    : "border-white/10 bg-[#08090A]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#777873]">
                      {plan.id}
                    </span>
                    {plan.featured && (
                      <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#EAE9E5]">
                        Most common start
                      </span>
                    )}
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-medium text-[#F1F0ED]">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#777873]">
                    {plan.label}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-[#92928D]">
                    {plan.description}
                  </p>

                  <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-sm text-[#D4D2CC]"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-[#92928D]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contactus"
                  className={`group mt-10 inline-flex w-full items-center justify-between rounded-full px-6 py-3.5 text-sm font-medium transition-colors ${
                    plan.featured
                      ? "bg-[#EAE9E5] text-[#111210] hover:bg-white"
                      : "border border-white/20 text-[#EAE9E5] hover:border-white/50 hover:text-white"
                  }`}
                >
                  <span>Request custom scope</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* COMPARISON MATRIX */}
        <section className="border-t border-white/10 py-16 pb-28 sm:py-24">
          <div className="mb-10">
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              Compare scope
            </span>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.035em] sm:text-4xl">
              What is included in each tier
            </h2>
          </div>

          <div className="overflow-x-auto border border-white/10 bg-[#101112]">
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 bg-[#141517] hover:bg-[#141517]">
                  <TableHead className="px-6 py-4 text-xs uppercase tracking-[0.14em] text-[#92928D]">
                    Deliverable
                  </TableHead>
                  <TableHead className="px-6 py-4 text-center text-xs uppercase tracking-[0.14em] text-[#92928D]">
                    Meta Ads
                  </TableHead>
                  <TableHead className="px-6 py-4 text-center text-xs uppercase tracking-[0.14em] text-[#F1F0ED]">
                    Website
                  </TableHead>
                  <TableHead className="px-6 py-4 text-center text-xs uppercase tracking-[0.14em] text-[#92928D]">
                    Scale
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonRows.map((row) => (
                  <TableRow
                    key={row.feature}
                    className="border-white/[0.07] hover:bg-white/[0.02]"
                  >
                    <TableCell className="px-6 py-4 text-[#D4D2CC]">
                      {row.feature}
                    </TableCell>
                    {[row.ads, row.website, row.scale].map((included, i) => (
                      <TableCell key={i} className="px-6 py-4 text-center">
                        {included ? (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/25 text-[#F1F0ED]">
                            <Check className="size-3" />
                          </span>
                        ) : (
                          <Minus className="mx-auto size-4 text-[#555651]" />
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Pricing;

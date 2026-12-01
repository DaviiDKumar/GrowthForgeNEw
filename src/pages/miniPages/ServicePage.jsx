import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES_BY_KEY } from "../../data/services";
import NotFoundPage from "../NotFoundPage";

const EDITORIAL_COPY = {
  websites: {
    introEyebrow: "A considered approach",
    introLead: "Good work isn’t about doing more.",
    introMuted: "It’s about getting the important things right.",
    introSecondary:
      "Every decision is made with a clear purpose: to create an experience that feels considered, communicates clearly and contributes to meaningful business results.",
    processEyebrow: "The process",
    processLead: "Thoughtful from the first step.",
    processMuted: "Intentional to the last.",
    processSub:
      "A clear process gives every stage of the work direction, purpose and room for the details that make the difference.",
    closingEyebrow: "Where do we go from here?",
    closingLead: "Let’s make something",
    closingMuted: "worth remembering.",
    closingSub:
      "Tell us what you’re working towards. We’ll help you find the right way to get there.",
  },
  "meta-ads": {
    introEyebrow: "Attention with intent",
    introLead: "Clicks are easy to buy.",
    introMuted: "Turning them into enquiries takes discipline.",
    introSecondary:
      "Every campaign is built around clear positioning, focused audience targeting, and ad messaging that speaks directly to high-intent buyers.",
    processEyebrow: "Campaign rhythm",
    processLead: "Targeted from the first impression.",
    processMuted: "Measured to every enquiry.",
    processSub:
      "A structured campaign setup ensures your budget reaches people ready to take action instead of leaking on passive clicks.",
    closingEyebrow: "Ready to capture demand?",
    closingLead: "Let’s turn attention",
    closingMuted: "into qualified leads.",
    closingSub:
      "Share what you offer and who you want to reach. We’ll outline a focused campaign approach.",
  },
  seo: {
    introEyebrow: "Search & answer clarity",
    introLead: "Being online isn’t enough.",
    introMuted: "Buyers need to find you when they search.",
    introSecondary:
      "Every page is structured for clean crawlability, factual authority, and clear search-intent alignment across search engines and AI answer systems.",
    processEyebrow: "Visibility architecture",
    processLead: "Structured for search engines.",
    processMuted: "Built for human trust.",
    processSub:
      "Clean technical foundations and clear service positioning help the right customers discover your business organically.",
    closingEyebrow: "Ready to be found?",
    closingLead: "Let’s make your business",
    closingMuted: "easy to discover.",
    closingSub:
      "Tell us what your customers search for. We’ll uncover the technical and structural gaps holding back visibility.",
  },
  "ui-ux": {
    introEyebrow: "Clarity by design",
    introLead: "Interfaces should never",
    introMuted: "make visitors work to understand.",
    introSecondary:
      "Every layout, typographic hierarchy, and responsive breakpoint is crafted so prospective customers feel confident navigating your business.",
    processEyebrow: "Design discipline",
    processLead: "Structured around real users.",
    processMuted: "Refined in every detail.",
    processSub:
      "We combine clear information architecture with calm visual craft so every interaction moves visitors closer to an enquiry.",
    closingEyebrow: "Ready to refine your interface?",
    closingLead: "Let’s design an experience",
    closingMuted: "visitors trust at first glance.",
    closingSub:
      "Share your current website or product flow. We’ll identify where usability friction is slowing users down.",
  },
  conversion: {
    introEyebrow: "Fewer leaks, more enquiries",
    introLead: "Traffic means little",
    introMuted: "when visitors hesitate to act.",
    introSecondary:
      "We align your ad promises, landing-page clarity, trust signals, and contact flows so existing attention converts into real conversations.",
    processEyebrow: "Optimisation cycle",
    processLead: "Diagnose the drop-off.",
    processMuted: "Make the next step obvious.",
    processSub:
      "By removing friction across copy, proof, and enquiry forms, every rupee spent on acquisition works harder.",
    closingEyebrow: "Want more from existing traffic?",
    closingLead: "Let’s turn hesitant clicks",
    closingMuted: "into confident enquiries.",
    closingSub:
      "Tell us where visitors currently land and drop off. We’ll pinpoint the highest-impact conversion fixes.",
  },
};

const ServicePage = ({ service }) => {
  const data = SERVICES_BY_KEY[service];
  const copy = EDITORIAL_COPY[service] || EDITORIAL_COPY.websites;
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: mainRef });
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  if (!data) return <NotFoundPage />;

  const steps = data.process.slice(0, 3);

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
          className="flex flex-wrap items-center gap-2 pt-28 text-xs text-[#777873]"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight size={13} />
          <Link to="/services" className="transition-colors hover:text-white">
            Services
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#D4D2CC]">{data.title}</span>
        </nav>

        {/* HERO */}
        <section className="relative flex min-h-[600px] flex-col justify-center py-20 lg:min-h-[760px] lg:py-28">
          <div className="max-w-5xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.8 }}
              className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#92928D]"
            >
              <span className="h-px w-12 bg-[#777873]" />
              {data.category}
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                delay: reducedMotion ? 0 : 0.1,
              }}
              className="mt-10 font-display text-[clamp(2.75rem,8vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.045em]"
            >
              {data.title}
              <span className="text-[#777873]">.</span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.85,
                delay: reducedMotion ? 0 : 0.25,
              }}
              className="mt-10 max-w-2xl text-lg leading-[1.9] text-[#A5A49F] sm:text-xl"
            >
              {data.description}
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.5 }}
              className="mt-12 pb-8 sm:pb-0"
            >
              <Link
                to="/contactus"
                className="group inline-flex items-center gap-5 rounded-full bg-[#EAE9E5] px-7 py-4 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
              >
                Discuss your project
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>
          </div>

          <div className="mt-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-[#777873] sm:absolute sm:bottom-10 sm:left-0 sm:mt-0">
            <span className="h-px w-8 bg-[#777873]" />
            Scroll to explore
          </div>
        </section>

        {/* EDITORIAL INTRODUCTION */}
        <section className="border-t border-white/10 py-24 sm:py-36">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.8 }}
          >
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              {copy.introEyebrow}
            </span>

            <h2 className="mt-8 max-w-4xl font-display text-4xl font-medium leading-[1.1] tracking-[-0.04em] sm:text-6xl">
              {copy.introLead}
              <span className="text-[#777873]"> {copy.introMuted}</span>
            </h2>

            <div className="mt-14 max-w-3xl border-l border-white/20 pl-6 sm:ml-auto sm:pl-10">
              <p className="text-lg leading-[1.95] text-[#A5A49F] sm:text-xl">
                {data.whoItIsFor}
              </p>

              <p className="mt-7 text-base leading-[1.95] text-[#858680]">
                {copy.introSecondary}
              </p>
            </div>
          </motion.div>
        </section>

        {/* THREE PROCESS CHAPTERS */}
        <section className="border-t border-white/10 py-24 sm:py-36">
          <div className="mb-20 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              {copy.processEyebrow}
            </span>

            <h2 className="mt-8 font-display text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-6xl">
              {copy.processLead}
              <span className="text-[#777873]"> {copy.processMuted}</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#92928D]">
              {copy.processSub}
            </p>
          </div>

          <div className="border-t border-white/15">
            {steps.map(([num, title, description], index) => (
              <motion.article
                key={num}
                initial={reducedMotion ? false : { opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.75,
                  delay: reducedMotion ? 0 : index * 0.08,
                }}
                className="group border-b border-white/15 py-12 sm:py-16"
              >
                <div className="flex flex-col gap-7 sm:flex-row sm:gap-16">
                  <span className="font-mono text-4xl leading-none tracking-tight text-[#555651] transition-colors duration-500 group-hover:text-[#A5A49F] sm:w-32 sm:text-5xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="max-w-4xl flex-1">
                    <h3 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#EAE9E5] transition-colors duration-300 group-hover:text-white sm:text-4xl">
                      {title}
                    </h3>

                    <p className="mt-6 max-w-2xl text-base leading-[1.95] text-[#92928D] sm:text-lg">
                      {description}
                    </p>
                  </div>

                  <div className="hidden items-start pt-2 sm:flex">
                    <ArrowUpRight className="size-5 text-[#777873] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CLOSING */}
        <section className="border-t border-white/10 py-24 sm:py-36">
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              {copy.closingEyebrow}
            </span>

            <h2 className="mt-8 font-display text-5xl font-medium leading-[1.02] tracking-[-0.045em] sm:text-7xl">
              {copy.closingLead}
              <span className="block text-[#777873]">{copy.closingMuted}</span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-[#92928D]">
              {copy.closingSub}
            </p>

            <Link
              to="/contactus"
              className="group mt-10 inline-flex items-center gap-5 border-b border-white/30 pb-3 text-sm text-[#EAE9E5] transition-colors hover:border-white hover:text-white"
            >
              Start a conversation
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ServicePage;

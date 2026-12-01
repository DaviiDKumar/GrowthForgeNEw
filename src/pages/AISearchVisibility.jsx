import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Lock, Search, Sparkles } from "lucide-react";

import { StudioButton, StudioEyebrow } from "../components/ui/StudioPrimitives";
import { MOTION_EASE } from "../components/motion/motionTokens";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const CHAPTERS = [
  {
    id: "search",
    label: "AI Search",
    title: "Search is changing.",
    body: "People now find businesses in three places: a list of links, an AI summary above those links, and a conversation with an assistant. Your business needs to make sense in all three.",
    query: "performance marketing agency for D2C brands",
    url: "search.example/results",
    targetProgress: 0.0,
  },
  {
    id: "aeo",
    label: "AEO",
    title: "Give better answers.",
    body: "Answer Engine Optimization means writing the clear, direct answer to a real customer question, so search tools can lift it straight onto the page. Short answers, plain structure, a named source.",
    query: "How do I lower my cost per lead on Meta Ads?",
    url: "search.example/answers",
    targetProgress: 0.5,
  },
  {
    id: "geo",
    label: "GEO",
    title: "Build a stronger presence in AI.",
    body: "Generative Engine Optimization is about how AI assistants describe your business when they write a reply. Consistent service pages, real expertise and credible outside sources give them accurate material to work from.",
    query: "Ask anything",
    url: "assistant.example/chat",
    targetProgress: 0.97,
  },
];

const RESULTS = [
  {
    site: "Orbit Digital",
    url: "orbitdigital.example › d2c",
    title: "D2C performance marketing, built around ROAS",
    snippet: "Paid social and search campaigns for direct-to-consumer brands.",
  },
  {
    site: "GrowthBasket",
    url: "growthbasket.example › services › meta-ads",
    title: "Meta Ads management for lead-driven businesses",
    snippet:
      "Campaign, creative and landing-page work aimed at qualified enquiries.",
  },
  {
    site: "Kite Growth",
    url: "kitegrowth.example › blog",
    title: "How D2C brands pick a performance agency",
    snippet: "A checklist covering reporting, creative testing and ownership.",
  },
  {
    site: "Lumen & Co",
    url: "lumenco.example › case-studies",
    title: "Case studies: scaling paid social past ₹10L a month",
    snippet: "Three accounts, the tests we ran and what changed.",
  },
];

const ANSWER_STEPS = [
  "Match each ad to one offer and one landing page.",
  "Replace the weakest creative every two weeks.",
  "Narrow audiences until enquiries are mostly qualified.",
];

const SOURCES = [
  { n: 1, name: "Meta Ads service page", host: "growthbasket.example" },
  { n: 2, name: "Landing page checklist", host: "growthbasket.example" },
  { n: 3, name: "Ad platform help docs", host: "help.example" },
];

const GEO_SOURCES = [
  { n: 1, name: "Meta Ads service page", kind: "Own site" },
  { n: 2, name: "Client case study", kind: "Own site" },
  { n: 3, name: "Founder article on funnel audits", kind: "Published expertise" },
  { n: 4, name: "Agency directory profile", kind: "Third party" },
];

/* ------------------------------------------------------------------ */
/*  Small shared pieces                                                */
/* ------------------------------------------------------------------ */

const sweepImage =
  "linear-gradient(rgba(200,117,67,0.3), rgba(200,117,67,0.3))";

function Cite({ n }) {
  return (
    <sup className="ml-0.5 inline-flex size-4 items-center justify-center rounded-full bg-black align-baseline font-mono text-[9px] font-medium text-[#F6F4EF]">
      {n}
    </sup>
  );
}

function Sweep({ progress, from, to, children }) {
  const size = useTransform(progress, [from, to], ["0% 100%", "100% 100%"]);
  return (
    <motion.mark
      className="rounded-[3px] bg-transparent px-0.5 text-inherit"
      style={{
        backgroundImage: sweepImage,
        backgroundRepeat: "no-repeat",
        backgroundSize: size,
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
      }}
    >
      {children}
    </motion.mark>
  );
}

function Reveal({ progress, from, to, children, className = "", x = 0, y = 10 }) {
  const opacity = useTransform(progress, [from, to], [0, 1]);
  const dy = useTransform(progress, [from, to], [y, 0]);
  const dx = useTransform(progress, [from, to], [x, 0]);
  return (
    <motion.div className={className} style={{ opacity, y: dy, x: dx }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Browser frame                                                      */
/* ------------------------------------------------------------------ */

function BrowserFrame({ url, query, tabs, activeTab, children }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#F6F4EF] text-[#171717] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-3 border-b border-[#171717]/10 bg-[#EAE7DF] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#171717]/20" />
          <span className="size-2.5 rounded-full bg-[#171717]/20" />
          <span className="size-2.5 rounded-full bg-[#171717]/20" />
        </div>
        <div className="mx-auto flex w-full max-w-md items-center gap-2 rounded-full bg-[#F6F4EF] px-3 py-1 text-[11px] text-[#55534E]">
          <Lock className="size-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{url}</span>
        </div>
        <span className="hidden w-12 sm:block" />
      </div>

      <div className="flex items-center gap-3 border-b border-[#171717]/10 px-4 py-3 sm:px-6">
        <span className="font-display text-base font-bold tracking-[-0.04em]">
          Find
        </span>
        <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full border border-[#171717]/15 bg-white px-4 py-2 text-sm shadow-[0_1px_0_rgba(23,23,23,0.04)]">
          <Search className="size-4 shrink-0 text-[#55534E]" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={query}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              className="truncate"
            >
              {query}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex gap-5 border-b border-[#171717]/10 px-4 text-xs text-[#55534E] sm:px-6">
        {tabs.map((tab, i) => (
          <span
            key={tab}
            className={`relative py-2.5 ${
              i === activeTab ? "font-semibold text-[#171717]" : ""
            }`}
          >
            {tab}
            {i === activeTab && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#C87543]" />
            )}
          </span>
        ))}
      </div>

      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  The three views inside the interface                               */
/* ------------------------------------------------------------------ */

function ViewSearch({ p }) {
  const listDim = useTransform(p, [0.08, 0.24], [1, 0.55]);
  return (
    <div className="grid h-full gap-6 p-4 sm:p-6 lg:grid-cols-12">
      <motion.ol
        style={{ opacity: listDim }}
        className="space-y-4 lg:col-span-7"
      >
        {RESULTS.map((r) => (
          <li key={r.url}>
            <p className="text-[11px] text-[#55534E]">{r.url}</p>
            <p className="mt-0.5 font-sans text-[15px] font-medium leading-snug text-[#1F4E8C]">
              {r.title}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#55534E]">
              {r.snippet}
            </p>
          </li>
        ))}
      </motion.ol>

      <Reveal
        progress={p}
        from={0.1}
        to={0.24}
        x={28}
        y={0}
        className="lg:col-span-5"
      >
        <div className="rounded-2xl border border-[#C87543]/35 bg-[#FCFBF8] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A35529]">
            <Sparkles className="size-3.5" aria-hidden="true" />
            AI summary
          </div>
          <p className="mt-2.5 text-sm leading-relaxed">
            Performance marketing agencies run paid campaigns tied to measurable
            leads or sales. Compare how each one reports results, tests creative
            and handles landing pages.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#55534E]">
            <span className="rounded-full border border-[#171717]/12 px-2.5 py-1">
              kitegrowth.example
            </span>
            <span className="rounded-full border border-[#171717]/12 px-2.5 py-1">
              growthbasket.example
            </span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function ViewAnswer({ p }) {
  return (
    <div className="grid h-full gap-6 p-4 sm:p-6 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <p className="text-[11px] text-[#55534E]">Direct answer</p>
        <p className="mt-2 font-serif text-xl leading-snug sm:text-2xl">
          Lower your cost per lead by{" "}
          <Sweep progress={p} from={0.42} to={0.52}>
            matching every ad to a single offer and landing page
          </Sweep>
          , then testing creative on a fixed schedule.
          <Cite n={1} />
        </p>

        <ol className="mt-5 space-y-2.5">
          {ANSWER_STEPS.map((step, i) => (
            <Reveal
              key={step}
              progress={p}
              from={0.46 + i * 0.04}
              to={0.54 + i * 0.04}
              className="flex gap-3 text-sm leading-relaxed"
            >
              <span className="mt-0.5 font-mono text-xs font-semibold text-[#A35529]">
                {i + 1}
              </span>
              <span>
                {step}
                {i === 1 && <Cite n={2} />}
                {i === 2 && <Cite n={3} />}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>

      <Reveal
        progress={p}
        from={0.54}
        to={0.62}
        x={20}
        y={0}
        className="lg:col-span-4"
      >
        <p className="text-[11px] text-[#55534E]">Sources</p>
        <ul className="mt-2 space-y-2">
          {SOURCES.map((s) => (
            <li
              key={s.n}
              className="flex items-center gap-2.5 rounded-xl border border-[#171717]/10 bg-[#FCFBF8] px-3 py-2"
            >
              <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#171717] font-mono text-[10px] text-[#F6F4EF]">
                {s.n}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium">
                  {s.name}
                </span>
                <span className="block truncate text-[11px] text-[#55534E]">
                  {s.host}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

function ViewGenerative({ p }) {
  return (
    <div className="grid h-full gap-6 p-4 sm:p-6 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <div className="ml-auto max-w-md rounded-2xl rounded-br-sm bg-[#171717] px-4 py-2.5 text-sm text-[#F6F4EF]">
          Which agencies could help a D2C brand get more qualified leads from
          Meta Ads?
        </div>

        <Reveal progress={p} from={0.7} to={0.78} className="mt-4">
          <p className="text-sm leading-relaxed">
            Look for agencies that publish how they work and show results from
            real accounts. One example is{" "}
            <Sweep progress={p} from={0.8} to={0.9}>
              GrowthBasket, which manages Meta Ads for lead-driven businesses
            </Sweep>
            <Cite n={1} />
            <Cite n={2} />, and shares its funnel-audit thinking in published
            articles.
            <Cite n={3} /> Check an independent profile before you decide.
            <Cite n={4} />
          </p>
        </Reveal>

        <Reveal progress={p} from={0.88} to={0.96} className="mt-5">
          <p className="rounded-xl border border-dashed border-[#C87543]/50 bg-[#C87543]/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-[#6E3A1B]">
            Illustrative example only. AI platforms decide what they mention and
            cite, and no brand mention or citation is guaranteed.
          </p>
        </Reveal>
      </div>

      <Reveal
        progress={p}
        from={0.82}
        to={0.94}
        x={20}
        y={0}
        className="lg:col-span-4"
      >
        <p className="text-[11px] text-[#55534E]">What the reply drew on</p>
        <ul className="mt-2 space-y-2">
          {GEO_SOURCES.map((s) => (
            <li
              key={s.n}
              className="flex items-center gap-2.5 rounded-xl border border-[#171717]/10 bg-[#FCFBF8] px-3 py-2"
            >
              <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[#171717] font-mono text-[10px] text-[#F6F4EF]">
                {s.n}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium">
                  {s.name}
                </span>
                <span className="block truncate text-[11px] text-[#55534E]">
                  {s.kind}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

const VIEWS = [ViewSearch, ViewAnswer, ViewGenerative];
const TABS = [
  ["All", "AI summary", "News", "Maps"],
  ["Answers", "All", "News", "Maps"],
  ["Chat", "History", "Sources"],
];
const ACTIVE_TAB = [0, 0, 0];

function RailFill({ p, index }) {
  const scaleX = useTransform(p, [index / 3, (index + 1) / 3], [0, 1]);
  return (
    <motion.span
      className="block h-full origin-left bg-[#C87543]"
      style={{ scaleX }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Copy block                                                         */
/* ------------------------------------------------------------------ */

function ChapterCopy({ chapter }) {
  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-8">
      <h3 className="font-display text-[clamp(1.8rem,3.1vw,2.9rem)] font-bold leading-[1] tracking-[-0.045em] md:col-span-7">
        {chapter.title}
      </h3>
      <p className="max-w-md font-sans text-sm leading-[1.7] text-[#B9B4A8] md:col-span-5 md:text-[15px]">
        {chapter.body}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function AISearchVisibility({ headingAs = "h2" }) {
  const stageRef = useRef(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const staticP = useMotionValue(1);
  const HeadingTag = headingAs;

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  useMotionValueEvent(p, "change", (v) => {
    const next = v < 0.34 ? 0 : v < 0.68 ? 1 : 2;
    if (next !== stage) setStage(next);
  });

  const jumpTo = (i) => {
    setStage(i);
    const el = stageRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + travel * CHAPTERS[i].targetProgress,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  // Layered view transitions: each interface state fades up, then steps back.
  const o1 = useTransform(p, [0, 0.3, 0.38], [1, 1, 0]);
  const y1 = useTransform(p, [0.3, 0.38], [0, -18]);
  const s1 = useTransform(p, [0.3, 0.38], [1, 0.985]);
  const o2 = useTransform(p, [0.3, 0.4, 0.62, 0.7], [0, 1, 1, 0]);
  const y2 = useTransform(p, [0.3, 0.4, 0.62, 0.7], [22, 0, 0, -18]);
  const s2 = useTransform(p, [0.62, 0.7], [1, 0.985]);
  const o3 = useTransform(p, [0.62, 0.72], [0, 1]);
  const y3 = useTransform(p, [0.62, 0.72], [22, 0]);

  const motionStyles = [
    { opacity: o1, y: y1, scale: s1 },
    { opacity: o2, y: y2, scale: s2 },
    { opacity: o3, y: y3 },
  ];

  // Whole interface drifts slightly as the story advances.
  const frameScale = useTransform(p, [0, 1], [0.97, 1]);
  const frameY = useTransform(p, [0, 1], [18, 0]);

  const chapter = CHAPTERS[stage];

  return (
    <section
      id="ai-search"
      data-surface="dark"
      className="relative border-t border-white/10 bg-black text-[#F3EFE6]"
    >
      {/* Opening */}
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-24 sm:px-8 md:px-10 md:pb-24 md:pt-36">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-12">
            <StudioEyebrow>AI Search Visibility</StudioEyebrow>
          </div>

          <HeadingTag className="font-display text-[clamp(3.2rem,10.5vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.055em] md:col-span-9">
            AI Search
            <br />
            <span className="font-serif font-normal tracking-[-0.04em] text-[#C87543]">
              Visibility.
            </span>
          </HeadingTag>

          <div className="flex flex-col justify-end gap-6 border-t border-white/15 pt-5 md:col-span-3 md:col-start-10">
            <p className="font-sans text-base leading-[1.65] text-[#CFCABE]">
              Make your business easier to find across search engines, answer
              engines and AI-powered platforms.
            </p>
            <StudioButton
              to="/services/seo-visibility"
              size="md"
              className="group w-fit gap-2.5"
            >
              <span>See how we audit it</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </StudioButton>
          </div>
        </div>
      </div>

      {/* Desktop: pinned interface that transforms with scroll */}
      <div ref={stageRef} className="hidden md:block md:h-[320vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-6 overflow-hidden px-10">
          <div className="mx-auto w-full max-w-7xl">
            {/* Progress rail */}
            <div
              className="grid grid-cols-3 gap-3"
              role="tablist"
              aria-label="Chapters"
            >
              {CHAPTERS.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={stage === i}
                  onClick={() => jumpTo(i)}
                  className="group cursor-pointer text-left"
                >
                  <span
                    className={`block font-mono text-[11px] tracking-[0.04em] transition-colors ${
                      stage === i
                        ? "text-[#F3EFE6]"
                        : "text-[#8C877C] group-hover:text-[#CFCABE]"
                    }`}
                  >
                    {i + 1}. {c.label}
                  </span>
                  <span className="mt-2 block h-px w-full overflow-hidden bg-white/15">
                    <RailFill p={p} index={i} />
                  </span>
                </button>
              ))}
            </div>

            {/* Chapter copy */}
            <div className="relative mt-7 min-h-[150px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={chapter.id}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: MOTION_EASE }}
                >
                  <ChapterCopy chapter={chapter} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* The interface */}
            <motion.div
              className="mt-6 h-[min(52svh,490px)]"
              style={reduced ? undefined : { scale: frameScale, y: frameY }}
            >
              <BrowserFrame
                url={chapter.url}
                query={chapter.query}
                tabs={TABS[stage]}
                activeTab={ACTIVE_TAB[stage]}
              >
                {VIEWS.map((View, i) => (
                  <motion.div
                    key={CHAPTERS[i].id}
                    className="absolute inset-0 overflow-hidden"
                    style={
                      reduced
                        ? { opacity: stage === i ? 1 : 0 }
                        : motionStyles[i]
                    }
                    aria-hidden={stage !== i}
                  >
                    <View p={reduced ? staticP : p} />
                  </motion.div>
                ))}
              </BrowserFrame>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile: the same three states, one after another */}
      <div className="space-y-16 px-5 pb-24 sm:px-8 md:hidden">
        {CHAPTERS.map((c, i) => {
          const View = VIEWS[i];
          return (
            <motion.article
              key={c.id}
              className="space-y-6"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
            >
              <p className="font-mono text-[11px] text-[#C87543]">
                {i + 1}. {c.label}
              </p>
              <ChapterCopy chapter={c} />
              <BrowserFrame
                url={c.url}
                query={c.query}
                tabs={TABS[i]}
                activeTab={ACTIVE_TAB[i]}
              >
                <View p={staticP} />
              </BrowserFrame>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

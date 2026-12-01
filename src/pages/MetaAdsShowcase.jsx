import { useRef, useState } from "react";
import { Link } from "react-router-dom";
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
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { StudioButton, StudioEyebrow } from "../components/ui/StudioPrimitives";
import { MOTION_EASE } from "../components/motion/motionTokens";

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const CHAPTERS = [
  {
    id: "spend",
    label: "Spend",
    title: "Budget goes where buyers are.",
    body: "Over ₹3 lakhs of Meta Ads spend across 2 active clients, aimed at high-intent audiences first and kept away from casual browsers.",
    figure: "₹3L+",
    figureLabel: "Ad spend managed",
    targetProgress: 0.0,
  },
  {
    id: "leads",
    label: "Leads",
    title: "More enquiries, cheaper clicks.",
    body: "Regular creative refreshes and tighter audiences brought in 44,000+ leads while the cost of each click kept coming down.",
    figure: null,
    figureLabel: "Leads generated",
    targetProgress: 0.5,
  },
  {
    id: "revenue",
    label: "Revenue",
    title: "Lower cost meets better conversion.",
    body: "Ads and landing pages are built as one funnel, so cheaper traffic lands on a page that matches the message. Clients report revenue up 35–38%.",
    figure: "+35–38%",
    figureLabel: "Reported client revenue growth",
    targetProgress: 0.97,
  },
];

const FOCUS = [
  { label: "High-intent prospecting", note: "Filtering out casual browsers", w: "82%", c: "#F3EFE6" },
  { label: "Creative hook testing", note: "Ad copy that speaks to buyer pain", w: "68%", c: "#C87543" },
  { label: "Retargeting and lead capture", note: "Warm follow-up to close enquiries", w: "54%", c: "#8DBFB3" },
];

const METRICS = [
  { key: "clients", value: "2", label: "Active clients" },
  { key: "spend", value: "₹3L+", label: "Ad spend managed" },
  { key: "leads", value: "44K+", label: "Leads generated" },
  { key: "revenue", value: "+35–38%", label: "Revenue lift" },
];
const METRIC_STAGE = { spend: 0, leads: 1, revenue: 2 };

const CREAM = "#F3EFE6";
const CLAY = "#C87543";
const SAGE = "#8DBFB3";

/* ------------------------------------------------------------------ */
/*  Chart layers (all driven by one progress value)                    */
/* ------------------------------------------------------------------ */

function FocusRow({ item, i, p }) {
  const width = useTransform(p, [0.02 + i * 0.05, 0.22 + i * 0.05], ["0%", item.w]);
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-sans font-medium text-[#F3EFE6]">{item.label}</span>
        <span className="hidden font-sans text-xs text-[#A8A396] sm:block">
          {item.note}
        </span>
      </div>
      <div className="mt-2 h-1 w-full rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ width, background: item.c }}
        />
      </div>
    </div>
  );
}

function Chart({ p }) {
  const focusOpacity = useTransform(p, [0, 0.3, 0.38], [1, 1, 0]);
  const focusY = useTransform(p, [0.3, 0.38], [0, -14]);
  const axesOpacity = useTransform(p, [0.3, 0.42], [0, 1]);

  const lineIn = useTransform(p, [0.38, 0.66], [0, 1]);
  const revenueIn = useTransform(p, [0.7, 0.94], [0, 1]);
  const dim = useTransform(p, [0.7, 0.8], [1, 0.3]);
  const dotsOpacity = useTransform(p, [0.62, 0.68], [0, 1]);
  const revDot = useTransform(p, [0.92, 0.97], [0, 1]);

  return (
    <div className="absolute inset-0 px-4 pb-3 sm:px-8 sm:pb-4">
      {/* Stage 1: where the budget is focused */}
      <motion.div
        style={{ opacity: focusOpacity, y: focusY }}
        className="absolute inset-x-4 bottom-4 space-y-4 sm:inset-x-8 sm:bottom-6 sm:space-y-5"
      >
        {FOCUS.map((item, i) => (
          <FocusRow key={item.label} item={item} i={i} p={p} />
        ))}
        <p className="font-sans text-xs text-[#8C877C]">
          Relative emphasis of the budget, shown for illustration.
        </p>
      </motion.div>

      {/* Stages 2 and 3: the efficiency curves */}
      <motion.div style={{ opacity: axesOpacity }} className="absolute inset-0">
        <svg
          viewBox="0 0 1000 300"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Illustrative trend: lead volume rises while cost per click falls, followed by client revenue rising."
        >
          {[60, 150, 240].map((y) => (
            <line
              key={y}
              x1="0"
              x2="1000"
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.09)"
              strokeDasharray="3 6"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          <motion.g style={{ opacity: dim }}>
            <motion.path
              d="M 20 60 C 220 70, 380 110, 560 160 C 740 205, 860 225, 980 232"
              fill="none"
              stroke={CLAY}
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: lineIn }}
            />
            <motion.path
              d="M 20 250 C 220 240, 380 190, 560 130 C 740 70, 860 45, 980 30"
              fill="none"
              stroke={SAGE}
              strokeWidth="3.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: lineIn }}
            />
          </motion.g>

          <motion.path
            d="M 20 275 C 300 270, 520 250, 700 205 C 820 175, 900 140, 980 105"
            fill="none"
            stroke={CREAM}
            strokeWidth="4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ pathLength: revenueIn }}
          />
        </svg>

        {/* End-of-line labels sit in HTML so they never stretch */}
        <motion.span
          style={{ opacity: dotsOpacity }}
          className="absolute right-0 top-[2%] font-sans text-xs text-[#8DBFB3]"
        >
          Leads
        </motion.span>
        <motion.span
          style={{ opacity: dotsOpacity }}
          className="absolute right-0 top-[72%] font-sans text-xs text-[#C87543]"
        >
          Cost per click
        </motion.span>
        <motion.span
          style={{ opacity: revDot }}
          className="absolute right-0 top-[22%] font-sans text-xs text-[#F3EFE6]"
        >
          Revenue
        </motion.span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Panel                                                              */
/* ------------------------------------------------------------------ */

function Figure({ stage, p }) {
  const count = useTransform(p, [0.38, 0.66], [0, 44000]);
  const text = useTransform(count, (v) => Math.round(v).toLocaleString("en-IN"));
  const c = CHAPTERS[stage];
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={c.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.35, ease: MOTION_EASE }}
        className="md:text-right"
      >
        <p className="font-display text-[clamp(2.75rem,10vw,6.75rem)] font-bold leading-[0.9] tracking-[-0.05em] tabular-nums text-[#F3EFE6]">
          {stage === 1 ? (
            <>
              <motion.span>{text}</motion.span>+
            </>
          ) : (
            c.figure
          )}
        </p>
        <p className="mt-2 font-sans text-xs text-[#A8A396]">{c.figureLabel}</p>
      </motion.div>
    </AnimatePresence>
  );
}

function Panel({ stage, p, onJump }) {
  const chapter = CHAPTERS[stage];
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#171717]/20 bg-[#1B1A18] text-[#F3EFE6] shadow-[0_40px_80px_-40px_rgba(23,23,23,0.55)]">
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-8 sm:py-3.5">
        <span className="hidden font-sans text-xs text-[#A8A396] sm:block">
          Meta Ads · 2 active client accounts
        </span>
        {onJump && (
          <div className="flex w-full items-center justify-center gap-1 sm:w-auto" role="tablist" aria-label="Chapters">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={stage === i}
                onClick={() => onJump(i)}
                className={`cursor-pointer rounded-full px-4 py-2 font-sans text-xs transition-colors sm:px-3.5 sm:py-1 ${
                  stage === i
                    ? "bg-[#F3EFE6] text-[#171717]"
                    : "text-[#A8A396] hover:text-[#F3EFE6]"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex shrink-0 flex-col-reverse gap-4 px-4 pt-5 sm:px-8 sm:pt-7 md:min-h-[190px] md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="min-h-[172px] max-w-sm sm:min-h-[165px] md:min-h-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: MOTION_EASE }}
            >
              <h3 className="font-display text-lg font-bold leading-[1.1] tracking-[-0.03em] sm:text-xl md:text-2xl">
                {chapter.title}
              </h3>
              <p className="mt-2.5 font-sans text-[13px] leading-[1.6] text-[#B9B4A8] sm:text-sm sm:leading-[1.7]">
                {chapter.body}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <Figure stage={stage} p={p} />
      </div>

      <div className="relative min-h-[120px] flex-1">
        <Chart p={p} />
      </div>

      <dl className="grid shrink-0 grid-cols-4 border-t border-white/10">
        {METRICS.map((m) => {
          const active = m.key === "clients" || METRIC_STAGE[m.key] <= stage;
          return (
            <div
              key={m.key}
              className={`border-l border-white/10 px-3 py-3 transition-opacity duration-500 first:border-l-0 sm:px-8 sm:py-4 ${
                active ? "opacity-100" : "opacity-35"
              }`}
            >
              <dt className="font-sans text-[10px] leading-tight text-[#A8A396] sm:text-[11px]">
                {m.label}
              </dt>
              <dd className="mt-1 font-display text-sm font-bold tracking-[-0.03em] tabular-nums sm:text-xl">
                {m.value}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function MetaAdsShowcase() {
  const stageRef = useRef(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState(0);
  const staticP = useMotionValue(1);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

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

  return (
    <section
      id="meta-ads"
      data-surface="light"
      className="relative border-t border-[var(--gb-border)] bg-[#EFEEE9] text-[#171717]"
    >
      {/* Opening */}
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-8 md:px-10 md:pb-16 md:pt-32">
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-12">
            <StudioEyebrow>Meta Ads Results</StudioEyebrow>
          </div>

          <h2 className="font-display text-[clamp(2.6rem,6.6vw,6rem)] font-bold leading-[0.94] tracking-[-0.05em] md:col-span-8">
            Ad spend built to lower CPC and{" "}
            <span className="font-serif font-normal tracking-[-0.035em] text-[#A35529]">
              scale revenue.
            </span>
          </h2>

          <div className="flex flex-col justify-end gap-6 border-t border-[#171717]/20 pt-5 md:col-span-3 md:col-start-10">
            <p className="font-sans text-base leading-[1.65] text-[#55534E]">
              Across 2 active client accounts, more than ₹3 lakhs of managed
              Meta Ads spend has produced 44,000+ leads at a falling cost per
              click.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <StudioButton
                to="/services/meta-ads"
                size="md"
                className="group gap-2.5"
              >
                <span>Explore Meta Ads</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </StudioButton>
              <Link
                to="/why-meta-ads"
                className="group inline-flex items-center gap-1.5 border-b border-[#171717]/25 pb-1 font-sans text-sm font-medium transition-colors hover:border-[#C87543] hover:text-[#A35529]"
              >
                <span>See the wasted spend audit</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned plate that builds as you scroll, on every screen size */}
      <div ref={stageRef} className="h-[260vh] md:h-[280vh]">
        <div className="sticky top-0 flex h-[100svh] items-center px-4 sm:px-8 md:px-10">
          <div className="mx-auto h-[min(86svh,720px)] w-full max-w-7xl md:h-[min(82svh,700px)]">
            <Panel stage={stage} p={reduced ? staticP : p} onJump={jumpTo} />
          </div>
        </div>
      </div>
    </section>
  );
}
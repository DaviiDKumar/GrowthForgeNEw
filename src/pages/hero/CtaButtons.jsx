import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Three solid buttons. The buttons themselves never move; only what is
 * inside them animates (colour fill, text roll, arrow swap).
 *   1. Black bg, white text   ->  white bg, black text
 *   2. White bg, orange text  ->  orange bg, white text
 *   3. Blue bg, white text    ->  white bg, blue text
 */
const CTAS = [
  {
    to: "/why-meta-ads",
    label: "See Why You Need Meta Ads",
    idle: "bg-[#0B0F1A] text-white",
    active: "text-[#0B0F1A]",
    fill: "bg-white",
  },
  {
    to: "/why-website",
    label: "Why Do You Need a Website",
    idle: "bg-white text-[#EA580C]",
    active: "text-white",
    fill: "bg-[#EA580C]",
  },
  {
    to: "/ai-search-visibility",
    label: "AI Search Visibility",
    idle: "bg-[#1D4ED8] text-white",
    active: "text-[#1D4ED8]",
    fill: "bg-white",
  },
];

function CtaButton({ cta, reduce }) {
  const [active, setActive] = useState(false);
  const t = { duration: reduce ? 0 : 0.45, ease: EASE };

  // Mouse uses hover; touch and pen use press; keyboard uses focus.
  // All three play the same inner animation.
  return (
    <Link
      to={cta.to}
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
      onPointerDown={(e) => e.pointerType !== "mouse" && setActive(true)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setActive(false)}
      onPointerCancel={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className={`relative isolate inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-md px-6 py-3.5 text-xs font-semibold shadow-[0_1px_3px_rgba(11,15,26,0.18)] outline-none transition-colors duration-300 [-webkit-tap-highlight-color:transparent] focus:outline-none focus-visible:outline-none sm:w-auto sm:px-7 sm:text-sm ${
        active ? cta.active : cta.idle
      }`}
    >
      {/* Solid colour rising from the bottom edge */}
      <motion.span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 origin-bottom ${cta.fill}`}
        initial={false}
        animate={
          reduce ? { opacity: active ? 1 : 0 } : { scaleY: active ? 1 : 0 }
        }
        transition={t}
      />

      {/* Label roll: the text slides up and a copy slides in */}
      <span className="relative block h-[1.3em] overflow-hidden whitespace-nowrap">
        <motion.span
          className="block leading-[1.3]"
          initial={false}
          animate={{ y: reduce || !active ? "0%" : "-100%" }}
          transition={t}
        >
          {cta.label}
        </motion.span>
        {!reduce && (
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-0 block leading-[1.3]"
            initial={false}
            animate={{ y: active ? "0%" : "100%" }}
            transition={t}
          >
            {cta.label}
          </motion.span>
        )}
      </span>

      {/* Arrow swap: one leaves right, a new one arrives from the left */}
      <span
        aria-hidden="true"
        className="relative block size-4 shrink-0 overflow-hidden"
      >
        <motion.span
          className="absolute inset-0 flex items-center justify-center"
          initial={false}
          animate={{ x: reduce || !active ? "0%" : "120%" }}
          transition={t}
        >
          <FiArrowRight />
        </motion.span>
        {!reduce && (
          <motion.span
            className="absolute inset-0 flex items-center justify-center"
            initial={false}
            animate={{ x: active ? "0%" : "-120%" }}
            transition={t}
          >
            <FiArrowRight />
          </motion.span>
        )}
      </span>
    </Link>
  );
}

export default function CtaButtons() {
  const reduce = useReducedMotion();

  return (
    <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
      {CTAS.map((cta) => (
        <CtaButton key={cta.to} cta={cta} reduce={reduce} />
      ))}
    </div>
  );
}

import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CtaButtons from "./CtaButtons";

const ASSUMPTIONS = [
  "We're doing fine.",
  "Customers will find us.",
  "Our reviews speak for themselves.",
];

const SHOW_TIME = 650;
const STRIKE_TIME = 500;

let hasPlayedHeroIntro = false;

export default function Hero({ prerender = false }) {
  const [skipIntroOnMount] = useState(
    () =>
      prerender ||
      hasPlayedHeroIntro ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
  const [step, setStep] = useState(() =>
    skipIntroOnMount ? ASSUMPTIONS.length : 0
  );
  const [struck, setStruck] = useState(false);

  const done = step >= ASSUMPTIONS.length;

  useEffect(() => {
    if (done) {
      hasPlayedHeroIntro = true;
      return;
    }
    setStruck(false);
    const t1 = setTimeout(() => setStruck(true), SHOW_TIME);
    const t2 = setTimeout(() => setStep((s) => s + 1), SHOW_TIME + STRIKE_TIME);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step, done]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[var(--gb-bg)]">
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(23, 23, 23, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 23, 23, 0.06) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 text-center">
        <div className="w-full max-w-5xl">
          <div className="flex min-h-[180px] sm:min-h-[280px] md:min-h-[340px] flex-col items-center justify-center">
            <motion.h1
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: skipIntroOnMount ? 0 : 0.55, ease: "easeOut" }}
              className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] sm:leading-[0.95] text-slate-900"
            >
              Your Business Isn&rsquo;t{" "}
              <span
                className="inline transition-[background-size] duration-500 ease-in-out"
                style={{
                  backgroundImage: "linear-gradient(#f87171, #f87171)",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "left 52%",
                  backgroundSize: "100% 3px",
                }}
              >
                Invisible.
              </span>
              <br />
              It&rsquo;s Just Being{" "}
              <span className="relative inline-block text-accent">
                Ignored.
                <motion.span
                  initial={skipIntroOnMount ? false : { scaleX: 0 }}
                  animate={{ scaleX: done ? 1 : 0 }}
                  transition={{
                    delay: skipIntroOnMount || !done ? 0 : 0.45,
                    duration: skipIntroOnMount ? 0 : 0.45,
                    ease: "easeInOut",
                  }}
                  style={{ originX: 0 }}
                  className="absolute left-0 right-0 bottom-0 sm:-bottom-1 md:-bottom-2 h-2 sm:h-3 md:h-4 -z-10 rounded-sm bg-accent/[0.14]"
                />
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: done ? 1 : 0, y: done ? 0 : 10 }}
            transition={{
              delay: skipIntroOnMount || !done ? 0 : 0.45,
              duration: skipIntroOnMount ? 0 : 0.5,
            }}
          >
            <p className="mx-auto mt-6 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed sm:leading-8 text-slate-500">
              People are searching for businesses like yours every day.
              The problem isn&rsquo;t demand.
              It&rsquo;s that your competitors are getting noticed first.
            </p>

            {/* The Hero already fades this block in after the intro,
                so the buttons skip their own entrance animation. */}
            <CtaButtons entrance={false} />

            <Link
              to="/contactus"
              className="group mt-6 sm:mt-8 inline-flex max-w-[20rem] items-center gap-3 text-left text-xs sm:max-w-none sm:text-sm font-semibold text-slate-400 transition-colors duration-300 hover:text-slate-900 focus-visible:text-slate-900 focus-visible:outline-none"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_10px_22px_-10px_rgba(200,117,67,0.8)] group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-white group-active:scale-95">
                <FiArrowUpRight className="transition-transform duration-300 group-hover:rotate-45 group-focus-visible:rotate-45" />
              </span>

              <span className="leading-relaxed">
                Or skip ahead &mdash;{" "}
                <span
                  className="text-slate-700 group-hover:text-slate-900 [box-decoration-break:clone] [-webkit-box-decoration-break:clone] bg-[linear-gradient(#cbd5e1,#cbd5e1),linear-gradient(var(--gb-accent),var(--gb-accent))] bg-[length:100%_1px,0%_2px] bg-[position:0_100%,0_100%] bg-no-repeat pb-0.5 transition-[background-size,color] duration-500 ease-out group-hover:bg-[length:100%_1px,100%_2px] group-focus-visible:bg-[length:100%_1px,100%_2px]"
                >
                  get a free consultation and website audit.
                </span>
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Animated intro sequence layered above the immediately-rendered Hero DOM */}
      <AnimatePresence>
        {!done && (
          <motion.div
            key="hero-intro-curtain"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0 z-10 flex min-h-screen flex-col items-center justify-center bg-[var(--gb-bg)] px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 text-center"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.5]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(23, 23, 23, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 23, 23, 0.06) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />

            <button
              type="button"
              onClick={() => setStep(ASSUMPTIONS.length)}
              className="absolute right-6 top-28 sm:top-32 z-20 cursor-pointer rounded-full border border-[var(--gb-border-strong)] bg-[var(--gb-bg-secondary)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--gb-ink-secondary)] transition-colors hover:border-[var(--gb-accent)] hover:text-[var(--gb-ink)]"
            >
              Skip
            </button>

            <div className="relative w-full max-w-5xl">
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="mb-8 inline-flex items-center justify-center gap-3"
              >
                <span className="h-px w-8 bg-[var(--gb-accent)]" />
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--gb-ink-secondary)]">
                  You&rsquo;ve probably told yourself
                </p>
                <span className="h-px w-8 bg-[var(--gb-accent)]" />
              </motion.div>

              <div className="flex min-h-[180px] sm:min-h-[280px] md:min-h-[340px] flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="px-2"
                  >
                    <span
                      className={`inline font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.06] transition-[background-size,color] duration-300 ease-in-out ${
                        struck ? "text-[var(--gb-ink-muted)]" : "text-[var(--gb-ink)]"
                      }`}
                      style={{
                        backgroundImage: "linear-gradient(var(--gb-accent), var(--gb-accent))",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "left 54%",
                        backgroundSize: struck ? "100% 4px" : "0% 4px",
                      }}
                    >
                      {ASSUMPTIONS[step]}
                    </span>

                    <div className="mt-10 flex items-center justify-center gap-2.5">
                      {ASSUMPTIONS.map((item, idx) => (
                        <span
                          key={item}
                          className={`h-[2px] rounded-full transition-all duration-300 ${
                            idx <= step
                              ? "w-10 bg-[var(--gb-accent)]"
                              : "w-6 bg-[var(--gb-border-strong)]"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={skipIntroOnMount ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: skipIntroOnMount ? 0 : 0.8,
              duration: skipIntroOnMount ? 0 : 0.6,
            }}
            className="absolute bottom-6 sm:bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 sm:gap-3"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            >
              <FiArrowDown className="text-accent text-sm sm:text-base" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
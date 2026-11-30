import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ASSUMPTIONS = [
  "We're doing fine.",
  "Customers will find us.",
  "Our reviews speak for themselves.",
];

const SHOW_TIME = 650;
const STRIKE_TIME = 500;

let hasPlayedHeroIntro = false;

export default function Hero() {
  const [skipIntroOnMount] = useState(
    () =>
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

      {!done && (
        <button
          onClick={() => setStep(ASSUMPTIONS.length)}
          className="absolute right-6 top-28 sm:top-32 z-10 cursor-pointer font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400 transition-colors hover:text-slate-600"
        >
          Skip
        </button>
      )}

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 text-center">
        <div className="w-full max-w-5xl">
          <AnimatePresence>
            {!done && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-slate-400"
              >
                You&rsquo;ve probably told yourself
              </motion.p>
            )}
          </AnimatePresence>

          <div className="flex min-h-[180px] sm:min-h-[280px] md:min-h-[340px] items-center justify-center">
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="px-2"
                >
                  {/* Multi-line wrapping strike background */}
                  <span
                    className="inline font-display text-3xl sm:text-5xl md:text-6xl font-semibold italic text-slate-400 transition-[background-size] duration-300 ease-in-out"
                    style={{
                      backgroundImage: "linear-gradient(#f87171, #f87171)",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "left 52%",
                      backgroundSize: struck ? "100% 3px" : "0% 3px",
                    }}
                  >
                    {ASSUMPTIONS[step]}
                  </span>
                </motion.div>
              ) : (
                <motion.h1
                  key="final"
                  initial={skipIntroOnMount ? false : { opacity: 0, y: 16 }}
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
                      animate={{ scaleX: 1 }}
                      transition={{
                        delay: skipIntroOnMount ? 0 : 0.9,
                        duration: skipIntroOnMount ? 0 : 0.45,
                        ease: "easeInOut",
                      }}
                      style={{ originX: 0 }}
                      className="absolute left-0 right-0 bottom-0 sm:-bottom-1 md:-bottom-2 h-2 sm:h-3 md:h-4 -z-10 rounded-sm bg-accent/[0.14]"
                    />
                  </span>
                </motion.h1>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {done && (
              <motion.div
                initial={skipIntroOnMount ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: skipIntroOnMount ? 0 : 0.9,
                  duration: skipIntroOnMount ? 0 : 0.5,
                }}
              >
                <p className="mx-auto mt-6 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed sm:leading-8 text-slate-500">
                  People are searching for businesses like yours every day.
                  The problem isn&rsquo;t demand.
                  It&rsquo;s that your competitors are getting noticed first.
                </p>

                <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                  <Link
                    to="/why-meta-ads"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-slate-900 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:bg-accent"
                  >
                    See Why You Need Meta Ads
                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  <Link
                    to="/why-website"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-xs sm:text-sm font-semibold text-slate-900 transition-all duration-300 hover:border-accent hover:text-accent"
                  >
                    Why Do You Need a Website
                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>

                <Link
                  to="/contactus"
                  className="mt-6 sm:mt-8 inline-block border-b border-slate-300 pb-1 text-xs sm:text-sm font-semibold text-slate-500 transition-colors hover:border-accent hover:text-accent"
                >
                  Or skip ahead — get a free consultation and website audit.
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={skipIntroOnMount ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: skipIntroOnMount ? 0 : 1.5,
              duration: skipIntroOnMount ? 0 : 0.6,
            }}
            className="absolute  bottom-6 sm:bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 sm:gap-3"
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
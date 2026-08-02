import { Link } from "react-router-dom";
import { FiArrowDown } from "react-icons/fi";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ASSUMPTIONS = [
  "We're doing fine.",
  "Customers will find us.",
  "Our reviews speak for themselves.",
];

const SHOW_TIME = 650; // ms text sits before it gets struck through
const STRIKE_TIME = 500; // ms the strike animates + holds

export default function Hero() {
  const [step, setStep] = useState(0);
  const [struck, setStruck] = useState(false);

  const done = step >= ASSUMPTIONS.length;

  // respect reduced-motion users — skip straight to the real headline
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStep(ASSUMPTIONS.length);
    }
  }, []);

  useEffect(() => {
    if (done) return;
    setStruck(false);
    const t1 = setTimeout(() => setStruck(true), SHOW_TIME);
    const t2 = setTimeout(() => setStep((s) => s + 1), SHOW_TIME + STRIKE_TIME);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step, done]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* skip control — respects people who don't want to wait */}
      {!done && (
        <button
          onClick={() => setStep(ASSUMPTIONS.length)}
          className="absolute right-6 top-8 z-10 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-300 transition-colors hover:text-slate-500"
        >
          Skip
        </button>
      )}

      <div className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <div className="w-full max-w-5xl">
          {/* intro line — only during the sequence */}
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

          {/* reserved-height stage so layout doesn't jump */}
          <div className="flex min-h-[220px] sm:min-h-[280px] md:min-h-[340px] items-center justify-center">
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="relative inline-block font-display text-4xl sm:text-5xl md:text-6xl font-semibold italic text-slate-400">
                    {ASSUMPTIONS[step]}
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: struck ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      style={{ originX: 0 }}
                      className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 bg-red-400"
                    />
                  </span>
                </motion.div>
              ) : (
                <motion.h1
                  key="final"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] text-slate-900"
                >
                  Your Business Isn&rsquo;t{" "}
                  <span className="relative inline-block whitespace-nowrap">
                    Invisible.
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.5, duration: 0.4, ease: "easeInOut" }}
                      style={{ originX: 0 }}
                      className="absolute left-0 right-0 top-1/2 h-[3px] md:h-1 -translate-y-1/2 bg-red-400"
                    />
                  </span>
                  <br />
                  It&rsquo;s Just Being{" "}
                  <span className="relative inline-block whitespace-nowrap text-accent">
                    Ignored.
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.9, duration: 0.45, ease: "easeInOut" }}
                      style={{ originX: 0 }}
                      className="absolute left-0 right-0 -bottom-1 md:-bottom-2 h-3 md:h-4 -z-10 rounded-sm bg-accent/[0.14]"
                    />
                  </span>
                </motion.h1>
              )}
            </AnimatePresence>
          </div>

          {/* subtext + minimal CTA — only appear once the verdict lands */}
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-slate-500">
                  People are searching for businesses like yours every day.
                  The problem isn&rsquo;t demand.
                  It&rsquo;s that your competitors are getting noticed first.
                </p>

                <Link
                  to="/contactus"
                  className="mt-8 inline-block border-b border-slate-300 pb-0.5 text-sm font-semibold text-slate-500 transition-colors hover:border-accent hover:text-accent"
                >
                  Or skip ahead — get a free consultation and website audit.
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* scroll cue is the real call to action here */}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3"
          >
            <span className="font-display text-sm font-semibold text-slate-800">
              Keep scrolling. It gets worse.
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            >
              <FiArrowDown className="text-accent" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
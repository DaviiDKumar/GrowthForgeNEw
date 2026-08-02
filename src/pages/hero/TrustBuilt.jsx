import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const DURATION = 3000; // the "3 seconds" the whole section is built around
const TICK = 100;

const SIGNALS = [
  { title: "Your Website", body: "Outdated, slow or confusing — visitors assume the same about your business." },
  { title: "Your Brand", body: "Inconsistent branding makes even great businesses look unprofessional." },
  { title: "Your Online Presence", body: "Reviews, Google and social media work together to build confidence." },
];

export default function TrustBuilt() {
  const [mode, setMode] = useState("outdated"); // outdated | modern
  const [elapsed, setElapsed] = useState(0);
  const [verdictAt, setVerdictAt] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setElapsed((e) => {
        if (e >= DURATION) return e;
        return e + TICK;
      });
    }, TICK);
    return () => clearInterval(t);
  }, [mode, verdictAt]);

  useEffect(() => {
    if (elapsed < DURATION) return;
    const t = setTimeout(() => {
      setElapsed(0);
      setVerdictAt((v) => v + 1);
    }, 2200);
    return () => clearTimeout(t);
  }, [elapsed]);

  function switchMode(next) {
    setMode(next);
    setElapsed(0);
    setVerdictAt((v) => v + 1);
  }

  const progress = Math.min(elapsed / DURATION, 1);
  const seconds = (Math.min(elapsed, DURATION) / 1000).toFixed(1);
  const settled = elapsed >= DURATION;
  const circumference = 2 * Math.PI * 42;

  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          
          <h2 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05] text-slate-900 text-center">
            Trust Is Built Before
            <br />
            Anyone Contacts You.
          </h2>
          <p className="mt-8 max-w-2xl mx-auto text-xl leading-9 text-slate-600 text-center">
            People decide whether to trust you almost instantly.
            See it happen below.
          </p>

          {/* toggle */}
          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-[#F5F6FA] p-1">
              <button
                onClick={() => switchMode("outdated")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  mode === "outdated" ? "bg-slate-900 text-white" : "text-slate-500"
                }`}
              >
                Outdated Site
              </button>
              <button
                onClick={() => switchMode("modern")}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  mode === "modern" ? "bg-accent text-white" : "text-slate-500"
                }`}
              >
                Modern Site
              </button>
            </div>
          </div>

          {/* stopwatch + verdict */}
          <div className="mt-12 flex flex-col items-center">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg viewBox="0 0 96 96" className="h-32 w-32 -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke="#E4E7EC"
                  strokeWidth="6"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  fill="none"
                  stroke={mode === "modern" ? "#2451FF" : "#F04448"}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - progress)}
                  style={{ transition: "stroke-dashoffset 100ms linear" }}
                />
              </svg>
              <span className="absolute font-display text-2xl font-bold text-slate-800">
                {seconds}s
              </span>
            </div>

            <div className="mt-6 h-8">
              <AnimatePresence mode="wait">
                {settled && (
                  <motion.p
                    key={mode + verdictAt}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`font-display text-lg font-bold ${
                      mode === "modern" ? "text-accent" : "text-red-500"
                    }`}
                  >
                    {mode === "modern"
                      ? "✓ They stayed and kept reading."
                      : "✗ They left."}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* what shapes the verdict */}
          <div className="mt-16 grid sm:grid-cols-3 gap-6">
            {SIGNALS.map((s, i) => (
              <motion.div
                key={s.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-slate-200 bg-[#FBFBFD] p-6"
              >
                <div className="h-1.5 w-8 rounded-full bg-accent" />
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const TIMINGS = {
  outdated: {
    arrive: 500,
    waiting: 2000,
    leave: 5000,
  },
  modern: {
    arrive: 500,
    loaded: 1800,
    load: 3000,
    explore: 5000,
  },
};

function WebsitePreview({ mode, replayKey }) {
  const [stage, setStage] = useState(0);
  const containerRef = useRef(null);

  // Track if the preview is currently in the viewport
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const showLossPopup = mode === "outdated" && stage >= 3;

  useEffect(() => {
    // DO NOT run animation until the element is actually scrolled into view
    if (!isInView) return;

    setStage(0);
    let timers = [];

    if (mode === "outdated") {
      timers = [
        setTimeout(() => setStage(1), TIMINGS.outdated.arrive),
        setTimeout(() => setStage(2), TIMINGS.outdated.waiting),
        setTimeout(() => setStage(3), TIMINGS.outdated.leave),
      ];
    } else {
      timers = [
        setTimeout(() => setStage(1), TIMINGS.modern.arrive),
        setTimeout(() => setStage(2), TIMINGS.modern.loaded),
        setTimeout(() => setStage(3), TIMINGS.modern.load),
        setTimeout(() => setStage(4), TIMINGS.modern.explore),
      ];
    }

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [mode, replayKey, isInView]);

  const websiteLoaded = mode === "modern" && stage >= 3;
  const exploring = mode === "modern" && stage >= 4;
  const left = mode === "outdated" && stage >= 3;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mt-6 sm:mt-14 w-full max-w-lg"
    >
      {/* Browser Frame */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,.08)] sm:shadow-[0_30px_90px_rgba(0,0,0,.12)]">
        {/* Browser Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2 border-b border-slate-200 bg-slate-50 px-3 sm:px-5 py-2.5 sm:py-3">
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-green-400" />

          <div className="ml-2 sm:ml-3 flex-1 overflow-hidden truncate rounded-full border border-slate-200 bg-white px-3 sm:px-4 py-1 text-[11px] sm:text-xs text-slate-400">
            {websiteLoaded ? "yourbusiness.com/home" : "yourbusiness.com"}
          </div>

          {websiteLoaded && (
            <span className="rounded-full bg-green-50 px-2 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold text-green-600">
              LIVE
            </span>
          )}
        </div>

        {/* Browser Content */}
        <div className="relative min-h-[320px] sm:min-h-[360px] p-4 sm:p-8">
          <AnimatePresence mode="wait">
            {websiteLoaded ? (
              <motion.div
                key="website"
                initial={{ opacity: 0, y: 25, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8 }}
              >
                {/* Mini Website Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 sm:h-7 sm:w-7 rounded-lg bg-blue-600" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      GrowthForge
                    </span>
                  </div>

                  <div className="flex gap-2 sm:gap-3 text-[9px] sm:text-[10px] text-slate-400">
                    <span>Services</span>
                    <span>Pricing</span>
                    <span>Contact</span>
                  </div>
                </div>

                {/* Hero Section */}
                <div className="mt-6 sm:mt-10">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[9px] sm:text-[10px] font-bold text-blue-600">
                    Trusted website
                  </span>

                  <p className="mt-3 sm:mt-5 text-xl sm:text-2xl font-bold leading-tight text-slate-900">
                    Turn Visitors <br /> Into Customers
                  </p>

                  <p className="mt-2 sm:mt-3 text-[11px] sm:text-xs leading-4 sm:leading-5 text-slate-500">
                    A website designed to build trust and generate enquiries.
                  </p>

                  <button className="mt-4 sm:mt-6 rounded-full bg-blue-600 px-4 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-white">
                    Book Free Call
                  </button>
                </div>

                {/* Metrics */}
                <div className="mt-6 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-3">
                  {["3.2x", "24/7", "98%"].map((x) => (
                    <div key={x} className="rounded-xl border border-slate-100 p-2 sm:p-3">
                      <p className="text-base sm:text-lg font-bold text-slate-900">{x}</p>
                      <p className="text-[9px] sm:text-[10px] text-slate-400">Growth</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4 sm:space-y-5 pt-4"
              >
                <div className="h-7 sm:h-8 w-3/4 animate-pulse rounded-lg bg-slate-100" />
                <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
                <div className="h-28 sm:h-32 animate-pulse rounded-2xl bg-slate-100" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Overlay */}
          <AnimatePresence>
            {exploring && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center p-4 sm:p-5 bg-white/40 backdrop-blur-[2px]"
              >
                <div className="w-full max-w-[260px] sm:max-w-[280px] rounded-2xl border border-emerald-200 bg-white p-4 text-center shadow-[0_20px_50px_rgba(16,185,129,.18)]">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-base font-semibold text-emerald-600">
                    ✓
                  </div>
                  <p className="mt-3 text-sm sm:text-base font-bold text-slate-900">
                    Trust Established
                  </p>
                  <p className="mt-2 text-xs leading-4 sm:leading-5 text-slate-500">
                    Visitor stayed, explored and contacted you.
                  </p>
                  <div className="mt-4 rounded-xl bg-emerald-50 px-3 py-2">
                    <p className="mt-0.5 text-base sm:text-lg font-bold text-emerald-600">
                      +1 New Lead
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loss Popup overlay */}
          <AnimatePresence>
            {showLossPopup && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center p-4 sm:p-5 bg-white/40 backdrop-blur-[2px]"
              >
                <div className="w-full max-w-[260px] sm:max-w-[280px] rounded-2xl border border-red-200 bg-white p-4 text-center shadow-[0_20px_50px_rgba(239,68,68,.18)]">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-base text-red-500">
                    ✕
                  </div>
                  <p className="mt-3 text-sm sm:text-base font-bold text-slate-900">
                    Website Never Loaded
                  </p>
                  <p className="mt-2 text-xs leading-4 sm:leading-5 text-slate-500">
                    Your visitor waited... then left before seeing your business.
                  </p>
                  <div className="mt-4 rounded-xl bg-red-50 px-3 py-2">
                    <p className="mt-0.5 text-base sm:text-lg font-bold text-red-600">
                      1 Customer Lost
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Visitor Journey Tracking */}
      <div className="mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
        <p className="text-xs sm:text-sm font-bold text-slate-900">Visitor Journey</p>

        <div className="mt-4 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-4 text-center">
          {[
            {
              icon: "👤",
              title: "Arrived",
              active: stage >= 1,
            },
            {
              icon: "⏳",
              title:
                mode === "outdated" && stage >= 2
                  ? "Still loading"
                  : stage >= 2
                  ? "Loaded"
                  : "Waiting",
              active: stage >= 2,
            },
            {
              icon: exploring ? "✓" : left ? "✕" : "→",
              title: exploring ? "Exploring" : left ? "Left" : "Outcome",
              active: exploring || left,
            },
          ].map((item) => (
            <div key={item.title}>
              <div
                className={`mx-auto flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full text-xs sm:text-base ${
                  item.active
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {item.icon}
              </div>

              <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs font-bold text-slate-800">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function TrustBuilt({ headingAs = "h2" }) {
  const [replayKey, setReplayKey] = useState(0);
  const HeadingTag = headingAs === "h1" ? "h1" : "h2";

  const compareAgain = () => {
    setReplayKey((k) => k + 1);
  };

  return (
    <section className="relative bg-[#F6F4EF] py-16 sm:py-24 lg:py-36">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <HeadingTag className="mt-4 sm:mt-6 font-display text-3xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight text-[#171717] text-center">
            People Visit Your Website. <br className="hidden sm:inline" />
            <span className="text-[#C87543]">Then They Decide.</span>
          </HeadingTag>

          <p className="mt-4 sm:mt-8 max-w-3xl mx-auto text-base sm:text-xl leading-relaxed text-[#66645F] text-center">
            Your website isn't just a digital brochure. It's your first impression,
            your salesperson, and often your only chance to earn trust. Compare what
            happens when visitors land on an outdated website versus a modern one.
          </p>

          <p className="mt-4 sm:mt-5 text-center font-mono text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[#8E8B84]">
            This happens every day — whether you notice it or not.
          </p>

          {/* Cards Container */}
          <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <div className="mb-4 sm:mb-6 flex justify-center">
                <p className="relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-[#171717] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-sm">
                  ❌ Losing Trust
                </p>
              </div>

              <WebsitePreview mode="outdated" replayKey={replayKey} />
            </div>

            <div>
              <div className="mb-4 sm:mb-6 flex justify-center">
                <p className="relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-[#C87543] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-sm">
                  ✅ Building Trust
                </p>
              </div>

              <WebsitePreview mode="modern" replayKey={replayKey} />
            </div>
          </div>

          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              onClick={compareAgain}
              className="rounded-full bg-[#171717] px-6 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#C87543] hover:scale-105 active:scale-95"
            >
              ↻ Compare Again
            </button>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 sm:mt-24 flex flex-col items-center justify-center text-center px-4">
        <span className="font-display text-xs sm:text-sm font-semibold text-[#171717] leading-normal">
          And what if you don't even have a bad/outdated website? <br />
          Scroll down to see
        </span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.4,
            ease: "easeInOut",
          }}
          className="mt-3"
        >
          <FiArrowDown className="text-[#C87543] text-lg sm:text-xl" />
        </motion.div>
      </div>
    </section>
  );
}

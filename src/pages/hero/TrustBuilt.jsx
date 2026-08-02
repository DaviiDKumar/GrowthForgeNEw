import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const TICK = 100;

const DURATIONS = {
  outdated: 10000, // 10 seconds
  modern: 3000,    // 3 seconds
};




function WebsitePreview({ mode, replayKey }) {
  const [stage, setStage] = useState(0);

  const showLossPopup = mode === "outdated" && stage >= 3;

  const TIMINGS = {
    outdated: {
      arrive: 500, // visitor arrives
      waiting: 5000, // starts waiting
      leave: 5000, // leaves after 5 sec
    },
    modern: {
      arrive: 500, // visitor arrives
      loaded: 2500, // reaches decision
      load: 2500, // website loads
      explore: 5000, // exploring
    },
  };

  useEffect(() => {
    setStage(0);
    let timers = [];

    if (mode === "outdated") {
      timers = [
        // 👤 visitor arrives
        setTimeout(() => {
          setStage(1);
        }, TIMINGS.outdated.arrive),

        // ⏳ still loading
        setTimeout(() => {
          setStage(2);
        }, TIMINGS.outdated.waiting),

        // ✕ leaves
        setTimeout(() => {
          setStage(3);
        }, TIMINGS.outdated.leave),
      ];
    } else {
      timers = [
        // 👤 visitor arrives
        setTimeout(() => {
          setStage(1);
        }, TIMINGS.modern.arrive),

        // ⏳ decision
        setTimeout(() => {
          setStage(2);
        }, TIMINGS.modern.loaded),

        // 🌐 website appears
        setTimeout(() => {
          setStage(3);
        }, TIMINGS.modern.load),

        // ✓ exploring
        setTimeout(() => {
          setStage(4);
        }, TIMINGS.modern.explore),
      ];
    }

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [mode, replayKey]);

  const websiteLoaded = mode === "modern" && stage >= 3;
  const exploring = mode === "modern" && stage >= 4;
  const left = mode === "outdated" && stage >= 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto mt-14 max-w-lg"
    >
      {/* Browser */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_30px_90px_rgba(0,0,0,.12)]">
        {/* Browser Bar */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />

          <div className="ml-3 flex-1 rounded-full border border-slate-200 bg-white px-4 py-1 text-xs text-slate-400">
            {websiteLoaded ? "yourbusiness.com/home" : "yourbusiness.com"}
          </div>

          {websiteLoaded && (
            <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-bold text-green-600">
              LIVE
            </span>
          )}
        </div>

        {/* Browser Content */}
        <div className="h-[320px] p-8">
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
                    <div className="h-7 w-7 rounded-lg bg-blue-600" />
                    <span className="text-sm font-bold text-slate-900">
                      GrowthForge
                    </span>
                  </div>

                  <div className="flex gap-3 text-[10px] text-slate-400">
                    <span>Services</span>
                    <span>Pricing</span>
                    <span>Contact</span>
                  </div>
                </div>

                {/* Hero Section */}
                <div className="mt-10">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold text-blue-600">
                    Trusted website
                  </span>

                  <h3 className="mt-5 text-2xl font-bold leading-tight text-slate-900">
                    Turn Visitors
                    <br />
                    Into Customers
                  </h3>

                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    A website designed to build trust and generate enquiries.
                  </p>

                  <button className="mt-6 rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white">
                    Book Free Call
                  </button>
                </div>

                {/* Metrics */}
                <div className="mt-10 grid grid-cols-3 gap-3">
                  {["3.2x", "24/7", "98%"].map((x) => (
                    <div
                      key={x}
                      className="rounded-xl border border-slate-100 p-3"
                    >
                      <p className="text-lg font-bold text-slate-900">{x}</p>
                      <p className="text-[10px] text-slate-400">Growth</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-5"
              >
                <div className="h-8 w-3/4 animate-pulse rounded-lg bg-slate-100" />
                <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
                <div className="h-32 animate-pulse rounded-2xl bg-slate-100" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {exploring && (
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 12,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                y: 12,
              }}
              transition={{
                duration: 0.35,
                ease: "easeOut",
              }}
              className="
        absolute
        inset-0
        flex
        items-center
        justify-center
        p-5
      "
            >
              <div
                className="
          w-full
          max-w-[280px]
          rounded-2xl
          border
          border-emerald-200
          bg-white
          p-4
          text-center
          shadow-[0_20px_50px_rgba(16,185,129,.18)]
        "
              >
                <div
                  className="
            mx-auto
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            bg-emerald-50
            text-base
            font-semibold
            text-emerald-600
          "
                >
                  ✓
                </div>

                <h3
                  className="
            mt-3
            text-base
            font-bold
            text-slate-900
          "
                >
                  Trust Established
                </h3>

                <p
                  className="
            mt-2
            text-xs
            leading-5
            text-slate-500
          "
                >
                  Visitor stayed,
                  explored and
                  contacted you.
                </p>

                <div
                  className="
            mt-4
            rounded-xl
            bg-emerald-50
            px-3
            py-2
          "
                >
                  <p
                    className="
              mt-1
              text-lg
              font-bold
              text-emerald-600
            "
                  >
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
              className="absolute inset-0 flex items-center justify-center p-5"
            >
              <div className="w-full max-w-[280px] rounded-2xl border border-red-200 bg-white p-4 text-center shadow-[0_20px_50px_rgba(239,68,68,.18)]">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-base text-red-500">
                  ✕
                </div>

                <h3 className="mt-3 text-base font-bold text-slate-900">
                  Website Never Loaded
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Your visitor waited... then left before seeing your business.
                </p>

                <div className="mt-4 rounded-xl bg-red-50 px-3 py-2">
                  <p className="mt-1 text-lg font-bold text-red-600">
                    1 Customer Lost
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Visitor Journey Tracking */}
      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-bold text-slate-900">Visitor Journey</p>

        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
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
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${item.active
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-400"
                  }`}
              >
                {item.icon}
              </div>

              <p className="mt-3 text-xs font-bold text-slate-800">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}


export default function TrustBuilt() {
  const [replayKey, setReplayKey] = useState(0);

  const compareAgain = () => {
    setReplayKey((k) => k + 1);
  };


  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >

          <h2 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-slate-900 text-center">
            People Visit

            Your Website.
            <br />
            <span className="text-red-500">
              Then They Decide.
            </span>
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-xl leading-9 text-slate-600 text-center">
            Your website isn't just a digital brochure. It's your first impression,
            your salesperson, and often your only chance to earn trust. Compare what
            happens when visitors land on an outdated website versus a modern one.
          </p>

          <p className="mt-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            This happens every day — whether you notice it or not.
          </p>




          {/* stopwatch + verdict */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">

            <div>
              <div className="mb-6 flex justify-center">
                <p className="relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-red-600 px-6 py-3 font-semibold text-white shadow-[0_10px_25px_rgba(220,38,38,.25)] before:absolute before:left-0 before:top-0 before:h-6 before:w-6 before:rounded-br-lg before:bg-[linear-gradient(135deg,#fee2e2_0%,#fee2e2_50%,#b91c1c_50%,#dc2626_65%)] before:content-['']">
                  ❌ Losing Trust
                </p>
              </div>

              <WebsitePreview mode="outdated" replayKey={replayKey} />
            </div>

            <div>
              <div className="mb-6 flex justify-center">
                <p className="relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-[0_10px_25px_rgba(16,185,129,.25)] before:absolute before:left-0 before:top-0 before:h-6 before:w-6 before:rounded-br-lg before:bg-[linear-gradient(135deg,#dcfce7_0%,#dcfce7_50%,#047857_50%,#10b981_65%)] before:content-['']">
                  ✅ Building Trust
                </p>
              </div>

              <WebsitePreview mode="modern" replayKey={replayKey} />
            </div>

          </div>
          <div className="mt-10 flex justify-center">
            <button
              onClick={compareAgain}
              className="rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 hover:scale-105"
            >
              ↻&nbsp;&nbsp;Compare Again
            </button>
          </div>


        </motion.div>

      </div>

      <div className="
        mt-24
        flex
        flex-col
        items-center
        justify-center
        text-center
      ">

        <span className="
          font-display
          text-sm
          font-semibold
          text-slate-800
        ">
          And what if you  don't even have a bad/outdated website ? <br />
          Scroll down to see


        </span>


        <motion.div
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 1.4,
            ease: "easeInOut"
          }}
          className="mt-3"
        >
          <FiArrowDown className="text-accent text-xl" />
        </motion.div>

      </div>
    </section>
  );
}
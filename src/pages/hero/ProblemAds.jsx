import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const MIN = 5000;
const MAX = 50000;

const LINE_ITEMS = [
  {
    label: "Clicks from people just browsing",
    pct: 0.34,
    wasted: true,
  },
  {
    label: "Clicks that never called or messaged",
    pct: 0.21,
    wasted: true,
  },
  {
    label: "Duplicate & accidental clicks",
    pct: 0.07,
    wasted: true,
  },
  {
    label: "Reached an actual customer",
    pct: 0.38,
    wasted: false,
  },
];

function money(n) {
  return `₹${Math.round(n / 10) * 10}`.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );
}

export default function ProblemAds() {
  const [spend, setSpend] = useState(20000);

  const wastedTotal = Math.round(
    spend *
      LINE_ITEMS.filter((item) => item.wasted).reduce(
        (total, item) => total + item.pct,
        0
      )
  );

  const wastedPct = Math.round((wastedTotal / spend) * 100);

  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-6 sm:py-24 lg:px-12 lg:py-32">
      {/* Subtle background grid — same language as Hero */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Very subtle blue atmosphere */}
      <div className="pointer-events-none absolute -right-40 top-40 h-[420px] w-[420px] rounded-full bg-blue-500/[0.045] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION INTRO */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — COPY */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="lg:col-span-6"
          >
            {/* Section number */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-medium tracking-[0.25em] text-accent">
                // 01
              </span>

              <span className="h-px w-8 bg-slate-200" />

              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
                Getting discovered
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-7 font-display text-4xl font-bold leading-[1.02] tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
              Your Ads
              <br />
              Get Clicks.
              <br />
              <span className="text-red-500">Not Customers.</span>
            </h2>

            {/* Supporting copy */}
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
              Running Meta Ads isn&rsquo;t the problem.
              <br className="hidden sm:block" />
              Running ads that don&rsquo;t generate enquiries is.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-400 sm:text-base">
              Every click costs money. If the people reaching your website
              aren&rsquo;t ready to call, message, or enquire, your budget can
              disappear without creating real business.
            </p>

            {/* SPEND CONTROL */}
            <div className="mt-9 max-w-md">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:text-[11px]">
                  Monthly ad spend
                </p>

                <span className="font-mono text-xs font-semibold text-slate-700">
                  {money(spend)}
                </span>
              </div>

              <input
                type="range"
                min={MIN}
                max={MAX}
                step={1000}
                value={spend}
                onChange={(e) => setSpend(Number(e.target.value))}
                aria-label="Monthly ad spend"
                className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-[#0356C9]"
              />

              <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-widest text-slate-300">
                <span>₹5K</span>
                <span>₹50K</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — RECEIPT */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{ delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="mx-auto w-full max-w-lg">
              <div
                className="relative bg-white px-5 py-7 shadow-[0_25px_70px_rgba(16,24,40,0.09)] sm:px-8 sm:py-8"
                style={{
                  clipPath:
                    "polygon(0% 1%,4% 0%,8% 1%,12% 0%,16% 1%,20% 0%,24% 1%,28% 0%,32% 1%,36% 0%,40% 1%,44% 0%,48% 1%,52% 0%,56% 1%,60% 0%,64% 1%,68% 0%,72% 1%,76% 0%,80% 1%,84% 0%,88% 1%,92% 0%,96% 1%,100% 0%,100% 98.8%,96% 100%,92% 98.8%,88% 100%,84% 98.8%,80% 100%,76% 98.8%,72% 100%,68% 98.8%,64% 100%,60% 98.8%,56% 100%,52% 98.8%,48% 100%,44% 98.8%,40% 100%,36% 98.8%,32% 100%,28% 98.8%,24% 100%,20% 98.8%,16% 100%,12% 98.8%,8% 100%,4% 98.8%,0% 100%)",
                }}
              >
                {/* Receipt header */}
                <div className="text-center">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-slate-800 sm:text-sm">
                    Ad Spend Receipt
                  </p>

                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-slate-400 sm:text-[10px]">
                    Your campaign — this month
                  </p>
                </div>

                {/* Items */}
                <div className="mt-6 space-y-5 border-t border-dashed border-slate-200 pt-5 sm:mt-7 sm:pt-6">
                  {LINE_ITEMS.map((item) => {
                    const amount = spend * item.pct;

                    return (
                      <div key={item.label}>
                        <div className="flex items-start justify-between gap-4">
                          <span className="max-w-[75%] font-mono text-[10px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
                            {item.label}
                          </span>

                          <span className="shrink-0 font-mono text-[10px] font-medium text-slate-700 sm:text-xs">
                            {money(amount)}
                          </span>
                        </div>

                        <span
                          className={`mt-2 inline-block rotate-[-2deg] rounded border px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.12em] ${
                            item.wasted
                              ? "border-red-300 text-red-500"
                              : "border-accent/40 text-accent"
                          }`}
                        >
                          {item.wasted ? "Wasted" : "Kept"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Totals */}
                <div className="mt-6 border-t border-dashed border-slate-200 pt-5">
                  <div className="flex items-center justify-between font-mono text-xs font-semibold text-slate-800 sm:text-sm">
                    <span>Total spent</span>
                    <span>{money(spend)}</span>
                  </div>

                  <div className="mt-2 flex items-center justify-between font-mono text-xs font-semibold text-red-500 sm:text-sm">
                    <span>Total wasted ({wastedPct}%)</span>
                    <span>{money(wastedTotal)}</span>
                  </div>
                </div>

                {/* Bottom message */}
                <div className="mt-6 rounded-xl bg-red-50/70 px-4 py-3.5 text-center">
                  <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-red-400">
                    The problem
                  </p>

                  <p className="mt-1 text-xs font-medium leading-5 text-red-600 sm:text-sm">
                    Spending more doesn&rsquo;t fix inefficient clicks.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-slate-300 sm:text-[10px]">
                Illustrative example — not a quote for your account.
              </p>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM TRANSITION */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-20 flex flex-col items-center text-center sm:mt-24"
        >
          <p className="max-w-md font-display text-sm font-medium leading-6 text-slate-500 sm:text-base">
            Getting someone to click is only the beginning.
          </p>

          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-300">
            What happens after the click?
          </p>

          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
              ease: "easeInOut",
            }}
            className="mt-4"
          >
            <FiArrowDown className="text-lg text-accent sm:text-xl" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
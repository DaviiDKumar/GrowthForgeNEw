import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const MIN = 5000;
const MAX = 50000;

// illustrative split of a typical spend with no strategy behind it — not real client data
const LINE_ITEMS = [
  { label: "Clicks from people just browsing", pct: 0.34, wasted: true },
  { label: "Clicks that never called or messaged", pct: 0.21, wasted: true },
  { label: "Duplicate & accidental clicks", pct: 0.07, wasted: true },
  { label: "Reached an actual customer", pct: 0.38, wasted: false },
];

function money(n) {
  return `₹${Math.round(n / 10) * 10}`.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );
}
function TypingText({ text }) {
  return (
    <motion.span
      initial={{ width: 0 }}
      whileInView={{ width: "100%" }}
      viewport={{ once: true }}
      transition={{
        duration: 2,
        ease: "linear",
      }}
      className="
        inline-block
        overflow-hidden
        whitespace-nowrap
        border-r
        border-slate-400
      "
    >
      {text}
    </motion.span>
  );
}

export default function ProblemAds() {
  const [spend, setSpend] = useState(20000);
  const wastedTotal = Math.round(
    spend * LINE_ITEMS.filter((i) => i.wasted).reduce((a, i) => a + i.pct, 0)
  );
  const wastedPct = Math.round((wastedTotal / spend) * 100);

  return (
    <section className="relative bg-[#F5F6FA] py-32 lg:py-44">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
          >

            <h2 className="mt-6 font-display text-5xl lg:text-7xl font-bold leading-[1.05] text-slate-900">
              Your Ads
              <br />
              Get Clicks.
              <br />
              <span className="text-red-500">Not Customers.</span>
            </h2>
            <p className="mt-8 text-xl leading-9 text-slate-600">
              Running Meta Ads isn&rsquo;t the problem.
              Running ads that don&rsquo;t generate enquiries is.
            </p>

            <div className="mt-8">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
                Drag your monthly ad spend
              </p>
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={1000}
                value={spend}
                onChange={(e) => setSpend(Number(e.target.value))}
                className="mt-3 w-full max-w-sm accent-[#2451FF]"
              />
              <p className="mt-1 text-sm text-slate-500">
                {money(spend)} / month
              </p>
            </div>
          </motion.div>

          {/* the receipt */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            className="mx-auto w-full max-w-sm"
          >
            <div
              className="bg-white p-8 font-mono text-sm shadow-[0_25px_70px_rgba(16,24,40,0.1)]"
              style={{
                clipPath:
                  "polygon(0% 1.5%,4% 0%,8% 1.5%,12% 0%,16% 1.5%,20% 0%,24% 1.5%,28% 0%,32% 1.5%,36% 0%,40% 1.5%,44% 0%,48% 1.5%,52% 0%,56% 1.5%,60% 0%,64% 1.5%,68% 0%,72% 1.5%,76% 0%,80% 1.5%,84% 0%,88% 1.5%,92% 0%,96% 1.5%,100% 0%,100% 98.5%,96% 100%,92% 98.5%,88% 100%,84% 98.5%,80% 100%,76% 98.5%,72% 100%,68% 98.5%,64% 100%,60% 98.5%,56% 100%,52% 98.5%,48% 100%,44% 98.5%,40% 100%,36% 98.5%,32% 100%,28% 98.5%,24% 100%,20% 98.5%,16% 100%,12% 98.5%,8% 100%,4% 98.5%,0% 100%)",
              }}
            >
              <p className="text-center font-semibold uppercase tracking-widest text-slate-800">
                Ad Spend Receipt
              </p>
              <p className="text-center text-[11px] text-slate-400">
                Your Campaign — this month
              </p>

              <div className="mt-6 border-t border-dashed border-slate-300 pt-4 space-y-4">
                {LINE_ITEMS.map((item) => {
                  const amount = spend * item.pct;
                  return (
                    <div key={item.label} className="relative">
                      <div className="flex justify-between gap-3 text-slate-600">
                        <span className="text-xs leading-4">{item.label}</span>
                        <span className="shrink-0">{money(amount)}</span>
                      </div>
                      {item.wasted ? (
                        <span className="mt-1 inline-block -rotate-3 rounded border border-red-400 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-500">
                          Wasted
                        </span>
                      ) : (
                        <span className="mt-1 inline-block -rotate-3 rounded border border-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                          Kept
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-dashed border-slate-300 pt-4">
                <div className="flex justify-between font-semibold text-slate-800">
                  <span>Total spent</span>
                  <span>{money(spend)}</span>
                </div>
                <div className="mt-1.5 flex justify-between font-semibold text-red-500">
                  <span>Total wasted ({wastedPct}%)</span>
                  <span>{money(wastedTotal)}</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-slate-400">
              Illustrative example, not a quote for your account.
            </p>
          </motion.div>
        </div>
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
    Keep scrolling to see how your website is losing you customers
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
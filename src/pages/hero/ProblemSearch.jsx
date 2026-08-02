import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const ABOVE_FOLD = [
  { name: "Competitor A", reason: "Active Google reviews" },
  { name: "Competitor B", reason: "Fast-loading website" },
  { name: "Competitor C", reason: "Clear service pages" },
];

const BELOW_FOLD = ["Directory Listing", "Old Business Page"];

const rowVariant = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.4, ease: "easeOut" },
  }),
};

export default function ProblemSearch() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="relative bg-[#F5F6FA] py-32 lg:py-44 overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle,#E3E8F4 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="max-w-4xl mx-auto px-6 relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          className="text-center"
        >
         
          <h2 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[1.05] text-slate-900">
            People Search.
            <br />
            <span className="text-accent">Your Competitor Appears.</span>
            <br />
            You Don&rsquo;t.
          </h2>
          <p className="mt-8 max-w-2xl mx-auto text-xl leading-9 text-slate-600">
            Every day potential customers search for businesses like yours.
            If they can&rsquo;t find you in those first few results,
            someone else earns their trust instead.
          </p>
        </motion.div>

        {/* the ranking ladder */}
        <div className="mt-16 mx-auto max-w-xl rounded-[28px] border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_30px_80px_rgba(16,24,40,0.08)]">
          <p className="mb-3 px-2 font-mono text-[11px] uppercase tracking-widest text-slate-400">
            results for &ldquo;best digital agency near me&rdquo;
          </p>

          <div className="space-y-2">
            {ABOVE_FOLD.map((r, i) => (
              <motion.div
                key={r.name}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                variants={rowVariant}
                onMouseEnter={() => setHovered(r.name)}
                onMouseLeave={() => setHovered(null)}
                className="relative flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-green-700">
                    #{i + 1}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {r.name}
                  </span>
                </div>
                <AnimatePresence>
                  {hovered === r.name && (
                    <motion.span
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-green-700 border border-green-200"
                    >
                      why: {r.reason}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* fold line */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
            className="my-4 flex items-center gap-3"
          >
            <span className="h-px flex-1 border-t border-dashed border-slate-300" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 whitespace-nowrap">
              most people stop scrolling here
            </span>
            <span className="h-px flex-1 border-t border-dashed border-slate-300" />
          </motion.div>

          <div className="space-y-2 opacity-70">
            {BELOW_FOLD.map((name, i) => (
              <motion.div
                key={name}
                custom={i + 3}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.6 }}
                variants={rowVariant}
                className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3"
              >
                <span className="font-mono text-xs font-bold text-slate-400">
                  #{i + 4}
                </span>
                <span className="font-medium text-slate-400">{name}</span>
              </motion.div>
            ))}

            <motion.div
              custom={5}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
              variants={rowVariant}
              className="flex items-center justify-between gap-3 rounded-xl border-2 border-dashed border-red-300 bg-red-50 px-4 py-3 opacity-100"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-red-500">
                  #6
                </span>
                <span className="font-semibold text-red-500">
                  Your Business
                </span>
              </div>
              <span className="text-[11px] font-medium text-red-400">
                needs a scroll to find
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
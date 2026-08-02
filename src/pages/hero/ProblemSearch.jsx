import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

export default function ProblemSearch() {
  const cards = [
    {
      title: "Google Search",
      text: "Customers search actively every day. Without optimizing for intent, your competitors appear first."
    },
    {
      title: "AI Recommendations",
      text: "AI engines favor structured authority signals and pull businesses with established trust networks."
    },
    {
      title: "Customer Choice",
      text: "Modern buyers rarely look past top results. The business they see first is the business they choose."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-24 lg:py-36">
      {/* Background radial grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, #CBD5E1 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      {/* Decorative ambient lighting glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 h-96 w-[36rem] rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <span className="inline-block rounded-full bg-slate-200/60 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 backdrop-blur-sm">
            The Conclusion
          </span>

          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-900 md:text-6xl lg:text-7xl">
            Your problem was never <br />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              getting customers.
            </span>
            <br />
            It was getting discovered.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-600 md:text-xl md:leading-relaxed">
            Customers are already searching. AI is already answering. Google is already ranking.
            <span className="mt-4 block text-slate-900 font-semibold">
              Is your business part of that decision?
            </span>
          </p>
        </motion.div>

        {/* Conclusion Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {cards.map((item, index) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className="relative rounded-3xl border border-slate-200/80 bg-white/80 p-8 text-left shadow-lg shadow-slate-200/50 backdrop-blur-md transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5"
            >
              <span className="text-xs font-bold text-indigo-500/80">0{index + 1}</span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Final CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mt-20 overflow-hidden rounded-[2.5rem] bg-slate-900 px-8 py-14 shadow-2xl shadow-slate-900/20 md:px-16"
        >
          {/* Subtle banner inner highlight */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

          <h3 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
            Being invisible is no longer an option.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-base text-slate-400 md:text-lg">
            The future belongs to businesses that remain visible everywhere customers search.
          </p>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="mt-8 text-2xl text-indigo-400"
          >
            ↓
          </motion.div>

          <p className="mt-3 text-sm font-medium text-slate-400">
            Every Problem Has A Better Solution.
            <br />
            <span className="text-white font-semibold">Discover how we build that visibility.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
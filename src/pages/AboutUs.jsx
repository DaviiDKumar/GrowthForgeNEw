
import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const AboutUs = () => {
  const items = [
    {
      id: "01",
      tag: "WHO WE ARE",
      title: "ABOUT US",
      desc: "DataTechService is a digital growth agency focused on two things: helping businesses get noticed and making sure their digital presence turns that attention into real opportunities.",
    },
    {
      id: "02",
      tag: "OUR APPROACH",
      title: "HOW WE WORK",
      desc: "We look at the entire customer journey — from discovering your business to visiting your website, building trust, and finally deciding to get in touch.",
    },
    {
      id: "03",
      tag: "OUR DIFFERENCE",
      title: "WHY US",
      desc: "We don't treat ads, websites, and conversion as separate pieces. Everything works together so your marketing doesn't just generate attention — it creates a reason for people to choose you.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24 text-slate-900 sm:py-32 lg:py-40">
      {/* Subtle technical grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Soft blue glow */}
      <div className="pointer-events-none absolute -right-48 top-20 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-48 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-50/50 blur-3xl" />

      {/* Vertical scan line */}
      <div className="pointer-events-none absolute left-[8%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-blue-500/20 to-transparent lg:block" />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* ================= HEADER ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUp}
          className="mb-16 sm:mb-20 lg:mb-24"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px w-10 bg-[#0356C9] sm:w-12" />

            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0356C9]">
              About us
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] text-slate-900 sm:text-6xl md:text-7xl lg:text-8xl">
                WHO
                <br />
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
                  WE ARE.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-2">
              <p className="border-l-2 border-[#0356C9] pl-5 text-sm font-medium leading-7 text-slate-500 sm:text-base sm:leading-8">
                We build digital systems that help businesses get discovered,
                make a stronger first impression, and turn attention into
                genuine customer enquiries.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ================= STATEMENT ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-16 border-y border-slate-200 py-8 sm:mb-20 sm:py-10"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl font-display text-xl font-semibold leading-relaxed tracking-tight text-slate-800 sm:text-2xl lg:text-3xl">
              Your digital presence should do more than{" "}
              <span className="text-[#0356C9]">exist.</span>
              <br className="hidden sm:block" />
              It should give people a reason to choose you.
            </p>

            <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0356C9]" />
              Digital growth
            </div>
          </div>
        </motion.div>

        {/* ================= GRID ================= */}
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 md:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-white p-7 transition-all duration-500 hover:z-10 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(15,23,42,0.10)] sm:p-9 lg:p-10 ${
                index !== 2 ? "border-b md:border-b-0 md:border-r" : ""
              } border-slate-200`}
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-100/0 blur-3xl transition-all duration-700 group-hover:bg-blue-100/80" />

              {/* Top line */}
              <div className="relative mb-14 flex items-start justify-between">
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#0356C9]">
                    {item.id}
                  </span>

                  <span className="ml-2 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-slate-400">
                    {item.tag}
                  </span>
                </div>

                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-[#0356C9] group-hover:bg-[#0356C9] group-hover:text-white">
                  <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover:rotate-45" />
                </div>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="font-display text-2xl font-black uppercase tracking-[-0.03em] text-slate-900 sm:text-3xl">
                  {item.title}
                </h3>

                <div className="mt-5 h-px w-10 bg-[#0356C9] transition-all duration-500 group-hover:w-20" />

                <p className="mt-6 text-sm leading-7 text-slate-500 sm:text-[15px] sm:leading-7">
                  {item.desc}
                </p>
              </div>

              {/* Bottom number */}
              <div className="relative mt-12 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-300">
                  DataTechService
                </span>

                <span className="font-mono text-[10px] text-slate-300">
                  / {item.id}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= BOTTOM ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xl text-sm leading-6 text-slate-400">
            No unnecessary complexity. No disconnected marketing pieces.
            Just a digital presence built around how customers actually make
            decisions.
          </p>

          <div className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
            <span className="h-px w-8 bg-slate-300" />
            Built for growth
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;


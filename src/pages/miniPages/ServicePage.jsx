import React from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiGlobe,
  FiTarget,
  FiPenTool,
  FiSearch,
  FiTrendingUp,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const services = {
  websites: {
    number: "01",
    category: "DIGITAL ARCHITECTURE",
    title: (
      <>
        HIGH-CONVERTING
        <br />
        <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
          WEBSITES.
        </span>
      </>
    ),
    description:
      "Your website should do more than look good. It should make people understand your business, trust it, and know exactly what to do next.",
    icon: FiGlobe,
    accent: "WEBSITE",
    features: [
      "Custom website development",
      "Conversion-focused structure",
      "Mobile-first responsive design",
      "Fast and lightweight architecture",
      "Clear calls-to-action",
      "Lead and enquiry setup",
    ],
    process: [
      ["01", "Understand", "We understand your business, customers and goals before designing anything."],
      ["02", "Build", "We turn that strategy into a clean, responsive and purposeful website."],
      ["03", "Optimise", "We refine the experience so visitors can move from interest to action."],
    ],
  },

  "meta-ads": {
    number: "02",
    category: "PAID GROWTH",
    title: (
      <>
        META ADS
        <br />
        <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
          CAMPAIGNS.
        </span>
      </>
    ),
    description:
      "Getting clicks is easy. Getting the right people to pay attention, understand your offer and take action is where the real work begins.",
    icon: FiTarget,
    accent: "META ADS",
    features: [
      "Campaign strategy",
      "Audience research",
      "Ad creative direction",
      "Campaign setup",
      "Performance tracking",
      "Ongoing optimisation",
    ],
    process: [
      ["01", "Target", "We identify the people most likely to need what your business offers."],
      ["02", "Launch", "We build campaigns around clear messaging, audiences and measurable goals."],
      ["03", "Optimise", "We monitor performance and improve campaigns based on what the data shows."],
    ],
  },

  "ui-ux": {
    number: "03",
    category: "PRODUCT EXPERIENCE",
    title: (
      <>
        UI/UX
        <br />
        <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
          DESIGN.
        </span>
      </>
    ),
    description:
      "Good design should feel obvious. We create interfaces that are clear, intuitive and built around how people actually use them.",
    icon: FiPenTool,
    accent: "UI / UX",
    features: [
      "User journey mapping",
      "Interface design",
      "Responsive layouts",
      "Interaction design",
      "Design systems",
      "Prototype development",
    ],
    process: [
      ["01", "Map", "We understand the users, goals and journeys behind the product."],
      ["02", "Design", "We turn those journeys into clean, intuitive interfaces."],
      ["03", "Refine", "We test and improve the experience until every interaction feels intentional."],
    ],
  },

  seo: {
    number: "04",
    category: "SEARCH VISIBILITY",
    title: (
      <>
        SEO &
        <br />
        <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
          VISIBILITY.
        </span>
      </>
    ),
    description:
      "Being online isn't enough. Your business needs to be visible when potential customers are actively searching for what you offer.",
    icon: FiSearch,
    accent: "SEO",
    features: [
      "On-page SEO",
      "Technical optimisation",
      "Search-friendly structure",
      "Local visibility",
      "Keyword direction",
      "Content optimisation",
    ],
    process: [
      ["01", "Audit", "We identify the technical and content issues holding your visibility back."],
      ["02", "Improve", "We build a stronger structure around how people search for your business."],
      ["03", "Grow", "We continuously improve the areas that can increase your organic visibility."],
    ],
  },

  conversion: {
    number: "05",
    category: "REVENUE EXPERIENCE",
    title: (
      <>
        CONVERSION
        <br />
        <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
          OPTIMISATION.
        </span>
      </>
    ),
    description:
      "Traffic means very little if visitors leave without taking action. We improve the journey between the first click and the final enquiry.",
    icon: FiTrendingUp,
    accent: "CONVERSION",
    features: [
      "Landing-page optimisation",
      "CTA placement",
      "User journey improvements",
      "Trust elements",
      "Messaging refinement",
      "Conversion analysis",
    ],
    process: [
      ["01", "Find", "We identify where visitors lose interest, confidence or clarity."],
      ["02", "Improve", "We remove friction and make the next step easier to understand."],
      ["03", "Convert", "We create a clearer path from visitor to enquiry or customer."],
    ],
  },
};

const ServicePage = ({ service }) => {
  const data = services[service];

  if (!data) return null;

  const Icon = data.icon;

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      {/* =========================================
          HERO
      ========================================== */}
      <section className="relative min-h-[78vh] overflow-hidden">
        {/* Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Glow */}
        <div className="pointer-events-none absolute -right-40 top-24 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl" />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center px-6 py-24 sm:px-8 lg:px-12">
          <div className="w-full">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
            >
              {/* Label */}
              <div className="mb-8 flex items-center gap-3">
                <div className="h-px w-10 bg-[#0356C9]" />

                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0356C9]">
                  {data.number} / {data.category}
                </span>
              </div>

              <div className="grid items-end gap-12 lg:grid-cols-12">
                {/* Heading */}
                <div className="lg:col-span-8">
                  <h1 className="font-display text-5xl font-black uppercase leading-[0.86] tracking-[-0.055em] text-slate-900 sm:text-6xl md:text-7xl lg:text-8xl">
                    {data.title}
                  </h1>
                </div>

                {/* Icon + description */}
                <div className="lg:col-span-4">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0356C9]">
                    <Icon className="text-2xl" />
                  </div>

                  <p className="border-l-2 border-[#0356C9] pl-5 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                    {data.description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Bottom statement */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.15 }}
              className="mt-16 border-y border-slate-200 py-7 sm:mt-20"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-display text-lg font-semibold tracking-tight text-slate-700 sm:text-xl">
                  Strategy.
                  <span className="px-2 text-slate-300">→</span>
                  Execution.
                  <span className="px-2 text-slate-300">→</span>
                  Growth.
                </p>

                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400">
                  {data.accent} / SYSTEM
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          WHAT WE DO
      ========================================== */}
      <section className="relative bg-[#F8FAFC] py-24 sm:py-28 lg:py-32">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(#E8ECF2 1px, transparent 1px), linear-gradient(90deg, #E8ECF2 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="grid gap-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#0356C9]">
                 What we do
              </p>

              <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">
                BUILT FOR
                <br />
                <span className="text-slate-300">REAL RESULTS.</span>
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
                We don't add complexity for the sake of it. Every part of the
                work is designed to solve a specific business problem and move
                people closer to taking action.
              </p>
            </div>
          </motion.div>

          {/* Feature list */}
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.06 }}
                className="group bg-white p-7 transition-colors duration-300 hover:bg-slate-50 sm:p-8"
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="font-mono text-[9px] font-semibold text-slate-300">
                    0{index + 1}
                  </span>

                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-[#0356C9]">
                    <FiCheck className="text-xs" />
                  </span>
                </div>

                <h3 className="mt-12 font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  {feature}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          PROCESS
      ========================================== */}
      <section className="bg-white py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14"
          >
            <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-[#0356C9]">
               The process
            </p>

            <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">
              SIMPLE BY
              <br />
              <span className="text-slate-300">DESIGN.</span>
            </h2>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-3">
            {data.process.map(([number, title, description], index) => (
              <motion.div
                key={number}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_20px_60px_rgba(15,23,42,0.04)] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#0356C9]">
                    {number}
                  </span>

                  <div className="h-px w-20 bg-slate-200" />
                </div>

                <h3 className="mt-16 font-display text-3xl font-black uppercase tracking-[-0.04em] text-slate-900">
                  {title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-slate-500">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          CTA
      ========================================== */}
      <section className="bg-[#F8FAFC] px-6 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto max-w-7xl"
        >
          <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-7 py-14 text-white sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="mb-5 font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-blue-400">
                  Ready to move forward?
                </p>

                <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] sm:text-5xl lg:text-7xl">
                  LET'S BUILD
                  <br />
                  <span className="text-white/25">SOMETHING THAT WORKS.</span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                  Tell us what you're trying to achieve and we'll figure out
                  what makes sense for your business.
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  to="/contactus"
                  className="group inline-flex w-fit items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition-all duration-300 hover:bg-blue-500 hover:text-white"
                >
                  Let's Talk
                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export { services };
export default ServicePage;
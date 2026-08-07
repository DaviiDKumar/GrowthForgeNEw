import React from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiMonitor,
  FiTarget,
  FiTrendingUp,
  FiMessageCircle,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const plans = [
  {
    id: "01",
    name: "META ADS",
    label: "GET DISCOVERED",
    description:
      "Put your business in front of the right people and create a steady stream of attention from potential customers.",
    icon: FiTarget,
    features: [
      "Meta Ads setup",
      "Audience & campaign strategy",
      "Ad creative direction",
      "Campaign tracking",
      "Monthly performance review",
    ],
    featured: false,
  },
  {
    id: "02",
    name: "WEBSITE",
    label: "MAKE IT CLEAR",
    description:
      "Turn visitors into interested prospects with a website that clearly explains your business and makes the next step obvious.",
    icon: FiMonitor,
    features: [
      "Custom business website",
      "Conversion-focused structure",
      "Mobile-first responsive design",
      "Clear service presentation",
      "Lead & enquiry setup",
      "Performance optimisation",
    ],
    featured: true,
  },
  {
    id: "03",
    name: "SCALE",
    label: "TURN ATTENTION INTO GROWTH",
    description:
      "Bring your advertising, website and conversion journey together so your digital presence can keep improving as you grow.",
    icon: FiTrendingUp,
    features: [
      "Meta Ads management",
      "Ongoing website optimisation",
      "Conversion improvements",
      "Lead journey optimisation",
      "Performance tracking",
      "Priority support",
    ],
    featured: false,
  },
];

const Pricing = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* =====================================================
          HERO
      ====================================================== */}

      <div className="relative min-h-[72vh] overflow-hidden">
        {/* Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Glow */}
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-3xl" />

        <div className="relative mx-auto flex min-h-[72vh] max-w-7xl items-center px-5 py-24 sm:px-8 lg:px-12">
          <div className="w-full">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {/* Eyebrow */}
              <div className="mb-7 flex items-center gap-3">
                <div className="h-px w-10 bg-[#0356C9]" />

                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0356C9]">
                  What You Need
                </span>
              </div>

              <div className="grid items-end gap-10 lg:grid-cols-12">
                {/* Heading */}
                <div className="lg:col-span-8">
                  <h1 className="font-display text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] text-slate-900 sm:text-6xl md:text-7xl lg:text-8xl">
                    BUILD
                    <br />
                    <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
                      WHAT YOU NEED.
                    </span>
                  </h1>
                </div>

                {/* Intro */}
                <div className="lg:col-span-4 lg:pb-2">
                  <p className="border-l-2 border-[#0356C9] pl-5 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                    You don't need every digital service.
                    You need the right pieces working together
                    to get your business noticed, trusted, and contacted.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Process line */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mt-14 border-y border-slate-200 py-6 sm:mt-16 sm:py-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-display text-base font-semibold tracking-tight text-slate-700 sm:text-lg">
                    Get discovered.
                  </span>

                  <span className="text-slate-300">→</span>

                  <span className="font-display text-base font-semibold tracking-tight text-slate-700 sm:text-lg">
                    Make it clear.
                  </span>

                  <span className="text-slate-300">→</span>

                  <span className="font-display text-base font-semibold tracking-tight text-slate-700 sm:text-lg">
                    Build trust.
                  </span>

                  <span className="text-slate-300">→</span>

                  <span className="font-display text-base font-semibold tracking-tight text-slate-700 sm:text-lg">
                    Get enquiries.
                  </span>
                </div>

                <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400">
                  Simple system. Clear outcome.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* =====================================================
          PRICING
      ====================================================== */}

      <div className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-28">
        {/* Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(#E8ECF2 1px, transparent 1px), linear-gradient(90deg, #E8ECF2 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Section heading */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10 flex flex-col gap-5 sm:mb-14 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
             

              <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.045em] text-slate-900 sm:text-5xl lg:text-6xl">
                PICK WHAT
                <br />
                <span className="text-slate-300">YOU NEED.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              Start with the part your business needs most.
              Add more when you're ready to take the next step.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
            {plans.map((plan, index) => {
              const Icon = plan.icon;

              return (
                <motion.div
                  key={plan.id}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.1 }}
                  className={`group relative flex h-full min-h-[570px] flex-col overflow-hidden rounded-3xl border transition-all duration-500 sm:min-h-[590px] ${
                    plan.featured
                      ? "border-[#0356C9] bg-[#0356C9] text-white shadow-[0_30px_90px_rgba(3,86,201,0.22)] lg:-translate-y-4"
                      : "border-slate-200 bg-white text-slate-900 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_25px_70px_rgba(15,23,42,0.09)]"
                  }`}
                >
                  {/* Featured label */}
                  {plan.featured && (
                    <div className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                      Recommended
                    </div>
                  )}

                  {/* Card content */}
                  <div className="flex flex-1 flex-col p-7 sm:p-8 lg:p-9">
                    {/* Top */}
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <span
                          className={`font-mono text-[9px] font-semibold tracking-[0.2em] ${
                            plan.featured
                              ? "text-white/50"
                              : "text-slate-300"
                          }`}
                        >
                          {plan.id}
                        </span>

                        <p
                          className={`mt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.25em] ${
                            plan.featured
                              ? "text-white/60"
                              : "text-[#0356C9]"
                          }`}
                        >
                          {plan.label}
                        </p>

                        <h3
                          className={`mt-2 font-display text-3xl font-black uppercase leading-none tracking-[-0.045em] sm:text-4xl ${
                            plan.featured ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {plan.name}
                        </h3>
                      </div>

                      {/* Icon */}
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                          plan.featured
                            ? "bg-white/10 text-white"
                            : "bg-blue-50 text-[#0356C9]"
                        }`}
                      >
                        <Icon className="text-xl" />
                      </div>
                    </div>

                    {/* Description */}
                    <div className="mt-7 min-h-[96px]">
                      <p
                        className={`text-sm leading-6 ${
                          plan.featured ? "text-white/70" : "text-slate-500"
                        }`}
                      >
                        {plan.description}
                      </p>
                    </div>

                    {/* Divider */}
                    <div
                      className={`my-7 h-px ${
                        plan.featured ? "bg-white/15" : "bg-slate-100"
                      }`}
                    />

                    {/* Features */}
                    <div className="flex-1">
                      <p
                        className={`mb-5 font-mono text-[9px] font-semibold uppercase tracking-[0.25em] ${
                          plan.featured ? "text-white/50" : "text-slate-400"
                        }`}
                      >
                        What's included
                      </p>

                      <ul className="space-y-4">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3"
                          >
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                plan.featured
                                  ? "bg-white/15 text-white"
                                  : "bg-blue-50 text-[#0356C9]"
                              }`}
                            >
                              <FiCheck className="text-[9px]" />
                            </span>

                            <span
                              className={`text-sm leading-5 ${
                                plan.featured
                                  ? "text-white/85"
                                  : "text-slate-600"
                              }`}
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Button */}
                    <Link
                      to="/contactus"
                      className={`group mt-10 flex items-center justify-between rounded-full px-5 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        plan.featured
                          ? "bg-white text-[#0356C9] hover:bg-slate-100"
                          : "bg-slate-900 text-white hover:bg-[#0356C9]"
                      }`}
                    >
                      <span>Let's Talk</span>

                      <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>

                  {/* Technical footer */}
                  <div
                    className={`border-t px-7 py-4 font-mono text-[8px] uppercase tracking-[0.25em] sm:px-8 lg:px-9 ${
                      plan.featured
                        ? "border-white/10 text-white/35"
                        : "border-slate-100 text-slate-300"
                    }`}
                  >
                    DataTechService / {plan.id}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================
          CUSTOM PLAN
      ====================================================== */}

      <div className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative overflow-hidden rounded-3xl bg-slate-950 px-7 py-12 text-white sm:px-10 sm:py-14 lg:px-14"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="mb-4 font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-blue-400">
                  Need something different?
                </p>

                <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  LET'S BUILD
                  <br />
                  <span className="text-white/25">YOUR PLAN.</span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                  Already have a website? Already running ads?
                  Tell us where your business is today and we'll recommend
                  the pieces that actually make sense for you.
                </p>
              </div>

              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  to="/contactus"
                  className="group flex w-fit items-center gap-4 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition-all duration-300 hover:bg-blue-500 hover:text-white"
                >
                  Talk About Your Business

                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          FAQ / REASSURANCE
      ====================================================== */}

      <div className="border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#0356C9]">
              <FiMessageCircle />
            </div>

            <h2 className="mt-6 font-display text-3xl font-black uppercase tracking-[-0.035em] text-slate-900 sm:text-4xl">
              NOT SURE WHAT YOU NEED?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
              You don't need to choose everything yourself.
              Tell us where your business is today and what you're trying
              to achieve. We'll point you in the right direction.
            </p>

            <Link
              to="/contactus"
              className="group mt-7 inline-flex items-center gap-3 border-b border-slate-300 pb-1 text-sm font-semibold text-slate-700 transition-colors hover:border-[#0356C9] hover:text-[#0356C9]"
            >
              Start a conversation

              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
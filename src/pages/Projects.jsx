import React from "react";
import { Link } from "react-router-dom";
import {
  FiTrendingUp,
  FiCheckCircle,
  FiArrowUpRight,
  FiArrowRight,
  FiUsers,
  FiLayers,
  FiTarget,
  FiDollarSign,
} from "react-icons/fi";

const Projects = () => {
  const results = [
    {
      number: "04",
      label: "Projects Completed",
      description:
        "Digital projects delivered from strategy and design through development and launch.",
      icon: FiLayers,
      accent: "text-[#0356C9]",
    },
    {
      number: "03",
      label: "Active Clients",
      description:
        "Businesses currently working with us to improve their digital presence and growth.",
      icon: FiUsers,
      accent: "text-[#0356C9]",
    },
    {
      number: "₹4L+",
      label: "Ad Spend Managed",
      description:
        "Meta advertising budgets managed across campaigns focused on generating measurable enquiries.",
      icon: FiDollarSign,
      accent: "text-[#0356C9]",
    },
    {
      number: "40K+",
      label: "Leads Generated",
      description:
        "Leads generated through performance-focused campaigns over the last year.",
      icon: FiTarget,
      accent: "text-[#0356C9]",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="mb-20 max-w-6xl lg:mb-24">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-[#0356C9]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#0356C9]">
              Results
            </span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-[clamp(4rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] text-black">
                REAL
                <br />
                <span className="text-gray-200">RESULTS.</span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="border-l-2 border-[#0356C9] pl-5 text-base font-medium leading-7 text-gray-500 md:text-lg md:leading-8">
                We care about what happens after the website launches and
                after the ads start running. The numbers are what matter.
              </p>
            </div>
          </div>
        </div>

        {/* ==================================================
            MAIN RESULT GRID
        ================================================== */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((result, index) => {
            const Icon = result.icon;

            return (
              <div
                key={result.label}
                className="group relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[2.5rem] border border-gray-100 bg-gray-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#0356C9]/20 hover:bg-white hover:shadow-[0_30px_80px_rgba(3,86,201,0.10)] lg:p-10"
              >
                {/* Top */}
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-gray-300">
                    0{index + 1}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0356C9] shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-blue-50">
                    <Icon className="text-lg" />
                  </div>
                </div>

                {/* Number */}
                <div className="mt-12">
                  <div
                    className={`text-[clamp(3.5rem,6vw,5.5rem)] font-black leading-none tracking-[-0.075em] ${result.accent}`}
                  >
                    {result.number}
                  </div>

                  <h3 className="mt-5 text-xl font-black uppercase leading-tight tracking-[-0.035em] text-black">
                    {result.label}
                  </h3>

                  <p className="mt-4 text-sm font-medium leading-6 text-gray-500">
                    {result.description}
                  </p>
                </div>

                {/* Bottom line */}
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#0356C9]" />

                  <span className="text-[8px] font-bold uppercase tracking-[0.25em] text-gray-400">
                    Growth Metric
                  </span>
                </div>

                {/* Background decoration */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-blue-500/[0.04] blur-2xl transition-all duration-700 group-hover:scale-150 group-hover:bg-blue-500/[0.08]" />
              </div>
            );
          })}
        </div>

        {/* ==================================================
            BIG PERFORMANCE STATEMENT
        ================================================== */}

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Leads */}
          <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 p-9 text-white lg:col-span-8 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative z-10">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.3em] text-blue-400">
                    Performance Over The Last Year
                  </p>

                  <h3 className="text-3xl font-black uppercase leading-none tracking-[-0.04em] sm:text-4xl">
                    Attention
                    <br />
                    <span className="text-white/30">Into Opportunity.</span>
                  </h3>
                </div>

                <div className="hidden h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 sm:flex">
                  <FiTrendingUp className="text-blue-400" />
                </div>
              </div>

              <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[clamp(4rem,8vw,7rem)] font-black leading-none tracking-[-0.08em] text-white">
                    40K+
                  </p>

                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-white/40">
                    Leads Generated
                  </p>
                </div>

                <div className="h-px flex-1 bg-white/10 sm:mx-8" />

                <div className="sm:text-right">
                  <p className="text-[clamp(3rem,5vw,5rem)] font-black leading-none tracking-[-0.07em] text-blue-400">
                    ₹4L+
                  </p>

                  <p className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-white/40">
                    Ad Spend Managed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clients */}
          <div className="group relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[2.5rem] border border-gray-100 bg-[#F8FAFC] p-9 transition-all duration-500 hover:border-[#0356C9]/20 hover:shadow-xl lg:col-span-4 lg:p-10">
            <div className="flex items-start justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#0356C9]">
                Current
              </span>

              <FiArrowUpRight className="text-xl text-gray-300 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#0356C9]" />
            </div>

            <div>
              <p className="text-[clamp(5rem,8vw,7rem)] font-black leading-none tracking-[-0.08em] text-black">
                03
              </p>

              <h3 className="mt-4 text-2xl font-black uppercase tracking-[-0.04em] text-black">
                Active Clients
              </h3>

              <p className="mt-4 text-sm font-medium leading-6 text-gray-500">
                Businesses currently trusting us with their digital growth.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-green-500" />

              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-gray-400">
                Currently Growing
              </span>
            </div>
          </div>
        </div>

        {/* ==================================================
            WHY THE NUMBERS MATTER
        ================================================== */}

        <div className="mt-20 grid gap-5 md:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {/* Strategy */}
          <div className="rounded-[2.5rem] border border-gray-100 bg-white p-9 shadow-sm transition-all duration-500 hover:border-[#0356C9]/20 hover:shadow-xl hover:shadow-blue-500/5 lg:p-12">
            <div className="mb-9 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <FiTarget className="text-2xl text-[#0356C9]" />
            </div>

            <h3 className="mb-4 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-black">
              Strategy First
            </h3>

            <p className="text-sm font-medium leading-7 text-gray-500">
              Every campaign and digital experience starts with understanding
              the business, the audience and the desired outcome.
            </p>
          </div>

          {/* Execution */}
          <div className="rounded-[2.5rem] border border-gray-100 bg-white p-9 shadow-sm transition-all duration-500 hover:border-[#0356C9]/20 hover:shadow-xl hover:shadow-blue-500/5 lg:p-12">
            <div className="mb-9 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <FiCheckCircle className="text-2xl text-[#0356C9]" />
            </div>

            <h3 className="mb-4 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-black">
              Built To Perform
            </h3>

            <p className="text-sm font-medium leading-7 text-gray-500">
              Websites, campaigns and user journeys are built around one
              goal: making it easier for the right people to take action.
            </p>
          </div>

          {/* CTA */}
          <Link
            to="/contactus"
            className="group relative flex min-h-[330px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2.5rem] bg-[#0356C9] p-9 shadow-2xl shadow-blue-500/30 lg:p-12"
          >
            <div className="relative z-10">
              <p className="mb-5 text-[9px] font-bold uppercase tracking-[0.3em] text-white/50">
                Your Business
              </p>

              <h3 className="text-4xl font-black uppercase leading-[0.88] tracking-[-0.055em] text-white lg:text-5xl">
                Ready To
                <br />
                Become The
                <br />
                Next Result?
              </h3>
            </div>

            <div className="relative z-10 flex justify-end">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0356C9] transition-transform duration-500 group-hover:scale-110 lg:h-20 lg:w-20">
                <FiArrowRight size={30} />
              </div>
            </div>

            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-black/10 blur-3xl" />
          </Link>
        </div>

        {/* ==================================================
            BOTTOM STATEMENT
        ================================================== */}

        <div className="mt-20 border-t border-gray-100 pt-8 lg:mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-bold tracking-tight text-black sm:text-xl">
              More than numbers.
              <span className="px-2 text-gray-300">→</span>
              Measurable progress.
            </p>

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#0356C9]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-gray-400">
                DataTechService / Results
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
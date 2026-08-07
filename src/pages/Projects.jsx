import React, { useRef, useEffect, useState } from "react";
import {
  FiTrendingUp,
  FiCheckCircle,
  FiArrowUpRight,
  FiArrowRight,
} from "react-icons/fi";

const Projects = () => {
  const scrollRef = useRef(null);
  const posRef = useRef(0);
  const animationRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const speed = 0.8;

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const totalWidth = container.scrollWidth / 2;

    const step = () => {
      if (!isPaused) {
        posRef.current += speed;

        if (posRef.current >= totalWidth) {
          posRef.current = 0;
        }

        container.scrollLeft = posRef.current;
      }

      animationRef.current = requestAnimationFrame(step);
    };

    animationRef.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationRef.current);
  }, [isPaused]);

  const adResults = [
    {
      label: "Total Ad Spend Managed",
      value: "₹2L+",
      color: "text-[#0356C9]",
    },
    {
      label: "Leads Generated",
      value: "20K+",
      color: "text-black",
    },
    {
      label: "Optimized Efficiency",
      value: "₹10",
      sub: "CPL",
      color: "text-[#0356C9]",
    },
  ];

  return (
    <section className="overflow-hidden bg-white px-6 py-28 font-sans text-black selection:bg-[#0356C9] selection:text-white lg:px-20 lg:py-36">
      <div className="mx-auto max-w-7xl">

        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="mb-20 max-w-6xl lg:mb-28">

          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-[#0356C9]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#0356C9]">
              Proof of Concept
            </span>
          </div>

          <h1 className="max-w-5xl text-[clamp(4rem,8vw,8.5rem)] font-black uppercase leading-[0.82] tracking-[-0.065em] text-black">
            Case
            <br />
            <span className="text-gray-200">Studies.</span>
          </h1>

          <div className="mt-10 grid md:grid-cols-12">
            <p className="md:col-span-7 text-base font-medium leading-7 text-gray-500 md:text-lg md:leading-8">
              We don't just ship code; we build digital systems designed to
              create measurable business growth. Explore our work across{" "}
              <span className="font-semibold text-black underline decoration-[#0356C9]/30 underline-offset-4">
                Full-Stack Architecture
              </span>{" "}
              and{" "}
              <span className="font-semibold text-black underline decoration-[#0356C9]/30 underline-offset-4">
                Performance Marketing
              </span>
              .
            </p>
          </div>

        </div>

        {/* ==================================================
            CATEGORY 01
        ================================================== */}

        <div className="mb-7 flex flex-col gap-3 border-b border-gray-100 pb-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.3em] text-[#0356C9]">
              01
            </p>

            <h2 className="text-2xl font-black uppercase leading-none tracking-[-0.035em] text-black md:text-3xl">
              Digital Infrastructure
            </h2>
          </div>

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Vite / Next.js / MongoDB / Node.js
          </span>

        </div>

        {/* ==================================================
            WEB PROJECT MARQUEE
        ================================================== */}

        <div className="relative mb-28">

          <div
            ref={scrollRef}
            className="flex w-full cursor-pointer gap-6 overflow-hidden py-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6, 7].map(
              (num, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-[16/10] w-[320px] flex-shrink-0 overflow-hidden rounded-[2rem] border border-gray-100 bg-gray-50 shadow-sm transition-all duration-700 hover:border-[#0356C9]/30 hover:shadow-2xl hover:shadow-blue-500/5 sm:w-[380px] lg:w-[450px]"
                >
                  <img
                    src={`/p${num}.jpg`}
                    alt={`Deployment ${num}`}
                    className="h-full w-full scale-105 object-cover grayscale transition-all duration-1000 group-hover:scale-100 group-hover:grayscale-0"
                  />

                  <div className="absolute bottom-6 left-6 flex translate-y-4 items-center gap-3 rounded-2xl border border-gray-100 bg-white/95 px-5 py-3 opacity-0 shadow-xl backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[9px] font-black uppercase tracking-[0.12em] text-[#0356C9]">
                      Launch Project
                    </span>

                    <FiArrowUpRight className="text-[#0356C9]" />
                  </div>

                  <div className="absolute right-6 top-6 rounded bg-black/10 px-2 py-1 font-mono text-[8px] text-white backdrop-blur-sm">
                    REF_00{num}_{idx}
                  </div>
                </div>
              )
            )}
          </div>

        </div>

        {/* ==================================================
            CATEGORY 02
        ================================================== */}

        <div className="mb-8 flex flex-col gap-3 border-b border-gray-100 pb-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.3em] text-[#0356C9]">
              02
            </p>

            <h2 className="text-2xl font-black uppercase leading-none tracking-[-0.035em] text-black md:text-3xl">
              Performance Lab
            </h2>
          </div>

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Meta Ads / Lead Gen / Growth
          </span>

        </div>

        {/* ==================================================
            PERFORMANCE METRICS
        ================================================== */}

        <div className="mb-20 grid gap-5 lg:grid-cols-3">

          {adResults.map((res, i) => (
            <div
              key={i}
              className="group flex min-h-[250px] flex-col items-start justify-center rounded-[2.5rem] border border-gray-100 bg-gray-50 p-9 transition-all duration-700 hover:bg-[#0356C9] hover:shadow-2xl hover:shadow-blue-500/20 lg:p-12"
            >
              <span className="mb-5 text-[9px] font-bold uppercase tracking-[0.25em] text-gray-400 transition-colors group-hover:text-white/60">
                {res.label}
              </span>

              <span
                className={`text-[clamp(3.5rem,6vw,5.5rem)] font-black leading-none tracking-[-0.07em] ${res.color} transition-colors group-hover:text-white`}
              >
                {res.value}

                {res.sub && (
                  <span className="ml-2 text-xl font-bold tracking-[-0.02em] opacity-40">
                    {res.sub}
                  </span>
                )}
              </span>
            </div>
          ))}

        </div>

        {/* ==================================================
            WHY IT WORKS
        ================================================== */}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {/* CUSTOM ENGINE */}

          <div className="rounded-[2.5rem] border border-gray-100 bg-white p-9 shadow-sm transition-all duration-500 hover:border-[#0356C9]/20 hover:shadow-xl hover:shadow-blue-500/5 lg:p-12">

            <div className="mb-9 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <FiCheckCircle className="text-2xl text-[#0356C9]" />
            </div>

            <h3 className="mb-4 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-black">
              Custom Engine
            </h3>

            <p className="text-sm font-medium leading-7 text-gray-500">
              No page builders. No bloat. We build custom-coded React &
              Next.js systems designed for 99th percentile performance
              scores.
            </p>

          </div>

          {/* AD READY OPS */}

          <div className="rounded-[2.5rem] border border-gray-100 bg-white p-9 shadow-sm transition-all duration-500 hover:border-[#0356C9]/20 hover:shadow-xl hover:shadow-blue-500/5 lg:p-12">

            <div className="mb-9 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
              <FiTrendingUp className="text-2xl text-[#0356C9]" />
            </div>

            <h3 className="mb-4 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-black">
              Ad-Ready Ops
            </h3>

            <p className="text-sm font-medium leading-7 text-gray-500">
              Infrastructure engineered to handle 20k+ monthly leads without
              breaking a sweat. Scales instantly with your Meta spend.
            </p>

          </div>

          {/* CTA */}

          <div className="group relative flex min-h-[330px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2.5rem] bg-[#0356C9] p-9 shadow-2xl shadow-blue-500/30 lg:p-12">

            <h3 className="relative z-10 text-4xl font-black uppercase leading-[0.88] tracking-[-0.055em] text-white lg:text-5xl">
              Ready to
              <br />
              Scale your
              <br />
              Business?
            </h3>

            <div className="relative z-10 flex justify-end">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0356C9] transition-transform duration-500 group-hover:scale-110 lg:h-20 lg:w-20">
                <FiArrowRight size={30} />
              </div>

            </div>

            <div className="absolute -mr-10 -mt-10 right-0 top-0 h-32 w-32 rounded-full bg-white/10 blur-3xl" />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { SERVICES_DATA } from "../data/services";

const ServicesPage = () => {
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: mainRef });
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <main
      ref={mainRef}
      className="relative min-h-screen overflow-x-clip bg-[#08090A] text-[#F1F0ED]"
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress, transformOrigin: "left" }}
          className="fixed left-0 top-0 z-[115] h-[2px] w-full bg-[#B9B8B2]"
        />
      )}

      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 pt-28 text-xs text-[#777873]"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#D4D2CC]">Services</span>
        </nav>

        {/* HERO */}
        <section className="relative flex min-h-[560px] flex-col justify-center py-20 lg:min-h-[680px] lg:py-28">
          <div className="max-w-5xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.8 }}
              className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#92928D]"
            >
              <span className="h-px w-12 bg-[#777873]" />
              05 Integrated Disciplines
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                delay: reducedMotion ? 0 : 0.1,
              }}
              className="mt-10 font-display text-[clamp(2.75rem,8vw,7.5rem)] font-medium leading-[0.94] tracking-[-0.045em]"
            >
              Our Services<span className="text-[#777873]">.</span>
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.85,
                delay: reducedMotion ? 0 : 0.25,
              }}
              className="mt-10 max-w-2xl text-lg leading-[1.9] text-[#A5A49F] sm:text-xl"
            >
              Five connected disciplines designed to help businesses get
              discovered, build trust in seconds, and convert visitors into
              real enquiries.
            </motion.p>
          </div>
        </section>

        {/* SERVICES DIRECTORY CHAPTERS */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="mb-16 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              Capabilities
            </span>
            <h2 className="mt-8 font-display text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-6xl">
              Every piece works together
              <span className="text-[#777873]"> as one growth system.</span>
            </h2>
          </div>

          <div className="border-t border-white/15">
            {SERVICES_DATA.map((service) => (
              <Link
                key={service.key}
                to={service.href}
                className="group block border-b border-white/15 py-12 transition-colors sm:py-16"
              >
                <div className="flex flex-col gap-7 sm:flex-row sm:gap-16">
                  <span className="font-mono text-4xl leading-none tracking-tight text-[#555651] transition-colors duration-500 group-hover:text-[#A5A49F] sm:w-32 sm:text-5xl">
                    {service.number}
                  </span>

                  <div className="max-w-4xl flex-1">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#777873]">
                      {service.category}
                    </span>

                    <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-[#EAE9E5] transition-colors duration-300 group-hover:text-white sm:text-4xl">
                      {service.title}
                    </h3>

                    <p className="mt-5 max-w-2xl text-base leading-[1.95] text-[#92928D] sm:text-lg">
                      {service.summary}
                    </p>
                  </div>

                  <div className="hidden items-start pt-2 sm:flex">
                    <ArrowUpRight className="size-5 text-[#777873] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* DIAGNOSTICS & CLOSING */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
                Interactive proof
              </span>
              <h2 className="mt-8 font-display text-4xl font-medium leading-[1.06] tracking-[-0.04em] sm:text-5xl">
                See why ads and websites
                <span className="block text-[#777873]">
                  depend on each other.
                </span>
              </h2>

              <div className="mt-10 flex flex-wrap gap-6">
                <Link
                  to="/why-meta-ads"
                  className="group inline-flex items-center gap-3 border-b border-white/25 pb-2.5 text-sm text-[#EAE9E5] transition-colors hover:border-white hover:text-white"
                >
                  Meta Ads spend calculator
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  to="/why-website"
                  className="group inline-flex items-center gap-3 border-b border-white/25 pb-2.5 text-sm text-[#EAE9E5] transition-colors hover:border-white hover:text-white"
                >
                  Website &amp; search visibility audit
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between border border-white/10 bg-[#101112] p-8 sm:p-10 lg:col-span-5">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
                  Next step
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#F1F0ED] sm:text-3xl">
                  Ready to plan your project?
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#92928D]">
                  Tell us what you&rsquo;re building and we&rsquo;ll recommend
                  the right scope.
                </p>
              </div>

              <Link
                to="/contactus"
                className="group mt-8 inline-flex w-fit items-center gap-4 rounded-full bg-[#EAE9E5] px-7 py-3.5 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ServicesPage;

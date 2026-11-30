import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const chapters = [
  {
    id: "01",
    tag: "Who we are",
    title: "Built for real customer enquiries",
    desc: "GrowthBasket is a digital growth agency focused on two things: helping businesses get noticed and making sure their digital presence turns that attention into real opportunities.",
  },
  {
    id: "02",
    tag: "Our approach",
    title: "We design the whole journey",
    desc: "We look at the entire customer journey—from discovering your business to visiting your website, building trust, and finally deciding to get in touch.",
  },
  {
    id: "03",
    tag: "Our difference",
    title: "One connected growth system",
    desc: "We don't treat ads, websites, and conversion as separate pieces. Everything works together so your marketing doesn't just generate attention—it creates a reason for people to choose you.",
  },
];

const principles = [
  {
    num: "01",
    label: "Clarity in 10 seconds",
    copy: "Visitors understand what you do, who you serve, and how to reach you without scrolling blindly.",
  },
  {
    num: "02",
    label: "Connected channels",
    copy: "Meta Ads, search visibility, and your website reinforce the exact same offer and message.",
  },
  {
    num: "03",
    label: "Trust before contact",
    copy: "Clean interfaces, fast loading, and real proof turn hesitant clicks into confident enquiries.",
  },
  {
    num: "04",
    label: "Measured outcomes",
    copy: "Calls, messages, and enquiry submissions are tracked end-to-end so decisions follow real data.",
  },
];

const AboutUs = () => {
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
          <span className="text-[#D4D2CC]">About Us</span>
        </nav>

        {/* HERO */}
        <section className="relative flex min-h-[600px] flex-col justify-center py-20 lg:min-h-[720px] lg:py-28">
          <div className="max-w-5xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.8 }}
              className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#92928D]"
            >
              <span className="h-px w-12 bg-[#777873]" />
              About GrowthBasket
            </motion.div>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                delay: reducedMotion ? 0 : 0.1,
              }}
              className="mt-10 font-display text-[clamp(2.75rem,7.5vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.045em]"
            >
              Your digital presence should give people a reason to choose you
              <span className="text-[#777873]">.</span>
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
              How we connect discovery, first impressions, and enquiries into
              one cohesive system.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reducedMotion ? 0 : 0.5 }}
              className="mt-12"
            >
              <Link
                to="/contactus"
                className="group inline-flex items-center gap-5 rounded-full bg-[#EAE9E5] px-7 py-4 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
              >
                Discuss your project
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CHAPTERS */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="mb-16 max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              Philosophy
            </span>
            <h2 className="mt-8 font-display text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-6xl">
              Three ideas that guide
              <span className="text-[#777873]"> every engagement.</span>
            </h2>
          </div>

          <div className="border-t border-white/15">
            {chapters.map((chapter, index) => (
              <motion.article
                key={chapter.id}
                initial={reducedMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.7,
                  delay: reducedMotion ? 0 : index * 0.08,
                }}
                className="group border-b border-white/15 py-12 sm:py-16"
              >
                <div className="flex flex-col gap-7 sm:flex-row sm:gap-16">
                  <span className="font-mono text-4xl leading-none tracking-tight text-[#555651] transition-colors duration-500 group-hover:text-[#A5A49F] sm:w-32 sm:text-5xl">
                    {chapter.id}
                  </span>

                  <div className="max-w-4xl flex-1">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#777873]">
                      {chapter.tag}
                    </span>
                    <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-[#EAE9E5] transition-colors duration-300 group-hover:text-white sm:text-4xl">
                      {chapter.title}
                    </h3>
                    <p className="mt-5 max-w-2xl text-base leading-[1.95] text-[#92928D] sm:text-lg">
                      {chapter.desc}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* OPERATING PRINCIPLES */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
                Operating principles
              </span>
              <h2 className="mt-6 font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                How every project runs.
              </h2>
            </div>

            <Link
              to="/services"
              className="group inline-flex items-center gap-3 border-b border-white/25 pb-2 text-sm text-[#EAE9E5] transition-colors hover:border-white hover:text-white"
            >
              Explore services
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {principles.map((p) => (
              <div
                key={p.num}
                className="flex flex-col justify-between bg-[#08090A] p-8 sm:p-12"
              >
                <div>
                  <span className="font-mono text-xs text-[#777873]">
                    {p.num}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#F1F0ED]">
                    {p.label}
                  </h3>
                </div>
                <p className="mt-5 text-sm leading-8 text-[#92928D] sm:text-base">
                  {p.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CLOSING */}
        <section className="border-t border-white/10 py-24 sm:py-32">
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
              Next step
            </span>
            <h2 className="mt-8 font-display text-5xl font-medium leading-[1.02] tracking-[-0.045em] sm:text-7xl">
              Let&rsquo;s build a presence
              <span className="block text-[#777873]">that earns trust.</span>
            </h2>

            <div className="mt-10 flex flex-wrap gap-6">
              <Link
                to="/contactus"
                className="group inline-flex items-center gap-5 border-b border-white/30 pb-3 text-sm text-[#EAE9E5] transition-colors hover:border-white hover:text-white"
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                to="/pricing"
                className="group inline-flex items-center gap-5 border-b border-white/20 pb-3 text-sm text-[#92928D] transition-colors hover:border-white hover:text-white"
              >
                View engagements &amp; scope
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AboutUs;

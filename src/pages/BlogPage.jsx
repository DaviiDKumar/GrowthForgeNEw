import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiClock, FiTag } from "react-icons/fi";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const posts = [
  {
    id: "01",
    category: "META ADS",
    title: "Your Ads Get Clicks. But Are They Getting Customers?",
    excerpt:
      "Clicks are easy to measure. What matters is what happens after someone sees your ad and decides whether your business is worth contacting.",
    date: "Aug 05, 2026",
    read: "6 min read",
    featured: true,
  },
  {
    id: "02",
    category: "WEBSITES",
    title: "What Should Someone Understand in the First 10 Seconds?",
    excerpt:
      "A visitor shouldn't have to figure out what your business does. Your website should make the answer obvious.",
    date: "Jul 28, 2026",
    read: "5 min read",
  },
  {
    id: "03",
    category: "TRUST",
    title: "Why Your Website Is Part of Your First Impression",
    excerpt:
      "Before someone calls, messages, or visits your business, they may already have formed an opinion from your website.",
    date: "Jul 20, 2026",
    read: "7 min read",
  },
  {
    id: "04",
    category: "CONVERSION",
    title: "More Traffic Isn't Always the Answer",
    excerpt:
      "Getting more people to your website means little if those visitors don't know what to do next.",
    date: "Jul 14, 2026",
    read: "5 min read",
  },
  {
    id: "05",
    category: "DIGITAL PRESENCE",
    title: "Your Competitors Aren't Always Better. They're Easier to Find.",
    excerpt:
      "When customers search online, visibility and clarity can matter just as much as the quality of your actual service.",
    date: "Jul 08, 2026",
    read: "6 min read",
  },
  {
    id: "06",
    category: "BUSINESS",
    title: "The Digital Journey Between Seeing You and Contacting You",
    excerpt:
      "Discover the small moments that determine whether an interested visitor becomes an actual enquiry.",
    date: "Jun 30, 2026",
    read: "8 min read",
  },
];

const BlogPage = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-white text-slate-900">
      {/* =====================================================
          BACKGROUND GRID
      ====================================================== */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* =====================================================
            HERO
        ====================================================== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="h-px w-10 bg-[#0356C9]" />

            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0356C9]">
              Insights / 01
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-5xl font-black uppercase leading-[0.88] tracking-[-0.055em] text-slate-900 sm:text-6xl md:text-7xl lg:text-8xl">
                THINK
                <br />
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
                  DIGITAL.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="border-l-2 border-[#0356C9] pl-5 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                Practical ideas about advertising, websites, trust, and
                turning online attention into real business opportunities.
              </p>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            FEATURED ARTICLE
        ====================================================== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="mt-20 sm:mt-24"
        >
          <Link
            to={`/blog/${posts[0].id}`}
            className="group relative block overflow-hidden rounded-3xl bg-slate-950 text-white"
          >
            {/* Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Blue glow */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.25em] text-blue-400">
                    Featured
                  </span>

                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
                    {posts[0].category}
                  </span>
                </div>

                <h2 className="mt-8 font-display text-4xl font-black uppercase leading-[0.92] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  {posts[0].title}
                </h2>

                <p className="mt-7 max-w-2xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
                  {posts[0].excerpt}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                    {posts[0].date}
                  </span>

                  <span className="h-1 w-1 rounded-full bg-white/20" />

                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                    <FiClock />
                    {posts[0].read}
                  </span>
                </div>

                <div className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-all duration-300 group-hover:bg-[#0356C9] group-hover:text-white">
                  Read Article
                  <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>

              {/* Article visual */}
              <div className="hidden lg:col-span-5 lg:block">
                <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                  <div className="absolute inset-6 rounded-xl border border-white/10 p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                        DATA / 01
                      </span>

                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                    </div>

                    <div className="mt-16">
                      <div className="h-2 w-20 rounded-full bg-blue-500" />

                      <div className="mt-5 h-7 w-[85%] rounded bg-white/90" />
                      <div className="mt-2 h-7 w-[65%] rounded bg-white/20" />

                      <div className="mt-8 space-y-2">
                        <div className="h-2 w-[90%] rounded bg-white/10" />
                        <div className="h-2 w-[75%] rounded bg-white/10" />
                        <div className="h-2 w-[82%] rounded bg-white/10" />
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="flex items-end gap-2">
                        <div className="h-10 flex-1 rounded-t bg-blue-500/70" />
                        <div className="h-20 flex-1 rounded-t bg-blue-500" />
                        <div className="h-14 flex-1 rounded-t bg-blue-400/70" />
                        <div className="h-28 flex-1 rounded-t bg-blue-500" />
                        <div className="h-18 flex-1 rounded-t bg-blue-300/60" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* =====================================================
            BLOG HEADER
        ====================================================== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-24 flex flex-col gap-5 border-b border-slate-200 pb-8 sm:mt-28 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0356C9]">
              // 02 — Latest Thinking
            </p>

            <h2 className="font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">
              THE
              <br />
              <span className="text-slate-300">LATEST.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500">
            No marketing jargon. Just useful ideas for businesses trying to
            get noticed, build trust, and generate more enquiries online.
          </p>
        </motion.div>

        {/* =====================================================
            CATEGORY FILTER
        ====================================================== */}
        <div className="flex flex-wrap gap-2 py-7">
          {["All", "Meta Ads", "Websites", "Trust", "Conversion"].map(
            (category, index) => (
              <button
                key={category}
                className={`rounded-full border px-4 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                  index === 0
                    ? "border-[#0356C9] bg-[#0356C9] text-white"
                    : "border-slate-200 bg-white text-slate-400 hover:border-[#0356C9] hover:text-[#0356C9]"
                }`}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* =====================================================
            POSTS GRID
        ====================================================== */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(1).map((post, index) => (
            <motion.div
              key={post.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ delay: index * 0.08 }}
            >
              <Link
                to={`/blog/${post.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_25px_70px_rgba(15,23,42,0.08)]"
              >
                {/* Article image / visual */}
                <div className="relative h-52 overflow-hidden bg-[#F8FAFC]">
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      backgroundImage:
                        "linear-gradient(#E8ECF2 1px, transparent 1px), linear-gradient(90deg, #E8ECF2 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />

                  <div className="absolute inset-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-transform duration-500 group-hover:scale-[1.02]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-[#0356C9]">
                        {post.id}
                      </span>

                      <FiArrowRight className="text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0356C9]" />
                    </div>

                    <div className="mt-8">
                      <div className="h-1.5 w-12 rounded-full bg-[#0356C9]" />

                      <div className="mt-4 h-4 w-[90%] rounded-full bg-slate-800" />
                      <div className="mt-2 h-4 w-[65%] rounded-full bg-slate-200" />

                      <div className="mt-5 space-y-2">
                        <div className="h-1.5 w-[85%] rounded-full bg-slate-100" />
                        <div className="h-1.5 w-[72%] rounded-full bg-slate-100" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-[#0356C9]">
                      <FiTag />
                      {post.category}
                    </span>

                    <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-slate-300">
                      {post.id}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-black uppercase leading-[0.95] tracking-[-0.035em] text-slate-900">
                    {post.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-6 text-slate-500">
                    {post.excerpt}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[8px] uppercase tracking-[0.15em] text-slate-400">
                        {post.date}
                      </span>

                      <span className="h-1 w-1 rounded-full bg-slate-300" />

                      <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.15em] text-slate-400">
                        <FiClock />
                        {post.read}
                      </span>
                    </div>

                    <FiArrowRight className="text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0356C9]" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* =====================================================
            BOTTOM CTA
        ====================================================== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-24 border-y border-slate-200 py-10 sm:mt-28"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0356C9]">
                Still figuring it out?
              </p>

              <h2 className="mt-3 font-display text-3xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-slate-900 sm:text-4xl">
                LET'S TALK ABOUT
                <span className="text-slate-300"> YOUR BUSINESS.</span>
              </h2>
            </div>

            <Link
              to="/contactus"
              className="group flex w-fit shrink-0 items-center gap-4 rounded-full bg-slate-900 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0356C9]"
            >
              Start a Conversation
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        {/* Technical footer label */}
        <div className="mt-8 flex items-center justify-between">
          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-slate-300">
            DataTechService / Insights
          </span>

          <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-slate-300">
            2026
          </span>
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
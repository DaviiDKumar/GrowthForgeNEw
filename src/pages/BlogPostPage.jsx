import React from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiClock, FiTag } from "react-icons/fi";
import { blogPosts } from "../data/blogPosts";

const BlogPostPage = () => {
  const { id } = useParams();
  const post = blogPosts.find((item) => item.id === id);

  if (!post) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-6 py-32 text-center text-slate-900">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#0356C9]">
          404 / Article Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
          Article Not Found
        </h1>
        <Link
          to="/blog"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0356C9]"
        >
          <FiArrowLeft />
          Back to Insights
        </Link>
      </section>
    );
  }

  return (
    <article className="relative min-h-screen overflow-hidden bg-white text-slate-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-5 py-28 sm:px-8 sm:py-32 lg:px-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 transition hover:text-[#0356C9]"
        >
          <FiArrowLeft />
          Back to Insights
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0356C9]">
            <FiTag />
            {post.category}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-400">
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-slate-400">
            <FiClock />
            {post.read}
          </span>
        </div>

        <h1 className="mt-6 font-display text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-slate-900 sm:text-5xl lg:text-6xl">
          {post.title}
        </h1>

        <p className="mt-6 border-l-2 border-[#0356C9] pl-5 text-lg leading-8 text-slate-600">
          {post.excerpt}
        </p>

        <div className="mt-12 space-y-6 border-t border-slate-200 pt-10 text-base leading-8 text-slate-700 sm:text-lg">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-blue-400">
            Next Step
          </p>
          <h2 className="mt-3 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Want to apply this to your business?
          </h2>
          <Link
            to="/contactus"
            className="group mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-[#0356C9] hover:text-white"
          >
            Start a Conversation
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogPostPage;

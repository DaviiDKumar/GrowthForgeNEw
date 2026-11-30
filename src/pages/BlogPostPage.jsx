import { useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, ChevronRight, Clock, Tag } from "lucide-react";

import { blogPosts } from "../data/blogPosts";

const BlogPostPage = () => {
  const { id } = useParams();
  const postIndex = blogPosts.findIndex((item) => item.id === id);
  const post = blogPosts[postIndex];
  const nextPost =
    postIndex >= 0 ? blogPosts[(postIndex + 1) % blogPosts.length] : null;

  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: mainRef });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  if (!post) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#08090A] px-6 py-32 text-center text-[#F1F0ED]">
        <p className="text-xs uppercase tracking-[0.2em] text-[#777873]">
          404 · Not found
        </p>
        <h1 className="mt-5 font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
          Article not found<span className="text-[#777873]">.</span>
        </h1>
        <Link
          to="/blog"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#EAE9E5] px-7 py-3.5 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
        >
          <ArrowLeft className="size-4" />
          Back to insights
        </Link>
      </main>
    );
  }

  return (
    <article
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

      <div className="mx-auto max-w-3xl px-6 pb-28 pt-28 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#777873]"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="size-3.5" />
          <Link to="/blog" className="transition-colors hover:text-white">
            Insights
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="truncate text-[#D4D2CC]">{post.category}</span>
        </nav>

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#777873] transition-colors hover:text-white"
        >
          <ArrowLeft className="size-3.5" />
          Back to insights
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.16em] text-[#777873]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[#D4D2CC]">
            <Tag className="size-3" />
            {post.category}
          </span>
          <span>{post.date}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {post.read}
          </span>
        </div>

        <h1 className="mt-8 font-display text-4xl font-medium leading-[1.06] tracking-[-0.04em] text-[#F1F0ED] sm:text-6xl">
          {post.title}
        </h1>

        <p className="mt-8 border-l border-white/25 pl-6 text-lg leading-[1.85] text-[#A5A49F]">
          {post.excerpt}
        </p>

        <div className="my-12 h-px w-full bg-white/10" />

        <div className="space-y-7 text-base leading-[1.95] text-[#D4D2CC] sm:text-lg">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {nextPost && (
          <Link
            to={`/blog/${nextPost.id}`}
            className="group mt-16 flex items-center justify-between gap-6 border border-white/10 bg-[#101112] p-7 transition-colors hover:border-white/30"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#777873]">
                Next article
              </p>
              <p className="mt-2 font-display text-xl font-medium text-[#EAE9E5] group-hover:text-white">
                {nextPost.title}
              </p>
            </div>
            <ArrowUpRight className="size-5 shrink-0 text-[#777873] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </Link>
        )}

        <div className="mt-10 border border-white/10 bg-[#101112] p-8 sm:p-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#777873]">
            Next step
          </span>
          <h2 className="mt-4 font-display text-2xl font-medium text-[#F1F0ED] sm:text-3xl">
            Want to apply this to your business?
          </h2>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link
              to="/contactus"
              className="group inline-flex items-center gap-4 rounded-full bg-[#EAE9E5] px-7 py-3.5 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
            >
              Start a conversation
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm text-[#D0CFC9] transition-colors hover:border-white/50 hover:text-white"
            >
              Explore services
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPostPage;

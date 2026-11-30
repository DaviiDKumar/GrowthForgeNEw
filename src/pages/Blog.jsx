import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";

import { blogPosts } from "../data/blogPosts";
import { StudioEyebrow } from "../components/ui/StudioPrimitives";

const COVER_IMAGES = ["/b1.jpg", "/b4.jpg", "/b3.jpg"];

export default function BlogSection() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section
      data-surface="light"
      className="border-t border-[var(--gb-border)] bg-[var(--gb-bg)] px-6 py-24 text-[var(--gb-ink)] sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--gb-border)] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <StudioEyebrow>Insights &amp; Strategy</StudioEyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--gb-ink)] sm:text-5xl lg:text-6xl">
              Notes on conversion, clarity, and getting discovered.
            </h2>
          </div>

          <Link
            to="/blog"
            className="gb-btn-secondary group w-fit px-6 py-3 text-sm"
          >
            <span>All articles</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredPosts.map((post, idx) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--gb-border)] bg-[var(--gb-bg-interactive)] transition-all duration-300 hover:border-[var(--gb-accent)]"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--gb-border)] bg-[var(--gb-bg-secondary)]">
                  <img
                    src={COVER_IMAGES[idx % COVER_IMAGES.length]}
                    alt={post.title}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-[var(--gb-accent)]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--gb-ink-muted)]">
                      <Clock className="size-3" />
                      {post.read}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-[var(--gb-ink)] transition-colors group-hover:text-[var(--gb-accent)] sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-[var(--gb-ink-secondary)]">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--gb-border)] px-7 py-4 text-sm font-semibold text-[var(--gb-ink)] group-hover:text-[var(--gb-accent)]">
                <span>Read article</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

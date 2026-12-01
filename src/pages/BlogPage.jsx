import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, ChevronRight, Clock, Search, Tag } from "lucide-react";
import { Link } from "react-router-dom";

import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { blogPosts as posts } from "../data/blogPosts";

const categories = [
  "All",
  "Meta Ads",
  "Websites",
  "Trust",
  "Conversion",
  "Digital Presence",
  "Business",
];

const ARTICLE_COVERS = ["/b1.jpg", "/b4.jpg", "/b3.jpg", "/b2.jpg"];

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const mainRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: mainRef });
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  const q = query.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" ||
      post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const leadPost = posts[0];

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

      <div className="mx-auto max-w-[1400px] px-6 pb-28 sm:px-10 lg:px-16">
        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 pt-28 text-xs text-[#777873]"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#D4D2CC]">Insights</span>
        </nav>

        {/* HEADER */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 pt-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#92928D]">
              <span className="h-px w-10 bg-[#777873]" />
              Journal &amp; notes
            </div>
            <h1 className="mt-6 font-display text-[clamp(2.75rem,7vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.045em]">
              Think digital<span className="text-[#777873]">.</span>
            </h1>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#777873]" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              aria-label="Search articles"
              className="h-11 rounded-full border-white/15 bg-[#101112] pl-11 text-[#F1F0ED] placeholder:text-[#777873]"
            />
          </div>
        </div>

        {/* FEATURED ARTICLE */}
        {selectedCategory === "All" && !q && (
          <div className="mt-14">
            <Link
              to={`/blog/${leadPost.id}`}
              className="group grid overflow-hidden border border-white/10 bg-[#101112] transition-colors hover:border-white/30 lg:grid-cols-12"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-white/10 lg:col-span-5 lg:aspect-auto lg:border-b-0 lg:border-r">
                <img
                  src="/b1.jpg"
                  alt={leadPost.title}
                  width={960}
                  height={640}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em]">
                    <span className="rounded-full border border-white/20 px-3 py-1 text-[#EAE9E5]">
                      Featured
                    </span>
                    <span className="text-[#777873]">{leadPost.category}</span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-medium leading-tight tracking-[-0.03em] text-[#F1F0ED] sm:text-4xl">
                    {leadPost.title}
                  </h2>

                  <p className="mt-4 text-sm leading-8 text-[#92928D] sm:text-base">
                    {leadPost.excerpt}
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-[#777873]">
                  <span className="flex items-center gap-2">
                    <Clock className="size-3.5" />
                    {leadPost.date} · {leadPost.read}
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm text-[#EAE9E5] group-hover:text-white">
                    Read article
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* CATEGORY FILTER */}
        <div className="mt-14 border-b border-white/10 pb-6">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="flex h-auto flex-wrap justify-start gap-2.5 bg-transparent p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="cursor-pointer rounded-full border border-white/15 bg-transparent px-5 py-2 text-xs text-[#92928D] transition-all data-[state=active]:border-white data-[state=active]:bg-[#EAE9E5] data-[state=active]:text-[#111210]"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* ARTICLE GRID */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.length === 0 ? (
            <p className="text-sm text-[#92928D]">
              No articles matched your search.
            </p>
          ) : (
            filteredPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="group flex flex-col justify-between border border-white/10 bg-[#101112] transition-colors hover:border-white/30"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#08090A]">
                    <img
                      src={ARTICLE_COVERS[index % ARTICLE_COVERS.length]}
                      alt={post.title}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#777873]">
                      <span className="flex items-center gap-1.5 text-[#A5A49F]">
                        <Tag className="size-3" />
                        {post.category}
                      </span>
                      <span>{post.read}</span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#EAE9E5] group-hover:text-white">
                      {post.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#92928D]">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-7 py-4 text-xs text-[#777873]">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#EAE9E5] group-hover:text-white">
                  Read article
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </main>
  );
};

export default BlogPage;

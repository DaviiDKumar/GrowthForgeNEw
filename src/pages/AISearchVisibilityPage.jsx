import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import AISearchVisibility from "./AISearchVisibility";

export default function AISearchVisibilityPage() {
  return (
    <main className="min-h-screen bg-black pt-24 text-[#F3EFE6] sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 pt-4 sm:px-8 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#8C877C] transition-colors hover:text-[#F3EFE6]"
        >
          <ArrowLeft className="size-3.5" />
          Back to home
        </Link>
      </div>

      <AISearchVisibility headingAs="h1" />

      <div className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/services/seo-visibility"
              className="inline-flex items-center gap-2 border-b border-white/25 pb-2 text-sm text-[#CFCABE] transition-colors hover:border-white hover:text-white"
            >
              Explore SEO &amp; Search Visibility
              <ArrowUpRight className="size-4" />
            </Link>

            <Link
              to="/why-meta-ads"
              className="inline-flex items-center gap-2 border-b border-white/25 pb-2 text-sm text-[#CFCABE] transition-colors hover:border-white hover:text-white"
            >
              See why you need Meta Ads
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <Link
            to="/contactus"
            className="group inline-flex items-center gap-4 rounded-full bg-[#EAE9E5] px-7 py-3.5 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
          >
            Get a free consultation
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </main>
  );
}

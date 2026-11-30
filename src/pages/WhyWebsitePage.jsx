import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import TrustBuilt from "./hero/TrustBuilt";
import TrustBuilt2 from "./hero/TrustBuilt2";
import ProblemSearch from "./hero/ProblemSearch";

function WhyWebsitePage() {
  return (
    <main className="min-h-screen bg-[#08090A] pt-24 text-[#F1F0ED] sm:pt-28">
      <div className="mx-auto max-w-[1400px] px-6 pt-4 sm:px-10 lg:px-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#777873] transition-colors hover:text-white"
        >
          <ArrowLeft className="size-3.5" />
          Back to home
        </Link>
      </div>

      <TrustBuilt />
      <TrustBuilt2 />
      <ProblemSearch />

      <div className="bg-[#08090A]">
        <div className="mx-auto max-w-[1400px] px-6 pb-24 sm:px-10 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
            <Link
              to="/why-meta-ads"
              className="inline-flex items-center gap-2 border-b border-white/25 pb-2 text-sm text-[#A5A49F] transition-colors hover:border-white hover:text-white"
            >
              See why you need Meta Ads
              <ArrowUpRight className="size-4" />
            </Link>

            <Link
              to="/contactus"
              className="group inline-flex items-center gap-4 rounded-full bg-[#EAE9E5] px-7 py-3.5 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
            >
              Get a free consultation
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default WhyWebsitePage;

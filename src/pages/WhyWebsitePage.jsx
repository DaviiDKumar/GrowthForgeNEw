import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import TrustBuilt from "./hero/TrustBuilt";
import TrustBuilt2 from "./hero/TrustBuilt2";
import ProblemSearch from "./hero/ProblemSearch";

function WhyWebsitePage() {
  return (
    <main className="bg-white pt-16 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-6 lg:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-[#0356C9]"
        >
          <FiArrowLeft />
          Back to Home
        </Link>
      </div>

      <TrustBuilt />
      <TrustBuilt2 />
      <ProblemSearch />

      <div className="bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-10 sm:flex-row sm:items-center">
            <Link
              to="/why-meta-ads"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#0356C9]"
            >
              See Why You Need Meta Ads
              <FiArrowRight />
            </Link>

            <Link
              to="/contactus"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0356C9]"
            >
              Get a Free Consultation
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default WhyWebsitePage;

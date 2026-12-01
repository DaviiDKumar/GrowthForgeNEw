import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import TrustBuilt from "./hero/TrustBuilt";
import TrustBuilt2 from "./hero/TrustBuilt2";
import ProblemSearch from "./hero/ProblemSearch";

function WhyWebsitePage() {
  return (
    <main className="bg-[#F6F4EF] pt-16 text-[#171717] sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-6 lg:px-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#66645F] transition-colors hover:text-[#C87543]"
        >
          <FiArrowLeft />
          Back to Home
        </Link>
      </div>

      <TrustBuilt headingAs="h1" />
      <TrustBuilt2 />
      <ProblemSearch />

      <div className="bg-[#EFEEE9]">
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-10 sm:flex-row sm:items-center">
            <Link
              to="/why-meta-ads"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#66645F] transition-colors hover:text-[#C87543]"
            >
              See Why You Need Meta Ads
              <FiArrowRight />
            </Link>

            <Link
              to="/contactus"
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C87543]"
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

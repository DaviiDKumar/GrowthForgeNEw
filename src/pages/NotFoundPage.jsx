import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[82vh] flex-col items-center justify-center bg-[#08090A] px-6 py-32 text-center text-[#F1F0ED]">
      <div className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-[#777873]">
        <span className="h-px w-8 bg-[#777873]" />
        404 · Page Not Found
      </div>

      <h1 className="mt-8 font-display text-4xl font-medium tracking-[-0.045em] text-[#F1F0ED] sm:text-6xl">
        This page doesn&rsquo;t exist<span className="text-[#777873]">.</span>
      </h1>

      <p className="mt-5 max-w-md text-base leading-8 text-[#92928D]">
        The URL may have changed or been mistyped. Explore our services or
        return to the GrowthBasket homepage.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-3 rounded-full bg-[#EAE9E5] px-7 py-3.5 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>

        <Link
          to="/services"
          className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3.5 text-sm text-[#D0CFC9] transition-colors hover:border-white/50 hover:text-white"
        >
          Explore Services
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </main>
  );
}

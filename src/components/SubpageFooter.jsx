import { Link } from "react-router-dom";
import { siteConfig } from "../config/site";

const SubpageFooter = () => {
  return (
    <footer className="border-t border-white/10 bg-[#08090A] text-[#F1F0ED]">
      <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-10 lg:px-16">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="GrowthBasket home">
            <img
              src="/gb3.png"
              alt="GrowthBasket"
              width={512}
              height={512}
              className="h-9 w-9 shrink-0 object-contain brightness-0 invert select-none"
            />
            <span className="font-display text-lg font-medium tracking-tight text-[#F1F0ED]">
              GrowthBasket
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-[#92928D]"
          >
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="transition-colors hover:text-white"
              >
                {item.name}
              </Link>
            ))}
            <Link to="/why-meta-ads" className="transition-colors hover:text-white">
              Why Meta Ads
            </Link>
            <Link to="/why-website" className="transition-colors hover:text-white">
              Why a Website
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#777873] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} GrowthBasket. All rights reserved.</p>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="transition-colors hover:text-white"
          >
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default SubpageFooter;

import { Link } from "react-router-dom";
import { siteConfig } from "../config/site";

const Footer = () => {
  return (
    <footer className="border-t border-[var(--gb-border)] bg-[var(--gb-bg-secondary)] text-[var(--gb-ink)]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/gb3.png"
                alt=""
                width={512}
                height={512}
                className="h-11 w-11 shrink-0 object-contain select-none"
              />
              <img
                src="/gb4.png"
                alt="GrowthBasket"
                width={1000}
                height={405}
                className="h-10 w-auto shrink-0 object-contain select-none"
              />
            </Link>

            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-[var(--gb-ink-secondary)]">
              Websites, Meta Ads, UI/UX design, and search visibility engineered
              to turn attention into measurable business enquiries.
            </p>
          </div>

          {/* Studio Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--gb-accent)]">
                Studio
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--gb-ink-secondary)]">
                {siteConfig.navLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="transition-colors hover:text-[var(--gb-ink)]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--gb-accent)]">
                Services
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--gb-ink-secondary)]">
                {siteConfig.serviceLinks.map((service) => (
                  <li key={service.href}>
                    <Link
                      to={service.href}
                      className="transition-colors hover:text-[var(--gb-ink)]"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--gb-accent)]">
                Diagnostics
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--gb-ink-secondary)]">
                <li>
                  <Link
                    to="/why-meta-ads"
                    className="transition-colors hover:text-[var(--gb-ink)]"
                  >
                    Why Meta Ads
                  </Link>
                </li>
                <li>
                  <Link
                    to="/why-website"
                    className="transition-colors hover:text-[var(--gb-ink)]"
                  >
                    Why a Website
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-[var(--gb-ink)]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--gb-border)] pt-6 text-xs text-[var(--gb-ink-muted)] sm:flex-row sm:items-center">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} GrowthBasket. All rights reserved.
          </p>
          <p className="italic">
            Designing Growth, One Pixel at a Time.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

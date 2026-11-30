
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_DATA } from "../data/services";

export default function ServicesShowcase() {
  const services = SERVICES_DATA.slice(0, 3);

  return (
    <section
      data-surface="light"
      className="border-t border-[var(--gb-border)] bg-[var(--gb-bg)] px-6 py-28 text-[var(--gb-ink)] sm:px-8 md:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow */}

        <div className="flex items-center justify-center gap-8">
          <span className="h-[3px] w-16 bg-[#C87543]" />

          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.38em] text-[#315F59] sm:text-xs">
            The Craftsmanship
          </span>
        </div>

        {/* Three Centered Services */}

        <div className="mx-auto mt-28 grid max-w-6xl grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-3 sm:gap-x-10 lg:gap-x-16">
          {services.map((service, index) => (
            <Link
              key={service.key}
              to={service.href}
              className="group relative flex flex-col"
            >
              {/* Number */}

              <span className="font-serif text-6xl leading-none tracking-[-0.06em] text-[#D9E3DF] transition-colors duration-500 group-hover:text-[#C87543]/55 sm:text-7xl">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Service Title */}

              <div className="mt-10 flex items-start justify-between gap-3">
                <h3 className="font-serif text-[23px] font-normal uppercase leading-[1.15] tracking-[-0.045em] text-[var(--gb-ink)] transition-colors duration-300 group-hover:text-[#C87543] sm:text-2xl">
                  {service.title}
                </h3>

                <ArrowUpRight className="mt-1 size-4 shrink-0 text-[#C87543] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
              </div>

              {/* Description */}

              <p className="mt-7 max-w-[280px] font-sans text-[15px] font-light leading-[1.75] text-[#718092] transition-colors duration-300 group-hover:text-[#8B7567]">
                {service.summary}
              </p>

              {/* Hover Indicator */}

              <span className="mt-8 h-px w-0 bg-[#C87543]/70 transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Bottom Link */}

        <div className="mt-24 flex justify-end border-t border-[var(--gb-border)] pt-7">
          <Link
            to="/services"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gb-ink)] transition-colors duration-300 hover:text-[#C87543]"
          >
            Explore all capabilities

            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}


import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { SELECTED_WORK } from "../data/work";

const PROJECT_MEDIA = {
  "meta-ads-growth": {
    image: "/b2.jpg",
    href: "/services/meta-ads",
    width: 1200,
    height: 800,
  },
  "data-entry-dashboard": {
    image: "/Faq2.jpg",
    href: "/services/high-converting-websites",
    width: 1200,
    height: 900,
  },
  "hotel-booking-ux": {
    image: "/b4.jpg",
    href: "/services/ui-ux-design",
    width: 1200,
    height: 800,
  },
  "brand-print-identity": {
    image: "/b3.jpg",
    href: "/contactus",
    width: 1200,
    height: 800,
  },
};

const projects = SELECTED_WORK.map((item) => {
  const media = PROJECT_MEDIA[item.id] || {
    image: "/b1.jpg",
    href: "/services",
    width: 1200,
    height: 800,
  };
  return {
    id: item.id,
    image: media.image,
    width: media.width,
    height: media.height,
    name: item.title,
    category: item.category,
    href: media.href,
  };
});

export default function Projects() {
  const ref = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const [idx, setIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;

      setDist(
        Math.max(
          0,
          track.current.scrollWidth - window.innerWidth
        )
      );
    };

    measure();

    const observer = new ResizeObserver(measure);

    if (track.current) observer.observe(track.current);

    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setIdx(
      Math.min(
        projects.length - 1,
        Math.floor(value * projects.length)
      )
    );
  });

  const x = useTransform(
    scrollYProgress,
    [0.04, 0.96],
    [0, -dist]
  );

  return (
    <section
      id="projects"
      ref={ref}
      className="relative h-[350vh] bg-[#F6F4EF] text-[#171717] max-w-7xl mx-auto"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">

        {/* Heading */}

        <div className="px-5 md:px-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C87543]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C87543]">
              Selected work / 2026
            </span>
          </div>

          <h2 className="text-5xl font-semibold tracking-[-0.065em] sm:text-6xl md:text-7xl">
            Selected{" "}
            <span className="font-serif font-normal  text-[#C87543]">
              projects.
            </span>
          </h2>
        </div>

        {/* Horizontal Gallery */}

        <motion.div
          ref={track}
          style={{ x }}
          className="mt-8 flex w-max gap-5 px-5 md:mt-12 md:gap-8 md:px-10"
        >
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`w-[82vw] shrink-0 sm:w-[65vw] md:w-[42vw] lg:w-[36vw] ${
                i % 2 ? "md:translate-y-8" : ""
              }`}
            >
              {/* Project Image */}

              <Link
                to={project.href}
                aria-label={`Explore ${project.name}`}
                className="group relative block h-[43svh] overflow-hidden bg-[#E8E5DE] sm:h-[48svh]"
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.category}`}
                  width={project.width}
                  height={project.height}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-[#F6F4EF] text-[#171717] transition-all duration-300 group-hover:bg-[#C87543] group-hover:text-white">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              {/* Project Information */}

              <div className="flex items-center justify-between gap-4 border-b border-[#171717]/15 py-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold tracking-tight sm:text-xl">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#89857E] sm:text-xs">
                    {project.category}
                  </p>
                </div>

                <Link
                  to={project.href}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-[#171717]/20 px-4 py-2.5 text-xs font-medium transition-all duration-300 hover:border-[#C87543] hover:bg-[#C87543] hover:text-white sm:px-5"
                >
                  Explore
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </motion.div>

        {/* Scroll Progress */}

        <div className="absolute inset-x-5 bottom-7 flex items-center gap-4 md:inset-x-10">
          <span className="font-serif text-lg italic text-[#C87543]">
            {String(idx + 1).padStart(2, "0")}
          </span>

          <div className="h-px flex-1 bg-[#171717]/15">
            <motion.div
              style={{ scaleX: scrollYProgress }}
              className="h-full origin-left bg-[#C87543]"
            />
          </div>

          <span className="font-mono text-xs text-[#89857E]">
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}

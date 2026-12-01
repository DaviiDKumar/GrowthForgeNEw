
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "jaipur-moorti",
    image: "/moorti.jpg",
    width: 1200,
    height: 800,
    name: "Jaipur Moorti",
    category: "Heritage Storefront · Brand & Web",
    href: "/services/high-converting-websites",
  },
  {
    id: "code-lab",
    image: "/codelab.jpg",
    width: 1200,
    height: 800,
    name: "Code Lab",
    category: "EdTech Platform · UI/UX & Web",
    href: "/services/ui-ux-design",
  },
  {
    id: "coinbridge-ctc",
    image: "/coin.jpg",
    width: 1200,
    height: 800,
    name: "CoinBridge CTC",
    category: "Fintech Portal · Dashboard UI",
    href: "/services/ui-ux-design",
  },
  {
    id: "data-tech-service",
    image: "/datatech.jpg",
    width: 1200,
    height: 800,
    name: "Data Tech Service",
    category: "IT Services · Conversion Website",
    href: "/services/conversion-optimisation",
  },
  {
    id: "csv-studio",
    image: "/excelstudio.jpg",
    width: 1200,
    height: 800,
    name: "CSV Studio",
    category: "SaaS Workspace · Product UI",
    href: "/services/high-converting-websites",
  },
  {
    id: "technodata-services",
    image: "/techno.jpg",
    width: 1200,
    height: 800,
    name: "TechnoData Services",
    category: "Enterprise Services · Website",
    href: "/services/high-converting-websites",
  },
  {
    id: "archive-of-souls",
    image: "/valentine.jpg",
    width: 1200,
    height: 800,
    name: "Archive Of Souls",
    category: "Interactive Experience · Web",
    href: "/services/ui-ux-design",
  },
  {
    id: "always-beyond-time",
    image: "/valentine2.jpg",
    width: 1200,
    height: 800,
    name: "Always Beyond Time",
    category: "Interactive Storytelling · UI/UX",
    href: "/services/ui-ux-design",
  },
  {
    id: "digital-wedding-invitation",
    image: "/wedding.jpg",
    width: 1200,
    height: 800,
    name: "Digital Wedding Invitation",
    category: "Custom Microsite · Event",
    href: "/services/high-converting-websites",
  },
  {
    id: "galaxy-gym",
    image: "/gym.jpg",
    width: 1200,
    height: 800,
    name: "Galaxy Gym",
    category: "Local Business · Website",
    href: "/services/high-converting-websites",
  },
];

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
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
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
    const progress = Math.max(0, Math.min(1, (value - 0.04) / 0.92));
    setIdx(Math.min(projects.length - 1, Math.floor(progress * projects.length)));
  });

  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -dist]);
  const progress = useTransform(scrollYProgress, [0.04, 0.96], [0, 1]);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative h-[350vh] bg-[#F6F4EF] text-[#171717]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="px-5 md:px-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="md:shrink-0">
              <div className="mb-3 flex items-center gap-3 md:mb-4">
                <span className="h-px w-8 shrink-0 bg-[#C87543]" />
                <span className="whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#C87543]">
                  Selected work / 2026
                </span>
              </div>

              <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold leading-[0.94] tracking-[-0.055em] text-[#171717]">
                Selected{" "}
                <span className="font-serif font-normal text-[#C87543]">
                  Webprojects.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-[1.65] text-[#55534E] sm:text-[15px] md:max-w-xs md:pb-1 lg:max-w-md">
              Custom websites, UI/UX systems, and conversion-focused builds
              crafted to clarify offers and earn immediate trust.
            </p>
          </div>
        </div>

        <motion.div
          ref={track}
          style={{ x }}
          className="mt-6 flex w-max gap-5 px-5 md:mt-9 md:gap-8 md:px-10"
        >
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`w-[86vw] shrink-0 sm:w-[72vw] md:w-[58vw] lg:w-[48vw] ${i % 2 ? "md:translate-y-8" : ""
                }`}
            >
              <div className="group rounded-[24px] border border-[#171717]/10 bg-[#FCFBF8] p-2.5 transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#C87543]/40 hover:shadow-[0_14px_32px_-16px_rgba(23,23,23,0.14)] sm:p-3">
                <Link
                  to={project.href}
                  aria-label={`Explore ${project.name}`}
                  className="relative block h-[41svh] w-full overflow-hidden rounded-[18px] border border-[#171717]/[0.06] bg-[#EFEEE9] sm:h-[46svh] sm:rounded-[20px]"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.category}`}
                    width={project.width}
                    height={project.height}
                    loading={i < 2 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <span className="absolute right-3.5 top-3.5 flex size-9 items-center justify-center rounded-full border border-[#171717]/10 bg-[#F6F4EF]/95 text-[#171717] transition-colors duration-300 group-hover:border-[#C87543] group-hover:bg-[#C87543] group-hover:text-white sm:size-10">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>

                <div className="flex items-center justify-between gap-4 px-2 pb-1.5 pt-4 sm:px-2.5 sm:pb-2 sm:pt-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold tracking-tight text-[#171717] sm:text-xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 truncate text-[10px] uppercase tracking-[0.12em] text-[#66645F] sm:text-xs">
                      {project.category}
                    </p>
                  </div>

                  <Link
                    to={project.href}
                    className="flex shrink-0 items-center gap-2 rounded-full border border-[#171717]/18 bg-[#F6F4EF]/70 px-4 py-2 text-xs font-medium text-[#171717] transition-colors duration-300 hover:border-[#C87543] hover:bg-[#C87543] hover:text-white sm:px-5 sm:py-2.5"
                  >
                    Explore
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </motion.div>

        <div className="absolute inset-x-5 bottom-7 flex items-center gap-4 md:inset-x-10">
          <span className="font-serif text-lg italic text-[#C87543]">
            {String(idx + 1).padStart(2, "0")}
          </span>

          <div className="h-px flex-1 bg-[#171717]/15">
            <motion.div
              style={{ scaleX: progress }}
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

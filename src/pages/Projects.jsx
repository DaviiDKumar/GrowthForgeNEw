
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
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C87543]" />
            <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[#C87543]">
              Selected work / 2026
            </span>
          </div>

          <h2 className="text-5xl font-display font-semibold tracking-[-0.065em] sm:text-6xl md:text-7xl">
            Selected{" "}
            <span className="font-serif font-normal text-[#C87543]">
              projects.
            </span>
          </h2>
        </div>

        <motion.div
          ref={track}
          style={{ x }}
          className="mt-8 flex w-max gap-5 px-5 md:mt-12 md:gap-8 md:px-10"
        >
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`w-[86vw] shrink-0 sm:w-[72vw] md:w-[58vw] lg:w-[48vw] ${i % 2 ? "md:translate-y-8" : ""
                }`}
            >

              <Link
                to={project.href}
                aria-label={`Explore ${project.name}`}
                className="group relative block h-[43svh] w-full overflow-hidden sm:h-[48svh]"
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.category}`}
                  width={project.width}
                  height={project.height}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-[#F6F4EF] text-[#171717] transition-all duration-300 group-hover:bg-[#C87543] group-hover:text-white">
                  <ArrowUpRight size={19} />
                </span>
              </Link>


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

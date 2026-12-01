import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES_DATA } from "../data/services";

const EASE = [0.22, 1, 0.36, 1];

/* Each column reveals its parts in sequence: hairline, number, title, copy. */
const column = {
  hidden: {},
  show: (i) => ({
    transition: { delayChildren: i * 0.12, staggerChildren: 0.09 },
  }),
};
const rise = {
  hidden: { y: "105%" },
  show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
};
const fade = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const draw = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1, ease: EASE } },
};

/** True on devices that can really hover (mouse, trackpad). */
function useCanHover() {
  const [can, setCan] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    const update = () => setCan(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return can;
}

function ServiceItem({ service, index, hovered, setHovered, canHover, reduce }) {
  const ref = useRef(null);

  // On touch devices there is no hover, so the item crossing the middle
  // of the screen takes the "active" state instead.
  const centered = useInView(ref, { margin: "-42% 0px -42% 0px" });
  const active = canHover ? hovered === index : centered;
  const dimmed = canHover && hovered !== null && hovered !== index;
  const t = { duration: reduce ? 0 : 0.5, ease: EASE };

  return (
    <motion.li
      ref={ref}
      custom={index}
      variants={column}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="list-none"
    >
      <Link
        to={service.href}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(index)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(null)}
        onFocus={() => setHovered(index)}
        onBlur={() => setHovered(null)}
        className={`group relative flex h-full flex-col outline-none transition-opacity duration-500 ${
          dimmed ? "opacity-40" : "opacity-100"
        }`}
      >
        {/* Hairline: draws in on scroll, then fills with terracotta */}
        <span className="relative block h-px w-full">
          <motion.span
            variants={draw}
            className="absolute inset-0 origin-left bg-[var(--gb-border)]"
          />
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-left bg-[#C87543]"
            initial={false}
            animate={{ scaleX: active ? 1 : 0 }}
            transition={t}
          />
        </span>

        {/* Number */}
        <span className="mt-8 block overflow-hidden">
          <motion.span
            variants={rise}
            className={`block font-serif text-6xl leading-none tracking-[-0.06em] transition-colors duration-500 sm:text-7xl ${
              active ? "text-[#C87543]/55" : "text-[#D9E3DF]"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </motion.span>
        </span>

        {/* Title */}
        <div className="mt-10 flex items-start justify-between gap-3">
          <span className="block overflow-hidden">
            <motion.h3
              variants={rise}
              className={`font-serif text-[23px] font-normal uppercase leading-[1.15] tracking-[-0.045em] transition-colors duration-300 sm:text-2xl ${
                active ? "text-[#C87543]" : "text-[var(--gb-ink)]"
              }`}
            >
              {service.title}
            </motion.h3>
          </span>

          <motion.span
            aria-hidden="true"
            className="mt-1 shrink-0 text-[#C87543]"
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              x: active ? 0 : -6,
              y: active ? 0 : 6,
            }}
            transition={t}
          >
            <ArrowUpRight className="size-4" />
          </motion.span>
        </div>

        {/* Description */}
        <motion.p
          variants={fade}
          className={`mt-7 max-w-[280px] font-sans text-[15px] font-light leading-[1.75] transition-colors duration-300 ${
            active ? "text-[#8B7567]" : "text-[#718092]"
          }`}
        >
          {service.summary}
        </motion.p>

        {/* Reserved space so nothing shifts when this appears */}
        <span className="mt-8 block h-4 overflow-hidden">
          <motion.span
            aria-hidden="true"
            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C87543]"
            initial={false}
            animate={{ y: active ? "0%" : "120%" }}
            transition={t}
          >
            View service
          </motion.span>
        </span>
      </Link>
    </motion.li>
  );
}

export default function ServicesShowcase() {
  const services = SERVICES_DATA.slice(0, 3);
  const reduce = useReducedMotion();
  const canHover = useCanHover();
  const [hovered, setHovered] = useState(null);

  return (
    <section
      data-surface="light"
      className="border-t border-[var(--gb-border)] bg-[var(--gb-bg)] px-6 py-28 text-[var(--gb-ink)] sm:px-8 md:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-8"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.8 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
        >
          <motion.span
            variants={draw}
            className="h-[3px] w-16 origin-left bg-[#C87543]"
          />
          <motion.span
            variants={fade}
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.38em] text-[#315F59] sm:text-xs"
          >
            The Craftsmanship
          </motion.span>
        </motion.div>

        {/* Three services */}
        <ul className="mx-auto mt-24 grid max-w-6xl grid-cols-1 gap-x-12 gap-y-14 sm:mt-28 sm:grid-cols-3 sm:gap-x-10 lg:gap-x-16">
          {services.map((service, index) => (
            <ServiceItem
              key={service.key}
              service={service}
              index={index}
              hovered={hovered}
              setHovered={setHovered}
              canHover={canHover}
              reduce={reduce}
            />
          ))}
        </ul>

        {/* Bottom link */}
        <div className="relative mt-24 flex justify-end pt-7">
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-[var(--gb-border)]"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          <Link
            to="/services"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gb-ink)] outline-none transition-colors duration-300 hover:text-[#C87543] focus-visible:text-[#C87543]"
          >
            <span className="relative">
              Explore all capabilities
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#C87543] transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            </span>
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Transition() {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(e) {
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: x * 0.25, y: y * 0.25 });
  }

  return (
    <section className="relative bg-white overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[120px]" />
      <div className="max-w-6xl mx-auto px-6 py-40 lg:py-56 text-center relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <span className="font-mono text-sm font-medium uppercase tracking-[0.35em] text-accent">
            Now What?
          </span>
          <h2 className="mt-8 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] text-slate-900">
            Every Problem
            <br />
            Has A <span className="text-accent">Better Solution.</span>
          </h2>
          <p className="mt-10 max-w-3xl mx-auto text-xl leading-9 text-slate-500">
            Instead of wasting more money, changing agencies, or hoping
            things improve, build a digital presence that actually works.
          </p>

          {/* magnetic CTA */}
          <div className="mt-14 flex justify-center">
            <motion.div
              ref={btnRef}
              onMouseMove={handleMove}
              onMouseLeave={() => setOffset({ x: 0, y: 0 })}
              animate={{ x: offset.x, y: offset.y }}
              transition={{ type: "spring", stiffness: 150, damping: 12 }}
            >
              <Link
                to="/contactus"
                className="group inline-flex items-center gap-3 rounded-xl bg-accent hover:bg-accent-dark px-9 py-5 text-lg font-semibold text-white transition-colors"
              >
                Start With A Free Audit
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
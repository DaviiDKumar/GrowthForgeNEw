import React from "react";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section className="bg-[#0a0a0a] text-white py-24 px-6 font-sans selection:bg-[#0356C9] overflow-hidden">
      <div className="max-w-6xl mx-auto relative">

        {/* --- BACKGROUND SCAN LINE --- */}
        <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#0356C9]/30 to-transparent -translate-x-10 hidden md:block" />

        {/* --- HEADER: TECHNICAL SPEC --- */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-[#0356C9]"></div>
            <span className="text-[10px] font-mono tracking-[0.4em] text-[#0356C9] uppercase">ABOUT US</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
            WHO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">
              WE ARE.
            </span>
          </h1>

          <div className="mt-8 grid md:grid-cols-8">
            <p className="md:col-span-5 text-gray-500 text-sm leading-relaxed font-medium uppercase tracking-tight border-l border-[#0356C9] pl-6">
              A high-performance hybrid agency specialized in <span className="text-[#0356C9]">Digital Architecture</span> and <span className="text-[#0356C9]">Market Scaling</span>.

              We engineer custom-coded websites from the ground up and deploy aggressive Meta Ad systems to ensure your brand doesn't just exist—it dominates. From React pixels to ROI-driven campaigns, we forge the path to scale.
            
          </p>
        </div>
      </div>

      {/* --- THE GRID: STEELED BLUEPRINT --- */}
      <div className="grid md:grid-cols-3 border border-white/5 bg-white/[0.01]">

        {[
  {
    id: "01",
    tag: "IDENTITY",
    title: "ABOUT US",
    desc: "GrowthForge is a specialized unit focused on the intersection of high-end code and aggressive market scaling. We build the engines that drive digital dominance."
  },
  {
    id: "02",
    tag: "PROTOCOL",
    title: "HOW WE WORK",
    desc: "We follow a surgical deployment cycle: Audit, Engineer, and Scale. We replace standard templates with custom React architecture and data-backed Meta ad systems."
  },
  {
    id: "03",
    tag: "ADVANTAGE",
    title: "WHY US",
    desc: "Most agencies stop at design. We bridge the gap between technical web performance and measurable revenue. We don't just ship code; we ship ROI."
  }
].map((item, i) => (
          <div key={i} className="p-10 border-b md:border-b-0 md:border-r border-white/5 relative group overflow-hidden">
            {/* Animated Hover Background */}
            <div className="absolute inset-0 bg-[#0356C9]/0 group-hover:bg-[#0356C9]/5 transition-colors duration-500" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <span className="text-[10px] font-mono text-[#0356C9]">{item.id} {item.tag}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-[#0356C9] transition-colors" />
              </div>
              <h3 className="text-2xl font-black tracking-tighter uppercase mb-4">{item.title}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed uppercase tracking-widest font-bold">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

     

    </div>
    </section >
  );
};

export default AboutUs;
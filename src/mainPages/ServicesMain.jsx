import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiZap, FiActivity } from "react-icons/fi";

const services = [
  {
    id: "01",
    title: "Web Engineering",
    price: "₹4,499",
    tagline: "High-Performance Systems",
    desc: "We build digital infrastructure that loads in milliseconds. No templates. No bloat. Just pure React performance tailored for your business growth.",
    tags: ["Next.js 15", "SEO Optimized", "Responsive"]
  },
  {
    id: "02",
    title: "Meta Deployment",
    price: "₹4,500/mo",
    tagline: "Customer Acquisition",
    desc: "Data-driven advertising that actually converts. We manage your Facebook and Instagram spend to ensure a steady stream of new leads.",
    tags: ["ROI Focused", "A/B Testing", "Lead Gen"]
  }
];

const EliteServices = () => {
  return (
    <section className="bg-[#0a0a0a] py-32 px-6 lg:px-20 font-sans text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER: MINIMAL & EXPENSIVE --- */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-32 gap-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-[1px] bg-[#0356C9]"></div>
              <span className="iceland text-xs tracking-[0.6em] text-[#0356C9] uppercase">Growth_Forge.2026</span>
            </div>
            <h2 className="alegreya-sc text-6xl md:text-[120px] font-bold tracking-tighter leading-[0.8] uppercase">
              The <span className="text-gray-800 italic">Core</span> <br /> 
              Expertise.
            </h2>
          </div>
          <div className="lg:w-1/3 border-l border-white/10 pl-10">
            <p className="iceland text-lg text-gray-500 uppercase leading-tight mb-6">
              Precision engineering for <br /> local business scaling.
            </p>
            <div className="flex items-center gap-3 text-[#0356C9]">
                <FiZap className="animate-pulse" />
                <span className="iceland text-xs font-bold tracking-widest uppercase">System: Operational</span>
            </div>
          </div>
        </div>

        {/* --- SERVICE BLOCKS: NO BOXES, JUST LAYERS --- */}
        <div className="flex flex-col">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative border-t border-white/10 py-20 flex flex-col lg:flex-row gap-16 items-start transition-all duration-700 hover:bg-white/[0.02] cursor-pointer"
            >
              {/* Left Side: Number & Category */}
              <div className="flex items-center gap-10 lg:w-1/4">
                <span className="passero-one text-8xl text-gray-900 group-hover:text-[#0356C9] transition-colors duration-700">
                  {service.id}
                </span>
                <div className="h-20 w-[1px] bg-white/10 group-hover:bg-[#0356C9] transition-colors duration-700"></div>
              </div>

              {/* Center: Hero Typography & Description */}
              <div className="flex-1">
                <span className="iceland text-xs text-[#0356C9] tracking-[0.4em] uppercase mb-4 block">{service.tagline}</span>
                <h3 className="alegreya-sc text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-8 group-hover:translate-x-4 transition-transform duration-700">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mb-10 group-hover:text-white transition-colors">
                  {service.desc}
                </p>
                <div className="flex flex-wrap gap-4">
                    {service.tags.map((tag, i) => (
                        <span key={i} className="px-4 py-1.5 border border-white/10 rounded-full iceland text-[10px] tracking-widest uppercase text-gray-500 group-hover:border-[#0356C9] group-hover:text-white">
                            {tag}
                        </span>
                    ))}
                </div>
              </div>

              {/* Right Side: Pricing & Action */}
              <div className="lg:w-1/4 flex flex-col items-start lg:items-end h-full justify-between gap-10">
                <div className="text-right">
                    <span className="iceland text-[10px] text-gray-600 block mb-1 uppercase tracking-widest">Base Investment</span>
                    <span className="passero-one text-5xl md:text-6xl text-white group-hover:text-[#0356C9] transition-colors">
                        {service.price}
                    </span>
                </div>
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#0356C9] group-hover:border-[#0356C9] transition-all duration-500">
                    <FiArrowUpRight size={32} className="text-gray-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- FOOTER: MINIMALIST TRUST --- */}
        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-6">
                <FiActivity className="text-[#0356C9]" />
                <span className="iceland text-[10px] tracking-[0.6em] text-gray-700 uppercase">
                    GrowthForge // 26.9124° N, 75.7873° E
                </span>
            </div>
            <p className="iceland text-xs text-gray-500 tracking-widest uppercase">
                Bridging the gap between code & revenue.
            </p>
        </div>

      </div>
    </section>
  );
};

export default EliteServices;
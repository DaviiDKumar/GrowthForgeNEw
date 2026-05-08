import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "01",
    title: "Web Systems",
    slug: "Engineered Architecture",
    description: "High-performance React infrastructure. We replace templates with custom-coded logic for ultimate speed.",
    img: "/Wd.jpg",
    link: "/services/website",
  },
  {
    id: "02",
    title: "Visual Logic",
    slug: "Brand Engineering",
    description: "Surgical graphic systems and UI assets. We craft the visual DNA that makes market leaders dominate.",
    img: "/Gd.jpg",
    link: "/services/graphic-design",
  },
  {
    id: "03",
    title: "Meta Growth",
    slug: "Ad Deployment",
    description: "Aggressive market scaling via data-backed Meta protocols. Turning technical performance into revenue.",
    img: "/Dma.jpg",
    link: "/services/ads-marketing",
  },
];

const ArchitectServices = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section className="bg-white text-slate-900 py-24 md:py-32 px-6 md:px-16 font-sans overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* --- SECTION HEADER --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24 md:mb-40">
          <div className="md:col-span-8">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-blue-600"></span>
              <span className="text-[10px] font-mono font-black tracking-[0.5em] text-blue-600 uppercase">
                Service_Manifesto.2026
              </span>
            </div>
            <h2 className="text-6xl md:text-[140px] font-black tracking-[-0.06em] leading-[0.8] uppercase">
              The <span className="italic text-blue-600">Core</span> <br /> 
              Expertise.
            </h2>
          </div>
          <div className="md:col-span-4 flex items-end">
            <p className="text-sm md:text-base text-slate-400 font-medium uppercase tracking-tight leading-relaxed border-l-2 border-slate-100 pl-6">
              We bridge the gap between <br />
              <span className="text-slate-900">Technical Performance</span> <br />
              and <span className="text-slate-900">Market Dominance</span>.
            </p>
          </div>
        </div>

        {/* --- INTERACTIVE SERVICE LIST --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Text List */}
          <div className="lg:col-span-7 flex flex-col">
            {services.map((service, index) => (
              <Link
                key={service.id}
                to={service.link}
                onMouseEnter={() => setHoveredIndex(index)}
                className="group relative border-b border-slate-100 py-10 md:py-14 flex items-center justify-between transition-all duration-500"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-4">
                    <span className={`text-xs font-mono font-bold transition-colors duration-500 ${hoveredIndex === index ? 'text-blue-600' : 'text-slate-300'}`}>
                      [{service.id}]
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                      // {service.slug}
                    </span>
                  </div>
                  <h3 className={`text-4xl md:text-7xl font-black uppercase tracking-tighter transition-all duration-500 ${hoveredIndex === index ? 'text-slate-900 translate-x-4' : 'text-slate-200 group-hover:text-slate-400'}`}>
                    {service.title}
                  </h3>
                </div>

                <div className={`hidden md:block w-32 h-[2px] transition-all duration-700 ${hoveredIndex === index ? 'bg-blue-600 w-48' : 'bg-transparent'}`} />
              </Link>
            ))}
          </div>

          {/* Right Side: High-End Dynamic Preview */}
          <div className="lg:col-span-5 sticky top-32 hidden lg:block">
            <div className="relative aspect-[4/5] bg-slate-100 rounded-3xl overflow-hidden shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredIndex}
                  initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={services[hoveredIndex].img}
                    alt="Preview"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                  {/* Subtle Tech Overlay */}
                  <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply" />
                  <div className="absolute bottom-10 left-10 text-white z-20">
                    <p className="text-[10px] font-mono tracking-widest uppercase bg-black/80 px-4 py-2 mb-2 inline-block">
                      {services[hoveredIndex].slug}
                    </p>
                    <h4 className="text-2xl font-black uppercase tracking-tighter">
                      Protocol.Initialized
                    </h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            <p className="mt-8 text-slate-400 text-xs font-bold uppercase tracking-[0.2em] leading-relaxed max-w-sm">
              {services[hoveredIndex].description}
            </p>
          </div>
        </div>

        {/* --- MOBILE FALLBACK DESCRIPTION --- */}
        <div className="lg:hidden mt-12 p-8 bg-slate-50 rounded-2xl border border-slate-100">
             <p className="text-slate-500 text-sm font-bold uppercase tracking-widest leading-relaxed">
                {services[hoveredIndex].description}
             </p>
        </div>

      </div>
    </section>
  );
};

export default ArchitectServices;
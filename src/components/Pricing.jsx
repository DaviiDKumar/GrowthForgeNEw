import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const Pricing = () => {
  const tiers = [
    { id: "SYS-01", tag: "WEB", title: "Landing Page", price: "₹1,499", detail: "Vite + Tailwind" },
    { id: "SYS-02", tag: "WEB", title: "Business Site", price: "₹4,499", detail: "Next.js + SEO" },
    { id: "SYS-03", tag: "WEB", title: "E-comm Store", price: "₹9,999", detail: "Payment Stack" },
    { id: "SYS-04", tag: "ADS", title: "Meta Setup", price: "₹4,500/mo", detail: "Pixel & CAPI" },
    { id: "SYS-05", tag: "ADS", title: "Ad Mgmt", price: "₹7,500/mo", detail: "Optimization" },
    { id: "SYS-06", tag: "ADS", title: "Growth Funnel", price: "₹12,000/mo", detail: "Lead Gen" },
  ];

  return (
    <section className="bg-white py-12 px-6 lg:px-20 font-sans text-black min-h-screen flex flex-col justify-center">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* --- COMPACT HEADER --- */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-[2px] bg-[#0356C9]"></div>
            <span className="iceland text-[10px] tracking-[0.3em] text-[#0356C9] uppercase font-bold">Standard_Rates</span>
          </div>
          <h2 className="alegreya-sc text-3xl md:text-5xl tracking-tight uppercase leading-none font-bold">
            Service <span className="text-slate-500">Tier</span> <span className="text-[#0356C9]">Architecture.</span>
          </h2>
        </div>

        {/* --- COMPACT CARD GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative p-6 rounded-[1.5rem] bg-white border border-slate-400/10 cursor-pointer min-h-[220px] flex flex-col justify-between overflow-hidden transition-all duration-500 shadow-md hover:shadow-xl"
            >
              
              {/* TOP: TAGS (Smaller) */}
              <div className="flex justify-between items-start relative z-20">
                <div className="flex flex-col">
                    <span className="iceland text-[9px] text-[#0356C9] tracking-widest group-hover:text-white/80">{tier.id}</span>
                    <span className="iceland text-[7px] text-slate-400 uppercase tracking-widest group-hover:text-white/50">{tier.tag}</span>
                </div>
                <div className="w-8 h-8 rounded-full border border-slate-100 bg-slate-50 flex items-center justify-center group-hover:bg-white transition-all duration-500">
                  <FiArrowUpRight className="text-slate-400 group-hover:text-[#0356C9]" size={14} />
                </div>
              </div>

              {/* MIDDLE: TITLES (Scalable text) */}
              <div className="my-2 relative z-20">
                <h3 className="alegreya-sc text-xl md:text-2xl font-bold uppercase tracking-tight text-black group-hover:text-white transition-all duration-500">
                  {tier.title}
                </h3>
                <p className="iceland text-[9px] text-slate-500 tracking-widest group-hover:text-white/70 transition-all duration-500">
                    {tier.detail}
                </p>
              </div>

              {/* BOTTOM: PRICE (Reduced size) */}
              <div className="flex flex-col border-t border-slate-50 pt-4 relative z-20 group-hover:border-white/10 transition-colors duration-500">
                <div className="flex items-baseline gap-1">
                    <span className="passero-one text-3xl text-black group-hover:text-white transition-colors">
                        {tier.price}
                    </span>
                    <span className="iceland text-[9px] text-slate-400 group-hover:text-white/60 font-bold uppercase">Inr</span>
                </div>
              </div>

              {/* BLUE HOVER LAYER */}
              <div className="absolute inset-0 bg-[#0356C9] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1] z-10"></div>
            </motion.div>
          ))}
        </div>

        {/* --- FOOTER: MINIMAL --- */}
        <div className="mt-10 text-center">
            <button className="group relative overflow-hidden px-8 py-3 rounded-xl bg-white border border-slate-300 hover:border-[#0356C9] transition-all duration-500 cursor-pointer shadow-sm active:scale-95">
                <span className="alegreya-sc relative z-20 text-sm font-bold uppercase group-hover:text-[#0356C9] transition-colors">
                    Custom Setup
                </span>
                <div className="absolute inset-0 bg-slate-50 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-10"></div>
            </button>
        </div>

      </div>
    </section>
  );
};

export default Pricing;
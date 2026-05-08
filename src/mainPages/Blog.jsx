import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiSearch, FiArrowRight, FiCommand, FiActivity } from "react-icons/fi";

const articles = [
  { id: "LOG-01", tag: "ENGINEERING", title: "The Death of Website Templates", desc: "Why high-growth brands are moving to custom-coded React infrastructures in 2026.", date: "08.MAY" },
  { id: "LOG-02", tag: "GROWTH", title: "Meta Ads: The 20K Lead Protocol", desc: "How we scaled a local Jaipur business using AI-driven audience expansion.", date: "05.MAY" },
  { id: "LOG-03", tag: "DESIGN", title: "The Psychology of Luxury UX", desc: "Why minimalist white-space designs convert 40% better than flashy animations.", date: "02.MAY" },
  { id: "LOG-04", tag: "SYSTEMS", title: "Next.js 15 Performance Review", desc: "A technical deep-dive into server components and speed optimization.", date: "28.APR" },
  { id: "LOG-05", tag: "MARKETING", title: "Lead Generation vs. Brand Awareness", desc: "The cold truth about where you should spend your first ₹50,000.", date: "25.APR" },
  { id: "LOG-06", tag: "LOCAL", title: "Dominating the Bhopal Market", desc: "A blueprint for local service providers to capture the digital sector.", date: "20.APR" },
  { id: "LOG-07", tag: "REVENUE", title: "E-commerce Conversion Secrets", desc: "How to fix your checkout flow and stop losing sales at the finish line.", date: "15.APR" },
  { id: "LOG-08", tag: "AUTOMATION", title: "Automated Lead Funnels", desc: "Turning your website into a 24/7 sales machine with zero manual work.", date: "10.APR" },
  { id: "LOG-09", tag: "TECH", title: "The Rise of Edge Computing", desc: "Why site speed is now a legal requirement for Google SEO rankings.", date: "05.APR" },
  { id: "LOG-10", tag: "AGENCY", title: "2026 Strategy Roadmap", desc: "What every business owner needs to know about the upcoming digital shift.", date: "01.APR" },
];

const IndustryBlog = () => {
  return (
    <section className="bg-white py-24 md:py-40 px-6 lg:px-20 font-sans text-black selection:bg-blue-100">
      <div className="max-w-[1600px] mx-auto">
        
        {/* --- 1. HERO HEADER --- */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-32 border-b-2 border-black pb-16 gap-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-blue-600"></span>
              <span className="iceland text-xs tracking-[0.5em] text-blue-600 uppercase font-black">Growth_Forge.Editorial</span>
            </div>
            <h2 className="alegreya-sc text-7xl md:text-[140px] font-black uppercase tracking-tighter leading-[0.8] mb-0">
              The <span className="text-gray-200">Growth</span> <br /> 
              <span className="italic">Logs.</span>
            </h2>
          </div>
          <div className="lg:w-1/4 text-right">
            <p className="iceland text-sm text-gray-400 uppercase tracking-widest leading-relaxed mb-8">
              Technical insights on scaling <br /> digital infrastructure and <br /> market authority.
            </p>
            <div className="relative group">
                <input type="text" placeholder="Search_Archive" className="w-full bg-gray-50 border-none px-6 py-4 rounded-xl iceland uppercase tracking-widest text-xs focus:ring-2 ring-blue-600 outline-none transition-all" />
                <FiSearch className="absolute right-4 top-4 text-gray-300 group-hover:text-blue-600" />
            </div>
          </div>
        </div>

        {/* --- 2. THE BIG FEATURE (Article 01) --- */}
        <motion.div 
            whileHover={{ y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40 cursor-pointer group"
        >
          <div className="lg:col-span-8 overflow-hidden rounded-[3rem] bg-gray-100 aspect-[16/8]">
             <img src="/blog-hero.jpg" alt="Featured" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
          </div>
          <div className="lg:col-span-4 flex flex-col justify-center">
            <span className="iceland text-blue-600 font-black tracking-widest uppercase mb-4">Featured_Deep_Dive</span>
            <h3 className="alegreya-sc text-5xl md:text-7xl font-bold uppercase tracking-tight leading-none mb-8 group-hover:text-blue-600 transition-colors">
              {articles[0].title}
            </h3>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              {articles[0].desc}
            </p>
            <div className="flex items-center gap-6">
                <button className="passero-one text-2xl flex items-center gap-3">
                    Read Protocol <FiArrowUpRight />
                </button>
                <span className="iceland text-gray-300 text-sm tracking-widest">[{articles[0].id}]</span>
            </div>
          </div>
        </motion.div>

        {/* --- 3. THE ARCHIVE GRID (Articles 02-10) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-12 border-t border-gray-100 pt-24">
          {articles.slice(1).map((post, idx) => (
            <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer border-b border-gray-50 pb-12 flex flex-col justify-between h-full"
            >
                <div>
                    <div className="flex justify-between items-start mb-8">
                        <span className="iceland text-xs text-blue-600 font-black tracking-widest border border-blue-100 px-4 py-1 rounded-full">{post.tag}</span>
                        <span className="iceland text-xs text-gray-300 font-bold">{post.date}</span>
                    </div>
                    <h4 className="alegreya-sc text-3xl md:text-4xl font-bold uppercase tracking-tight leading-none mb-4 group-hover:text-blue-600 transition-colors duration-500">
                        {post.title}
                    </h4>
                    <p className="iceland text-xs text-gray-400 uppercase tracking-wider mb-8 leading-relaxed line-clamp-2">
                        {post.desc}
                    </p>
                </div>
                <div className="flex justify-between items-center">
                    <span className="iceland text-[10px] text-gray-300 tracking-widest uppercase">{post.id}</span>
                    <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-500">
                        <FiArrowUpRight size={20} className="text-gray-200 group-hover:text-white transition-colors" />
                    </div>
                </div>
            </motion.div>
          ))}
        </div>

        {/* --- 4. THE EXPLORE FOOTER --- */}
        <div className="mt-40 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-gray-50 rounded-[4rem] p-12 md:p-24 border border-gray-100">
          <div className="lg:col-span-8">
            <h2 className="alegreya-sc text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8">
                Ready to <span className="text-blue-600">Scale</span> Your Own Project?
            </h2>
            <div className="flex flex-wrap gap-8">
                <LinkItem title="Our Services" link="/services" />
                <LinkItem title="Pricing Models" link="/pricing" />
                <LinkItem title="Success Stories" link="/projects" />
                <LinkItem title="Contact Strategy" link="/contact" />
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end gap-6">
             <div className="w-24 h-24 rounded-full border-2 border-dashed border-blue-600 flex items-center justify-center animate-spin-slow">
                <FiActivity size={32} className="text-blue-600" />
             </div>
             <p className="iceland text-[10px] text-gray-400 tracking-[0.5em] text-center lg:text-right uppercase">
                Initialization Status: Complete <br />
                Location: Jaipur // Port_8080
             </p>
          </div>
        </div>

      </div>
    </section>
  );
};

const LinkItem = ({ title, link }) => (
    <a href={link} className="group flex items-center gap-2 iceland text-sm font-bold tracking-widest uppercase text-gray-400 hover:text-blue-600 transition-colors">
        <FiCommand size={14} className="group-hover:rotate-45 transition-transform" />
        {title}
    </a>
);

export default IndustryBlog;
import React, { useRef, useEffect, useState } from "react";
import { FiTrendingUp, FiCheckCircle, FiArrowUpRight, FiArrowRight } from "react-icons/fi";

// Note: Ensure p1 through p7 are in your /public folder or imported correctly
const Projects = () => {
    const scrollRef = useRef(null);
    const posRef = useRef(0);
    const animationRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);
    const speed = 0.8; // Smooth agency-grade scroll speed

    // Marquee Animation Logic
    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;
        const totalWidth = container.scrollWidth / 2;
        const step = () => {
            if (!isPaused) {
                posRef.current += speed;
                if (posRef.current >= totalWidth) posRef.current = 0;
                container.scrollLeft = posRef.current;
            }
            animationRef.current = requestAnimationFrame(step);
        };
        animationRef.current = requestAnimationFrame(step);
        return () => cancelAnimationFrame(animationRef.current);
    }, [isPaused]);

    // Agency Performance Metrics
    const adResults = [
        { label: "Total Ad Spend Managed", value: "₹2L+", color: "text-[#0356C9]" },
        { label: "Leads Generated", value: "20K+", color: "text-black" },
        { label: "Optimized Efficiency", value: "₹10", sub: "CPL", color: "text-[#0356C9]" },
    ];

    return (
        <section className="bg-white py-32 px-6 lg:px-20 overflow-hidden text-black selection:bg-[#0356C9] selection:text-white font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* --- HEADER --- */}
                <div className="mb-24">
                    <motion_placeholder> {/* If using framer-motion, wrap in motion.div */}
                        <div className="flex items-center gap-3 mb-8">
                            <span className="text-[10px] font-black tracking-[0.6em] text-[#0356C9] uppercase">Proof of Concept</span>
                        </div>

                        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] mb-12">
                            Case <br /> <span className="text-gray-200">Studies.</span>
                        </h1>

                        <div className="grid md:grid-cols-12">
                            <p className="md:col-span-6 text-gray-500 text-lg leading-relaxed font-medium">
                                We don't just ship code; we deliver market dominance. Explore our deployments across <span className="text-black underline underline-offset-4 decoration-[#0356C9]/30">Full-Stack Architecture</span> and <span className="text-black underline underline-offset-4 decoration-[#0356C9]/30">Performance Marketing</span>.
                            </p>
                        </div>
                    </motion_placeholder>
                </div>

                {/* --- CATEGORY LABEL 01: WEB INFRASTRUCTURE --- */}
                <div className="flex items-end justify-between mb-8 border-b border-gray-100 pb-4">
                    <h2 className="text-xl font-black   text-black alegreya-sc ">01. Digital Infrastructure</h2>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Vite / Next.js / MongoDB / Node.js</span>
                </div>

                {/* --- WEB PROJECT MARQUEE --- */}
                <div className="relative mb-32">
                    <div
                        ref={scrollRef}
                        className="w-full flex gap-6 cursor-pointer overflow-hidden py-4"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {/* Concatenating images for seamless loop */}
                        {[1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6, 7].map((num, idx) => (
                            <div key={idx} className="relative flex-shrink-0 w-[450px] aspect-[16/10] bg-gray-50 rounded-[2.5rem] overflow-hidden border border-gray-100 hover:border-[#0356C9]/30 transition-all duration-700 group shadow-sm hover:shadow-2xl hover:shadow-blue-500/5">
                                <img 
                                    src={`/p${num}.jpg`} 
                                    alt={`Deployment ${num}`} 
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000" 
                                />
                                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl border border-gray-100 shadow-xl opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0 flex items-center gap-3">
                                    <span className="text-[10px] font-black uppercase tracking-tighter text-[#0356C9]">Launch Project</span>
                                    <FiArrowUpRight className="text-[#0356C9]" />
                                </div>
                                <div className="absolute top-6 right-6 bg-black/10 backdrop-blur-sm text-[8px] font-mono text-white px-2 py-1 rounded">
                                    REF_00{num}_{idx}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- CATEGORY LABEL 02: PERFORMANCE LAB --- */}
                <div className="flex items-end justify-between mb-12 border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-black  text-black alegreya-sc ">02. Performance Lab</h2>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Meta Ads / Lead Gen / Growth</span>
                </div>

                {/* --- PERFORMANCE METRICS GRID --- */}
                <div className="grid lg:grid-cols-3 gap-6 mb-20">
                    {adResults.map((res, i) => (
                        <div key={i} className="p-12 bg-gray-50 rounded-[3rem] border border-gray-100 flex flex-col justify-center items-start group hover:bg-[#0356C9] transition-all duration-700">
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-6 group-hover:text-white/60 transition-colors">
                                {res.label}
                            </span>
                            <span className={`text-7xl font-black tracking-tighter ${res.color} group-hover:text-white transition-colors`}>
                                {res.value} 
                                {res.sub && <span className="text-2xl ml-2 opacity-50">{res.sub}</span>}
                            </span>
                        </div>
                    ))}
                </div>

                {/* --- WHY IT WORKS: AGENCY STRATEGY --- */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="p-12 bg-white border border-gray-100 rounded-[3rem] hover:border-[#0356C9]/20 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-blue-500/5">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-10">
                            <FiCheckCircle className="text-2xl text-[#0356C9]" />
                        </div>
                        <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter text-black">Custom Engine</h3>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">
                            No page builders. No bloat. We build custom-coded React & Next.js systems designed for 99th percentile performance scores.
                        </p>
                    </div>

                    <div className="p-12 bg-white border border-gray-100 rounded-[3rem] hover:border-[#0356C9]/20 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-blue-500/5">
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-10">
                            <FiTrendingUp className="text-2xl text-[#0356C9]" />
                        </div>
                        <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter text-black">Ad-Ready Ops</h3>
                        <p className="text-gray-500 text-sm leading-relaxed font-medium">
                            Infrastructure engineered to handle 20k+ monthly leads without breaking a sweat. Scales instantly with your Meta spend.
                        </p>
                    </div>

                    <div className="p-12 bg-[#0356C9] rounded-[3rem] flex flex-col justify-between group cursor-pointer overflow-hidden relative shadow-2xl shadow-blue-500/30">
                        <h3 className="text-3xl font-black uppercase text-white leading-[0.9] tracking-tighter relative z-10">
                            Ready to <br /> Scale your <br /> Business?
                        </h3>
                        <div className="flex justify-end mt-12 relative z-10">
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#0356C9] group-hover:scale-110 transition-transform duration-500">
                                <FiArrowRight size={32} />
                            </div>
                        </div>
                        {/* Subtle background flair */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Projects;
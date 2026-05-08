import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import p1 from "/p1.jpg";
import p2 from "/p2.jpg";
import p3 from "/p3.jpg";
import p4 from "/p4.jpg";
import p5 from "/p5.jpg";
import p6 from "/p6.jpg";
import p7 from "/p7.jpg";

const Projects = () => {
    const images = [p1, p2, p3, p4, p5, p6,p7];
    const scrollRef = useRef(null);
    const posRef = useRef(0);
    const animationRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);
    const speed = 1;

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

    const projectSpecs = [
        {
            id: "01",
            tag: "ARCHITECTURE",
            title: "CUSTOM BUILT",
            desc: "We skip the templates. Every project is engineered with custom React components and Tailwind CSS for maximum performance and unique brand identity."
        },
        {
            id: "02",
            tag: "CONVERSION",
            title: "ROI DRIVEN",
            desc: "A beautiful site is useless if it doesn't sell. We integrate aggressive conversion tracking and optimized UI/UX to turn visitors into revenue."
        },
        {
            id: "03",
            tag: "SCALABILITY",
            title: "META READY",
            desc: "Our projects are built specifically to handle high-volume traffic from Meta Ad campaigns, ensuring your infrastructure never breaks during a scale-up."
        }
    ];

    return (
        <section className="bg-[#0a0a0a] text-white py-24 px-6 font-sans selection:bg-[#0356C9] overflow-hidden">
            <div className="max-w-6xl mx-auto relative">
                
                {/* --- BACKGROUND SCAN LINE --- */}
                <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#0356C9]/30 to-transparent -translate-x-10 hidden md:block" />

                {/* --- HEADER: TECHNICAL SPEC --- */}
                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-[#0356C9]"></div>
                        <span className="text-[10px] font-mono tracking-[0.4em] text-[#0356C9] uppercase">PORTFOLIO.LOG</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
                        WHAT <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">
                            WE HAVE DONE.
                        </span>
                    </h1>

                    <div className="mt-8 grid md:grid-cols-8">
                        <p className="md:col-span-5 text-gray-500 text-sm leading-relaxed font-medium uppercase tracking-tight border-l border-[#0356C9] pl-6">
                            Showcasing a selection of high-performance <span className="text-[#0356C9]">Digital Deployments</span>. 
                            From custom-coded architecture to high-ROI ad campaigns, we deliver results that define market leadership.
                        </p>
                    </div>
                </div>

                {/* --- THE MOVING MARQUEE (Integrated) --- */}
                <div className="relative mb-20 group border border-white/5 bg-white/[0.01]">
                    <div
                        ref={scrollRef}
                        className="w-full flex gap-4 cursor-pointer overflow-hidden py-6"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        {images.concat(images).map((img, idx) => (
                            <div
                                key={idx}
                                className="relative flex-shrink-0 w-[400px] md:w-[550px] aspect-video overflow-hidden border border-white/5 grayscale hover:grayscale-0 transition-all duration-700"
                            >
                                <img
                                    src={img}
                                    alt={`Project ${idx}`}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute bottom-0 left-0 bg-[#0356C9] text-[8px] font-mono px-2 py-1">
                                    DATA_REF_{idx + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                 


                {/* --- THE GRID: STEELED BLUEPRINT (Exactly like AboutUs) --- */}
                <div className="grid md:grid-cols-3 border border-white/5 bg-white/[0.01] mt-10 md:mt-20">
                    {projectSpecs.map((item, i) => (
                        <div key={i} className="p-10 border-b md:border-b-0 md:border-r border-white/5 relative group overflow-hidden">
                            <div className="absolute inset-0 bg-[#0356C9]/0 group-hover:bg-[#0356C9]/5 transition-colors duration-500" />
                            <div className="relative z-10">
                               
                                <p className="text-[11px] text-gray-500 leading-relaxed uppercase tracking-widest font-bold">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* --- FINAL ACTION --- */}
               
            </div>
        </section>
    );
};

export default Projects;
import React, { useState, useEffect } from 'react';
import { FiArrowRight, FiArrowLeft, FiTrendingUp } from "react-icons/fi";
import { Link } from "react-router-dom";

const initialCards = [
    { id: 1, image: '/L!.jpg', label: "Interface", ghost: "REACT" },
    { id: 2, image: '/Img2.jpg', label: "Paid Ads", ghost: "META" },
    { id: 3, image: '/Img1.jpg', label: "Systems", ghost: "CODE" },
    { id: 4, image: '/Img4.jpg', label: "Lead Gen", ghost: "GROWTH" },
    { id: 5, image: '/Img5.jpg', label: "Commerce", ghost: "SCALE" },
];

const Hero = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsLoaded(true), 100);
    }, []);

    const next = () => setActiveIndex((prev) => (prev + 1) % initialCards.length);
    const prev = () => setActiveIndex((prev) => (prev - 1 + initialCards.length) % initialCards.length);

    return (
        <section className="relative min-h-screen w-full bg-white overflow-hidden flex flex-col pt-20 px-6 lg:px-20">

            {/* 1. LAYERED MOTION TYPOGRAPHY */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden pt-20">
                <h1 className={`text-[30vw] font-black text-black/[0.03] leading-none transition-all duration-1000 ease-in-out ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-40 opacity-0'}`}>
                    {initialCards[activeIndex].ghost}
                </h1>
            </div>

            <div className="relative z-10 grid lg:grid-cols-12 gap-10 flex-1 items-center">

                {/* 2. THE EDITORIAL BLOCK */}
           <div className="lg:col-span-5 flex flex-col justify-center py-10">
                    <div className="flex items-center gap-4 mb-8 opacity-60 cursor-default">
                        <div className="w-10 h-[1px] bg-black"></div>
                        <span className="text-[10px] font-black tracking-[0.6em] uppercase"> Agency</span>
                    </div>

                    <h2 className="text-6xl md:text-8xl lg:text-[9rem] font-black leading-[0.8] tracking-tighter text-black mb-10 cursor-default">
                        SCALE <br />
                        <span className="text-[#0356C9] outline-text cursor-pointer"> WITHOUT LIMITS</span>
                    </h2>

                    <div className="max-w-md space-y-10">
                        <p className="text-xl text-black/50 font-light leading-relaxed cursor-default">
                            We engineer high-performance web architecture and enterprise-grade Meta ad campaigns designed to scale revenue for ambitious brands.
                        </p>

                        <div className="flex items-center gap-8">
                            <Link
                                to="/contactus"
                                className="relative group px-10 py-5 bg-black text-white text-xs font-bold tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 flex items-center gap-4 cursor-pointer"
                            >
                                {/* The Sliding Background Layer */}
                                <span className="absolute inset-0 w-0 bg-[#0356C9] transition-all duration-500 ease-out group-hover:w-full"></span>

                                {/* The Content (Needs relative and z-10 to stay above the sliding background) */}
                                <span className="relative z-10 flex items-center gap-4 transition-colors duration-500">
                                    Book Consultation <FiTrendingUp className="group-hover:rotate-12 transition-transform duration-300" />
                                </span>
                            </Link>
                            <Link to="/services" className="group flex items-center gap-2 text-[10px] font-black tracking-widest uppercase cursor-pointer">
                                Our Capabilities
                                <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 3. THE ASYMMETRIC VISUAL ENGINE */}
                <div className="lg:col-span-7 relative h-full min-h-[500px] flex flex-col justify-center items-center">

                    <div className="relative w-full h-full flex items-center justify-center">
                        {initialCards.map((card, idx) => {
                            const isActive = idx === activeIndex;
                            const isPrev = idx === (activeIndex - 1 + initialCards.length) % initialCards.length;
                            const isNext = idx === (activeIndex + 1) % initialCards.length;

                            return (
                                <div
                                    key={card.id}
                                    className={`absolute transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${isActive
                                        ? 'z-20 opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0'
                                        : isPrev
                                            ? 'z-10 opacity-40 -translate-x-32 translate-y-10 -rotate-12 scale-75 blur-sm'
                                            : isNext
                                                ? 'z-10 opacity-40 translate-x-32 -translate-y-10 rotate-12 scale-75 blur-sm'
                                                : 'opacity-0 scale-50'
                                        }`}
                                >
                                    {/* Entire card container is now a pointer */}
                                    <div
                                        className="relative group cursor-pointer"
                                        onClick={isActive ? null : (idx === (activeIndex + 1) % initialCards.length ? next : prev)}
                                    >
                                        <div className="w-[280px] md:w-[420px] aspect-[4/5] bg-white p-3 shadow-[40px_60px_100px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden">
                                            <img src={card.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Work" />
                                        </div>

                                        {/* Floating Tag */}
                                        <div className={`absolute -bottom-6 -left-6 bg-[#0356C9] text-white px-6 py-4 transition-all duration-700 delay-300 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                                            <p className="text-[10px] font-bold tracking-widest uppercase">{card.label}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* 4. NAVIGATION CONTROLS */}
                    <div className="absolute bottom-4 flex items-center gap-16">
                        <button onClick={prev} className="group flex items-center gap-4 outline-none cursor-pointer">
                            <div className="w-10 h-px bg-black/20 group-hover:bg-[#0356C9] group-hover:w-16 transition-all duration-500"></div>
                            <span className="text-[10px] font-black tracking-widest uppercase group-hover:text-[#0356C9]">Prev</span>
                        </button>

                        <div className="text-[10px] font-mono opacity-30 cursor-default">
                            0{activeIndex + 1} / 0{initialCards.length}
                        </div>

                        <button onClick={next} className="group flex items-center gap-4 outline-none cursor-pointer">
                            <span className="text-[10px] font-black tracking-widest uppercase group-hover:text-[#0356C9]">Next</span>
                            <div className="w-10 h-px bg-black/20 group-hover:bg-[#0356C9] group-hover:w-16 transition-all duration-500"></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Corner Details */}
            <div className="absolute bottom-10 right-10 hidden xl:flex flex-col items-end opacity-20 cursor-default">
                <span className="text-[8px] font-bold tracking-[0.8em] uppercase mb-1">Growthforge v2.0</span>
                <span className="text-[8px] font-bold tracking-[0.8em] uppercase">Jaipur Hub // 2026</span>
            </div>

            <style jsx>{`
                .outline-text {
                    -webkit-text-stroke: 1px #0356C9;
                    color: transparent;
                }
                .outline-text:hover {
                    color: #0356C9;
                    transition: all 0.5s ease;
                }
            `}</style>
        </section>
    );
};

export default Hero;
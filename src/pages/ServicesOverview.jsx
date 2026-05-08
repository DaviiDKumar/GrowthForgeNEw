import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiLayers, FiTarget, FiActivity } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
    return (
        <section className="bg-white py-24 px-6 lg:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                
                {/* --- HEADER: BALANCED SPLIT --- */}
                <div className="grid lg:grid-cols-12 gap-10 mb-10 md:mb-25 items-end">
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-px bg-[#0356C9]"></div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#0356C9] font-sans">Our Expertise</span>
                        </div>
                        <h2 className=" alegreya-sc font-bold  text-6xl md:text-8xl   uppercase leading-[0.9] text-black font-sans">
                            Services <br /> 
                           WE <span className="text-[#0356C9]"> Provide.</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="  text-gray-500 leading-relaxed border-l-2 border-gray-100 pl-8">
                            We deliver high-performance digital solutions across the core areas of your business. 
                            Whether you're building from scratch or scaling to new heights — we're here to engineer your next big win.
                        </p>
                    </div>
                </div>

                {/* --- SERVICE GRID --- */}
                <div className="grid mt-3 md:mt-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    {/* [01] WEB DEVELOPMENT */}
                    <motion.div 
                        whileHover={{ y: -10 }}
                        className="bg-white rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[480px] border border-gray-100 transition-all duration-500 hover:bg-[#0356C9] group shadow-sm hover:shadow-2xl hover:shadow-blue-900/20"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-10">
                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-white/10 transition-colors border border-gray-100 group-hover:border-transparent">
                                    <FiLayers className="text-2xl text-[#0356C9] group-hover:text-white" />
                                </div>
                                <span className="text-[10px] font-black text-gray-200 uppercase tracking-widest group-hover:text-white/20">01</span>
                            </div>
                            
                            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-6 text-black group-hover:text-white font-sans">
                                Full-Stack <br /> Websites.
                            </h3>
                            <p className="text-sm font-medium leading-relaxed text-gray-400 group-hover:text-white/70">
                                Modern, fast, and scalable React & Next.js builds designed to handle complex business logic and high traffic.
                            </p>
                        </div>

                        <Link 
                            to="/services/website" 
                            style={{ fontFamily: "'Passero One', cursive" }}
                            className="mt-12 w-full py-5 bg-[#0356C9] text-white rounded-2xl flex items-center justify-center gap-3 text-lg tracking-wider group-hover:bg-white group-hover:text-[#0356C9] transition-all shadow-lg"
                        >
                            View Details <FiArrowUpRight size={20} />
                        </Link>
                    </motion.div>

                    {/* [02] META ADS */}
                    <motion.div 
                        whileHover={{ y: -10 }}
                        className="bg-white rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[480px] border border-gray-100 transition-all duration-500 hover:bg-[#0356C9] group shadow-sm hover:shadow-2xl hover:shadow-blue-900/20"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-10">
                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-white/10 transition-colors border border-gray-100 group-hover:border-transparent">
                                    <FiTarget className="text-2xl text-[#0356C9] group-hover:text-white" />
                                </div>
                                <span className="text-[10px] font-black text-gray-200 uppercase tracking-widest group-hover:text-white/20">02</span>
                            </div>
                            
                            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-6 text-black group-hover:text-white font-sans">
                                Meta Ad <br /> Campaigns.
                            </h3>
                            <p className="text-sm font-medium leading-relaxed text-gray-400 group-hover:text-white/70">
                                Targeted Facebook and Instagram advertising focused on generating high-quality leads and measurable ROI.
                            </p>
                        </div>

                        <Link 
                            to="/services/ads-marketing" 
                            style={{ fontFamily: "'Passero One', cursive" }}
                            className="mt-12 w-full py-5 bg-[#0356C9] text-white rounded-2xl flex items-center justify-center gap-3 text-lg tracking-wider group-hover:bg-white group-hover:text-[#0356C9] transition-all shadow-lg"
                        >
                            Get Started <FiArrowUpRight size={20} />
                        </Link>
                    </motion.div>

                    {/* [03] GROWTH PARTNER */}
                    <motion.div 
                        whileHover={{ y: -10 }}
                        className="bg-white rounded-[2.5rem] p-10 flex flex-col justify-between min-h-[480px] border border-gray-100 transition-all duration-500 hover:bg-[#0356C9] group shadow-sm hover:shadow-2xl hover:shadow-blue-900/20"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-10">
                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-white/10 transition-colors border border-gray-100 group-hover:border-transparent">
                                    <FiActivity className="text-2xl text-[#0356C9] group-hover:text-white" />
                                </div>
                                <span className="text-[10px] font-black text-gray-200 uppercase tracking-widest group-hover:text-white/20">03</span>
                            </div>
                            
                            <h3 className="text-3xl font-black uppercase tracking-tighter leading-none mb-6 text-black group-hover:text-white font-sans">
                                Strategic <br /> Partner.
                            </h3>
                            <p className="text-sm font-medium leading-relaxed text-gray-400 group-hover:text-white/70">
                                We act as your extended tech and marketing team, optimizing your operations and scaling your business profitably.
                            </p>
                        </div>

                        <Link 
                            to="/contactus" 
                            style={{ fontFamily: "'Passero One', cursive" }}
                            className="mt-12 w-full py-5 bg-[#0356C9] text-white rounded-2xl flex items-center justify-center gap-3 text-lg tracking-wider group-hover:bg-white group-hover:text-[#0356C9] transition-all shadow-lg"
                        >
                            Hire Us <FiArrowUpRight size={20} />
                        </Link>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ServicesOverview;
import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiLayers, FiTarget, FiActivity, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ServicesOverview = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <section className="bg-white py-32 px-6 lg:px-20 overflow-hidden text-black">
            <div className="max-w-7xl mx-auto">
                
                {/* --- HEADER: MINIMALIST POWER --- */}
                <div className="grid lg:grid-cols-12 gap-10 mb-24 items-start">
                    <div className="lg:col-span-8">
                        <motion.div 
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-[#0356C9]">Our Expertise</span>
                        </motion.div>
                        <h2 className="font-sans font-black text-5xl md:text-8xl uppercase leading-[0.85] tracking-tighter text-black">
                            Solutions <br /> 
                            WE <span className="text-[#0356C9]">FORGE.</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-4 lg:pt-12">
                        <p className="text-gray-500 text-lg leading-relaxed font-medium">
                            We don't just build websites; we engineer high-performance digital engines designed to scale your business profitably.
                        </p>
                    </div>
                </div>

                {/* --- BENTO GRID: LIGHT THEME --- */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-6"
                >
                    
                    {/* [01] MAIN BENTO: FULL-STACK */}
                    <motion.div 
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-8 bg-gray-50 rounded-[3rem] p-12 border border-gray-100 hover:border-[#0356C9]/30 transition-all duration-700 group relative overflow-hidden flex flex-col justify-between min-h-[550px]"
                    >
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-20">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                                    <FiLayers className="text-3xl text-[#0356C9]" />
                                </div>
                                <span className="text-sm font-bold text-gray-300 tracking-widest group-hover:text-[#0356C9] transition-colors">EST. 2026</span>
                            </div>
                            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none text-black">
                                Enterprise <br /> Full-Stack.
                            </h3>
                            <p className="text-gray-500 max-w-sm text-lg font-medium">
                                Scalable Next.js architectures built for speed, security, and complex business logic.
                            </p>
                        </div>
                        
                        <Link to="/services/website" className="relative z-10 mt-12 flex items-center gap-4 text-[#0356C9] font-bold group-hover:gap-6 transition-all uppercase text-sm tracking-widest">
                            Technical Specs <FiArrowRight />
                        </Link>
                    </motion.div>

                    {/* [02] SECONDARY: META ADS */}
                    <motion.div 
                        variants={itemVariants}
                        className="md:col-span-3 lg:col-span-4 bg-white rounded-[3rem] p-10 border border-gray-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-700 group flex flex-col justify-between"
                    >
                        <div>
                            <FiTarget className="text-4xl text-[#0356C9] mb-12" />
                            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-black">Growth <br /> Marketing.</h3>
                            <p className="text-sm text-gray-400 font-medium leading-relaxed">
                                ROI-driven Meta campaigns that turn clicks into consistent revenue.
                            </p>
                        </div>
                        <Link to="/services/ads-marketing" className="mt-8 text-[10px] font-black tracking-widest text-gray-300 group-hover:text-[#0356C9] transition-colors uppercase">
                            Case Studies
                        </Link>
                    </motion.div>

                    {/* [03] SECONDARY: GROWTH PARTNER */}
                    <motion.div 
                        variants={itemVariants}
                        className="md:col-span-3 lg:col-span-4 bg-white rounded-[3rem] p-10 border border-gray-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-700 group flex flex-col justify-between"
                    >
                        <div>
                            <FiActivity className="text-4xl text-[#0356C9] mb-12" />
                            <h3 className="text-2xl font-black uppercase tracking-tight mb-4 text-black">Strategic <br /> Engineering.</h3>
                            <p className="text-sm text-gray-400 font-medium leading-relaxed">
                                Optimizing workflows and automating scale for high-growth teams.
                            </p>
                        </div>
                        <Link to="/contactus" className="mt-8 text-[10px] font-black tracking-widest text-gray-300 group-hover:text-[#0356C9] transition-colors uppercase">
                            Consult Now
                        </Link>
                    </motion.div>

                    {/* [04] THE CTA BENTO */}
                    <motion.div 
                        variants={itemVariants}
                        className="md:col-span-6 lg:col-span-8 bg-[#0356C9] rounded-[3rem] p-12 flex items-center justify-between group cursor-pointer overflow-hidden relative shadow-2xl shadow-blue-500/20"
                    >
                        <div className="relative z-10">
                            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white leading-none">
                                Ready to <br /> Scale up?
                            </h3>
                        </div>
                        <Link to="/contactus" className="relative z-10 w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#0356C9] group-hover:scale-110 transition-all duration-500 shadow-xl">
                            <FiArrowUpRight size={48} />
                        </Link>
                        
                        {/* Decorative Pattern */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default ServicesOverview;
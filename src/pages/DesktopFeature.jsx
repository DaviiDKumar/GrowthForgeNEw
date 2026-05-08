import React from 'react';
import { motion } from 'framer-motion';

const FeatureSection = () => {
    // Parent container variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { 
            opacity: 1,
            transition: { 
                staggerChildren: 0.15, // Sequential entry for a "layered" feel
                delayChildren: 0.2
            }
        },
        exit: { 
            opacity: 0, 
            y: -20, 
            transition: { duration: 0.4 } 
        }
    };

    // Child element variants (The "sliding up" effect)
    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } // Custom cubic-bezier for premium feel
        }
    };

    // Line drawing animation
    const lineVariants = {
        hidden: { width: 0 },
        visible: { 
            width: "80px", 
            transition: { duration: 1, ease: "easeInOut", delay: 0.5 } 
        }
    };

    return (
        <section className="bg-[#ffffff] py-24 overflow-hidden flex flex-col selection:bg-[#0356C9] selection:text-white px-4">
            
            <motion.div 
                className='mx-auto bg-[#ffffff] text-center py-12 px-8 md:px-20 md:py-20 shadow-[0_50px_100px_-15px_rgba(0,0,0,0.15),0_20px_40px_-10px_rgba(0,0,0,0.1)] '
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: false, amount: 0.2 }} // Triggers earlier for better mobile response
                variants={containerVariants}
            >
                <div className="max-w-[1400px] w-full text-left">
                    {/* TOP LEFT HEADER AREA */}
                    <div className="mb-12 inline-block">
                        <motion.span 
                            variants={itemVariants}
                            className="text-[10px] font-black uppercase tracking-[0.5em] text-[#0061ea] block mb-2"
                        >
                            Why Choose Us 
                        </motion.span>
                        {/* THE UNDERLINE */}
                        <motion.div 
                            variants={lineVariants}
                            className="h-[2px] bg-[#0356C9]"
                        />
                    </div>

                    <div className="text-center md:text-left">
                        <motion.h2 
                            variants={itemVariants}
                            className="text-4xl passero-one lg:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-gray-900"
                        >
                            Get Everything you <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0061ea] to-gray-200">
                                Need.
                            </span>
                        </motion.h2>

                        <motion.h2 
                            variants={itemVariants}
                            className="text-4xl passero-one mt-10 lg:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-gray-900"
                        >
                            And <span className='line-through font-medium italic text-gray-400 opacity-60'>Nothing &nbsp;&nbsp;</span>  You <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0061ea] to-gray-200">
                                Don'T
                            </span>
                        </motion.h2>
                    </div>
                </div>
            </motion.div>

        </section>
    );
};

export default FeatureSection;
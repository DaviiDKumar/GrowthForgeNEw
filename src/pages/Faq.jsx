import { useState, useRef, useEffect } from 'react';

const faqData = [
    { 
        id: "01",
        tag: "CAPABILITIES",
        question: 'What services do you offer?',
        answer: 'We specialize in custom React development, brand identity engineering, and high-ROI Meta marketing. Every deployment is tailored to ensure your brand doesn’t just exist—it dominates.'
    },
    { 
        id: "02",
        tag: "TIMELINE",
        question: 'How long does a project take?',
        answer: 'Efficiency is baked into our protocol. Simple deployments take 3-5 days, while complex custom architecture is typically delivered within 2 weeks.'
    },
    { 
        id: "03",
        tag: "COMMERCE",
        question: 'What is your pricing structure?',
        answer: 'Our pricing is transparent and performance-focused. We offer fixed-price deployments for development and percentage-based models for ad scaling to maximize your ROI.'
    },
    { 
        id: "04",
        tag: "ASSETS",
        question: 'Do I own the work?',
        answer: 'Absolute ownership. All source code, design assets, and marketing data are fully transferred to you upon deployment. No hidden rights, no vendor lock-in.'
    },
    { 
        id: "05",
        tag: "ITERATION",
        question: 'Can I request revisions?',
        answer: 'Quality is a non-negotiable metric. We offer unlimited surgical revisions until the final output meets our high-performance standards.'
    },
    { 
        id: "06",
        tag: "INITIALIZE",
        question: 'How do I get started?',
        answer: 'Request a system audit via our terminal or email. We will analyze your goals and provide a strategic deployment roadmap within 24 hours.'
    },
];

const FAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [imageHeight, setImageHeight] = useState('auto');
    const faqContainerRef = useRef(null);

    useEffect(() => {
        const calculateHeight = () => {
            if (faqContainerRef.current && window.innerWidth >= 1024) {
                const height = faqContainerRef.current.clientHeight;
                setImageHeight(`${height}px`);
            } else {
                setImageHeight('300px'); // Fixed height for mobile/tablet
            }
        };

        calculateHeight();
        window.addEventListener('resize', calculateHeight);

        const observer = typeof ResizeObserver !== 'undefined' && faqContainerRef.current
            ? new ResizeObserver(calculateHeight)
            : null;
        if (observer && faqContainerRef.current) {
            observer.observe(faqContainerRef.current);
        }

        return () => {
            window.removeEventListener('resize', calculateHeight);
            observer?.disconnect();
        };
    }, [activeIndex]); 

    const toggleAccordion = (index) => {
        setActiveIndex(prevIndex => (prevIndex === index ? null : index));
    };

    return (
        <section className="bg-[#0a0a0a] text-white py-16 md:py-24 px-6 font-sans selection:bg-[#0356C9] overflow-hidden">
            <div className="max-w-6xl mx-auto relative">
                
                <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#0356C9]/30 to-transparent -translate-x-10 hidden md:block" />

                {/* --- HEADER --- */}
                <div className="mb-12 md:mb-20">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-[1px] w-12 bg-[#0356C9]"></div>
                        <span className="text-[10px] font-mono tracking-[0.4em] text-[#0356C9] uppercase">SYSTEM.QUERY_LOG</span>
                    </div>

                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
                        ANY <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">
                            QUESTIONS?
                        </span>
                    </h1>
                </div>

                <div className="w-full flex flex-col lg:flex-row items-stretch gap-10 lg:gap-20">
                    
                    {/* Image Panel - Visible on all screens now */}
                    <div 
                        className="w-full lg:w-[35%] lg:order-2 overflow-hidden relative grayscale transition-all duration-700 hover:grayscale-0 border border-white/5 order-1"
                        style={{ height: imageHeight }}
                    >
                        <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]"></div>
                        <div className="absolute top-4 left-4 z-10 text-[8px] font-mono bg-black/80 text-[#0356C9] px-2 py-1">FRAME_ID: FAQ_SYS_01</div>
                        
                        <img
                            src="/Faq2.jpg"
                            onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/800x1200/0a0a0a/0356C9?text=SYSTEM_STATUS"; }}
                            alt="Technical Documentation"
                            className="w-full h-full object-cover opacity-60 transition-opacity"
                        />
                    </div>

                    {/* FAQ Accordion */}
                    <div className="w-full lg:w-[65%] flex flex-col border-t border-white/5 order-2 lg:order-1" ref={faqContainerRef}>
                        {faqData.map((item, index) => {
                            const isOpen = activeIndex === index;
                            return (
                                <div key={index} className="w-full border-b border-white/5 relative group">
                                    <button
                                        className="flex cursor-pointer justify-between items-center text-left py-6 w-full group/btn"
                                        onClick={() => toggleAccordion(index)}
                                    >
                                        <div className="flex flex-col gap-1">
                                           
                                            <span className={`text-lg md:text-xl font-black uppercase tracking-tighter transition-colors duration-300 ${isOpen ? 'text-white' : 'text-gray-300 group-hover/btn:text-gray-300'}`}>
                                               {item.id}. &nbsp;{item.question}
                                            </span>
                                        </div>

                                        {/* --- ARROW ICON (Up/Down) --- */}
                                        <div className={`transition-transform duration-500 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                                            <svg 
                                                width="20" 
                                                height="20" 
                                                viewBox="0 0 24 24" 
                                                fill="none" 
                                                stroke="#ffffff" 
                                                strokeWidth="2.5" 
                                                strokeLinecap="square" 
                                                strokeLinejoin="inherit"
                                            >
                                                <path d="M6 9l6 6 6-6" />
                                            </svg>
                                        </div>
                                    </button>

                                    <div
                                        className={`grid transition-all duration-500 ease-in-out ${
                                            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="pb-8 pr-4 text-[11px] text-gray-400 font-bold leading-relaxed uppercase tracking-widest border-l border-[#0356C9] ml-1 pl-6">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 bg-[#0356C9]/0 group-hover:bg-[#0356C9]/5 -z-10 transition-colors duration-500" />
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default FAQSection;
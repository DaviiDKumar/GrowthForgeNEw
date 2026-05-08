import React from "react";

function AboutUsMain() {
    // Defines the data for the Core Strengths and Proven Track Record sections
    const coreValues = [
        { label: "Data-Driven", svg: "📈", detail: "Measure, Analyze, Grow" },
        { label: "Pixel Perfect", svg: "🎨", detail: "Flawless Front-End" },
        { label: "Agile Delivery", svg: "⚡", detail: "Fast, Iterative Builds" },
        { label: "Client-Centric", svg: "👑", detail: "Your Success, Our Focus" },
        { label: "Scalability", svg: "⚙️", detail: "Future-Proof Solutions" },
        { label: "Modern Stack", svg: "💻", detail: "Cutting-Edge Technology" },
        { label: "User Experience", svg: "🧠", detail: "Intuitive Design" },
        { label: "Transparent PRICING", svg: "💰", detail: "Clear Project Costs" }
    ];

    const stats = [
        { value: "4+", label: "Projects Delivered" },
        { value: "3", label: "Satisfied Clients" },
        { value: "100%", label: "Success Rate" },
        { value: "24/7", label: "Dedicated Support" }
    ];

    return (
        <>
            {/* --- 1. Hero Section (Unchanged) --- */}
            <section className="py-15 bg-white">
                <div className=" mx-auto px-4 sm:px-6 lg:px-12 lg:text-center">
                    <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-10 flex items-center md:justify-center">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 animate-pulse"></span>
                        OUR STORY
                    </p>
                    <h1 className="text-5xl navlogo md:text-6xl font-extrabold text-gray-900 mb-8 leading-snug">
                        Crafting <span className="text-blue-600">Digital Experiences</span>
                        <br />
                        That <span className="text-blue-600">Drive Real Growth</span>
                    </h1>
                    <p className="text-gray-600 text-xl md:text-2xl max-w-5xl mx-auto leading-relaxed mb-10">
                        We don't just build; we engineer **memorable, high-impact digital presences** tailored for conversion and long-term success. Our foundation is built on a blend of innovation, strategy, and relentless commitment to our partners.
                    </p>
                    <button className="bg-blue-600 text-white font-bold text-lg py-4 px-12 rounded-full shadow-lg hover:bg-blue-700 hover:shadow-xl transition transform hover:-translate-y-1 duration-300 tracking-wider">
                        Start Your Project Today &rarr;
                    </button>
                </div>
            </section>

            {/* --- 2. Founder Section (Unchanged) --- */}
            <section className="py-8 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 grid md:grid-cols-12 gap-16 items-center">
                    {/* Image Column */}
                    <div className="md:col-span-5 w-full relative h-96">
                        <img
                            src="/prof.jpg"
                            alt="Founder Story"
                            className="w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-white"
                        />
                        <div className="absolute inset-0 bg-black opacity-10 rounded-3xl"></div>
                    </div>

                    {/* Content Column */}
                    <div className="md:col-span-7 flex flex-col justify-center space-y-8">
                        <span className="text-sm font-semibold tracking-widest text-gray-500 uppercase">Leadership</span>
                        <h2 className="text-5xl iceland font-extrabold text-gray-900 leading-tight">
                            Meet the <span className="text-blue-600">Visionary</span>
                        </h2>
                        <p className="text-gray-700 text-xl leading-snug border-l-4 border-blue-600 pl-4 italic">
                            "Every challenge is an opportunity to innovate, and every client is treated as a strategic partner."
                        </p>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            Our founder started this journey over a decade ago, driven by a belief in making **world-class digital services accessible** to every business. Their expertise spans full-stack development, strategic design, and performance marketing, ensuring a hands-on, results-oriented approach to every challenge.
                        </p>
                        <div className="pt-4">
                            <p className="text-xl font-bold text-gray-800">Founder Name, CEO</p>
                            <p className="text-md text-blue-600">Web Strategy & Innovation Lead</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- 3. Mission & Vision Section (Unchanged) --- */}
            <section className="py-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                <div className="grid md:grid-cols-2 gap-12">
                    
                    {/* Mission Card */}
                    <div className="p-10 bg-white rounded-3xl shadow-2xl border-t-4 border-blue-600 space-y-6">
                        <div className="text-4xl text-blue-600 mb-4">🎯</div>
                        <h2 className="text-4xl font-extrabold text-gray-900 iceland">Our Mission</h2>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            We exist to empower businesses by delivering **aesthetically superb and measurable digital solutions**. Our projects are innovative, effective, and perfectly calibrated to achieve your unique objectives.
                        </p>
                        <ul className="list-none pt-4 space-y-3">
                            <li className="flex items-start text-gray-700"><span className="text-blue-600 text-lg mr-3">✓</span> Web Platforms that are fast, responsive, and visually striking.</li>
                            <li className="flex items-start text-gray-700"><span className="text-blue-600 text-lg mr-3">✓</span> **Brands that resonate** and leave lasting, positive impressions.</li>
                            <li className="flex items-start text-gray-700"><span className="text-blue-600 text-lg mr-3">✓</span> Marketing campaigns that convert traffic into loyal customers.</li>
                        </ul>
                    </div>

                    {/* Vision Card */}
                    <div className="p-10 bg-white rounded-3xl shadow-2xl border-t-4 border-blue-600 space-y-6">
                        <div className="text-4xl text-blue-600 mb-4">🔭</div>
                        <h2 className="text-4xl font-extrabold text-gray-900 iceland">Our Vision</h2>
                        <p className="text-gray-700 text-lg leading-relaxed">
                            We aim to be the **most trusted and forward-thinking digital partner**, transforming innovative ideas into market-leading digital realities that generate sustainable business growth.
                        </p>
                         <ul className="list-none pt-4 space-y-3">
                            <li className="flex items-start text-gray-700"><span className="text-blue-600 text-lg mr-3">✓</span> Innovative, trend-setting designs with **real-world impact**.</li>
                            <li className="flex items-start text-gray-700"><span className="text-blue-600 text-lg mr-3">✓</span> Seamless, intuitive functionality across all devices.</li>
                            <li className="flex items-start text-gray-700"><span className="text-blue-600 text-lg mr-3">✓</span> Optimized user experiences for high engagement and conversions.</li>
                        </ul>
                    </div>
                </div>
            </section>
            
            {/* --- 4. Core Strengths & Values Section (ULTRA-MODERN MAKEOVER) --- */}
            <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center bg-white">
                
                {/* Header with subtle separator */}
                <h2 className="text-8xl font-extrabold text-gray-900 iceland mb-4 tracking-tight">
                    Our <span className="text-blue-600 ">Core Strengths</span>
                </h2>
                <p className="text-xl text-gray-500 mb-16 max-w-3xl mx-auto">
                    The non-negotiable principles that drive our innovation and partnerships.
                </p>

                {/* --- Core Values Grid: Clean Cards with Hover Lift & Color Accent --- */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                    {coreValues.slice(0, 4).map((item, idx) => (
                        <div
                            key={idx}
                            // Clean white card, sharp shadow, subtle hover effect
                            className="group p-8 text-left bg-gray-50 rounded-2xl border border-gray-100 shadow-sm transition duration-300 transform hover:translate-y-[-4px] hover:shadow-lg hover:border-blue-300"
                        >
                            <div className="text-4xl mb-4 transition duration-300 group-hover:scale-105 transform">
                                {item.svg}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                {item.label}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {item.detail}
                            </p>
                        </div>
                    ))}
                     {coreValues.slice(4).map((item, idx) => (
                        <div
                            key={idx + 4}
                            // Clean white card, sharp shadow, subtle hover effect
                            className="group p-8 text-left bg-gray-50 rounded-2xl border border-gray-100 shadow-sm transition duration-300 transform hover:translate-y-[-4px] hover:shadow-lg hover:border-blue-300"
                        >
                            <div className="text-4xl mb-4 transition duration-300 group-hover:scale-105 transform">
                                {item.svg}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                {item.label}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {item.detail}
                            </p>
                        </div>
                    ))}
                </div>

                {/* --- Proven Track Record (Framer-Inspired Line Grid) --- */}
                <div className="mt-28">
                    <h3 className="text-4xl font-bold text-gray-900 mb-12 iceland">Proven Track Record</h3>
                    
                    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 border-t border-b border-gray-200 divide-x divide-gray-200">
                        
                        {stats.map((stat, index) => (
                            <div 
                                key={index} 
                                // Minimal padding, sharp vertical lines, and a high-impact hover
                                className="group relative py-12 px-6 bg-white transition duration-300 hover:bg-blue-50 text-center"
                            >
                                {/* The main statistic is large and uses the primary brand color */}
                                <h4 className="text-6xl font-extrabold text-blue-600 mb-1 transition duration-300 group-hover:text-blue-700">
                                    {stat.value}
                                </h4>
                                {/* Label is clear and tightly tracked */}
                                <p className="text-lg font-medium text-gray-700 tracking-wide uppercase">
                                    {stat.label}
                                </p>
                                {/* Subtle under-line accent on hover */}
                                <div className="absolute bottom-0 left-1/4 w-1/2 h-1 bg-transparent group-hover:bg-blue-400 transition-all duration-300"></div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>
            
            {/* --- 5. Call to Action Section (Unchanged) --- */}
            <section className="py-24 bg-blue-600 text-white text-center rounded-t-3xl shadow-inner mt-[-2rem]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
                   
                    <p className="text-xl max-w-3xl mx-auto mb-10 font-light">
                        Let's craft a tailored digital strategy that strengthens your brand, engages your audience, and delivers **measurable, sustainable results**.
                    </p>
                    <button className="bg-white iceland text-blue-600 font-bold text-lg py-4 px-12 rounded-full shadow-2xl hover:bg-gray-100 transition transform hover:scale-105 duration-300 tracking-wider">
                        Connect With Our Team &rarr;
                    </button>
                </div>
            </section>
        </>
    );
}

export default AboutUsMain;
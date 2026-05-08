import React, { useState, useEffect } from "react"; // ADDED useState and useEffect imports
import { FaArrowRight } from "react-icons/fa";
import { useInView } from "react-intersection-observer";

// --- START: Custom useIsMobile Hook (for conditional logic) ---
const useIsMobile = (breakpoint = 1260) => {
    // The previous code had `React.useState` and `React.useEffect` but they 
    // must be imported as named exports, as done above.
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            if (typeof window !== 'undefined') {
                setIsMobile(window.innerWidth < breakpoint);
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, [breakpoint]);

    return isMobile;
};
// --- END: Custom useIsMobile Hook ---


const Howwework = () => {

    const processSteps = [
        {
            id: 1,
            number: "01.",
            title: "Discovery & Planning",
            description: "We start by understanding your business, goals, and audience. Every detail is documented so there’s complete transparency before we begin."
        },
        {
            id: 2,
            number: "02.",
            title: "Design & Development",
            description: "We craft modern, responsive websites and visuals with clear updates at each stage, ensuring everything aligns with your expectations."
        },
        {
            id: 3,
            number: "03.",
            title: "Launch & Optimization",
            description: "Once approved, we launch your project smoothly and monitor performance, making adjustments to guarantee seamless results."
        },
        {
            id: 4,
            number: "04.",
            title: "Support & Growth",
            description: "Post-launch, we provide ongoing support, updates, and optimization. Every step is communicated clearly, helping your business grow reliably."
        },
    ];


    const ProcessCard = ({ number, title, description }) => {
        // Use custom hook to check if we are in the mobile layout
        const isMobileLayout = useIsMobile(1260);

        // useInView is called unconditionally, as per React rules
        const { ref, inView } = useInView({
            threshold: 0.2,
        });

        // 1. Base classes (always applied)
        const baseClasses = `group p-10 rounded-xl shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between h-full`;

        // 2. Desktop Hover Classes (defines default state and LG hover state)
        const desktopHoverClasses = `bg-blue-500 text-white shadow-blue-800 scale-100 
            lg:hover:bg-white lg:hover:shadow-xl lg:hover:shadow-blue-900 lg:hover:scale-[1.03]`;

        // 3. Mobile InView Classes (conditional overrides for small screens)
        // If it's a mobile layout AND the element is in view, we force the 'white' state.
        const mobileInViewClasses = isMobileLayout && inView
            ? `!bg-white !shadow-blue-800 !scale-[1.03]`
            : ``;

        // 4. Text Color Conditional Logic
        // The text color should be dark if it's mobile AND inView (textIsDark: true).
        // On desktop (where isMobileLayout is false), the hover classes handle the color change.
        const textIsDark = isMobileLayout && inView;


        return (
            <div
                ref={ref}
                className={`${baseClasses} ${desktopHoverClasses} ${mobileInViewClasses}`}
            >
                <div>
                    {/* Number: Uses conditional logic for mobile scroll, and group-hover for desktop */}
                    <p className={`text-4xl font-bold mb-10 navlinks transition-colors duration-300 
                        lg:group-hover:text-gray-900 ${textIsDark ? 'text-gray-900' : 'text-white'}`}>
                        {number}
                    </p>
                    {/* Title: Uses conditional logic for mobile scroll, and group-hover for desktop */}
                    <h3 className={`text-xl font-semibold mb-4 transition-colors duration-300 
                        lg:group-hover:text-gray-900 ${textIsDark ? 'text-gray-900' : 'text-white'}`}>
                        {title}
                    </h3>
                    {/* Description: Uses conditional logic for mobile scroll, and group-hover for desktop */}
                    <p className={`text-base transition-colors duration-300 
                        lg:group-hover:text-gray-600 ${textIsDark ? 'text-gray-600' : 'text-white/90'}`}>
                        {description}
                    </p>
                </div>
            </div>
        );
    };

    return (
        <div className="flex max-[1260px]:flex-col flex-row bg-blue-500 min-h-[100vh] text-white items-center">

            {/* Left Section */}
            <div className="w-2/5 max-[1260px]:w-full flex flex-col justify-center px-8 lg:px-16 py-12">
                <div className="flex flex-col border-l-4 mb-4 border-white/80 gap-5 lg:gap-8 justify-center pl-4">
                    
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85]">
                        HOW <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">
                            WE WORK.
                        </span>
                    </h1>

                </div>
                <p className="text-lg text-white/90 mt-4 mb-4 max-w-lg">
                    We take your project personally. From understanding your needs to delivering polished results, we focus on every detail to make sure your business grows the way you envision.
                </p>


                <button
                    className="group flex items-center gap-2 w-fit px-6 py-3 text-lg font-semibold text-blue-500 hover:bg-blue-600 hover:text-white hover:underline underline-offset-8 cursor-pointer bg-white rounded-full shadow-md transition-all duration-300"
                >
                    Get Started
                    <FaArrowRight className="text-xl transform transition-transform duration-300 group-hover:translate-x-1" />
                </button>
            </div>

            {/* Right Section */}
            <div className="w-3/5 max-[1260px]:w-full flex justify-center items-start px-8 lg:px-16 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
                    {processSteps.map((step) => (
                        <ProcessCard key={step.id} {...step} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Howwework;
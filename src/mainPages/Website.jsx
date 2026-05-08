import React, { useRef, useEffect, useState } from "react";
import PricingSection from "../components/PricingSection";

const Website = () => {
  const offerSectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // For smoothing
  const targetProgressRef = useRef(0);
  const animationRef = useRef(null);

  const projects = [
    {
      title: "E-Commerce Platform Redesign",
      imageUrl: "/p1.jpg",
      desc: "A headless e-commerce solution built with React and optimized for fast checkout and complex inventory management.",
      cta: "Live Preview"
    },
    {
      title: "AI-Powered Dashboard App",
      imageUrl: "/p2.jpg",
      desc: "Real-time data visualization and machine learning inference delivered through a clean, responsive single-page application.",
      cta: "See Case Study"
    },
    {
      title: "Bespoke SaaS Landing Page",
      imageUrl: "/p3.jpg",
      desc: "High-conversion marketing site featuring custom animations, sticky headers, and integrated lead generation forms.",
      cta: "Live Preview"
    },
    {
      title: "Global Booking System",
      imageUrl: "/p4.jpg",
      desc: "Scalable platform allowing users to book services worldwide, featuring multi-language support and international payment integration.",
      cta: "Live Preview"
    }
  ];

  // Handles both vertical (progress bar) and horizontal (dots) scroll logic
  const handleScroll = () => {
    // Vertical Scroll Progress Logic
    if (offerSectionRef.current) {
      const section = offerSectionRef.current;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      const maxScroll = sectionTop + sectionHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      let progress = 0;

      if (currentScroll >= sectionTop && currentScroll < maxScroll) {
        progress = ((currentScroll - sectionTop) / (maxScroll - sectionTop)) * 100;
      } else if (currentScroll >= maxScroll) {
        progress = 100;
      }

      targetProgressRef.current = Math.max(0, Math.min(100, progress));
    }

    // Horizontal Scroll Indicator (Dots) Logic - Mobile Only
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollLeft = container.scrollLeft;
      // Note: We need to check if the viewport width is small before adjusting logic
      if (window.innerWidth < 768) { // Assuming md: is 768px
        const cardWidth = container.children[0] ? container.children[0].offsetWidth + 24 : 0; // Card width + space-x-6 (24px)

        if (cardWidth > 0) {
          const newIndex = Math.round(scrollLeft / cardWidth);
          setActiveIndex(newIndex);
        }
      } else {
        // Reset active index on desktop
        setActiveIndex(0);
      }
    }
  };

  // Function to scroll to a specific card (when clicking a dot)
  const scrollToCard = (index) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      // This calculation relies on the w-11/12 and space-x-6 classes
      const cardWidth = container.children[0] ? container.children[0].offsetWidth + 24 : 0;

      container.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  // 🛑 Removed 'animate' from here and moved it into useEffect
  // const animate = () => { /* ... */ };


  useEffect(() => {
    // 🚀 FIX: Move the animate function inside useEffect
    const animate = () => {
      setScrollProgress(prev => {
        const diff = targetProgressRef.current - prev;
        const SMOOTHING_FACTOR = 0.04;

        if (Math.abs(diff) < 0.001) {
          return targetProgressRef.current;
        }

        return prev + diff * SMOOTHING_FACTOR;
      });
      animationRef.current = requestAnimationFrame(animate);
    };
    // --------------------------------------------------------

    window.addEventListener("scroll", handleScroll);

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }

    handleScroll();
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
      cancelAnimationFrame(animationRef.current);
    };
  }, []); // ✅ Dependency array is now empty and correct

  return (
    // Main background: bg-gray-200, Text: black/dark gray.
    <div className="bg-gray-200 text-black/80">

      {/* Hero Section */}
      <section className="px-6 md:px-12 pt-10 bg-white ">
        <p className="uppercase text-sm text-blue-700 font-semibold mb-10 tracking-widest">
          Web Development
        </p>
        <h1 className="navlogo hidden lg:block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-12 max-w-7xl leading-tight">
          {/* Line 1: 1 Word - Select */}
          <span className="text-blue-500 block mb-4">Select</span>

          {/* Line 2: 3 Words - The Perfect Plan */}
        
          <span className=" block mb-4">  <span className="text-blue-500  ">The Perfect </span>Plan</span>

          {/* Line 3: 5 Words - To Transform Your Business Today */}
          {/* Note: I'm not adding mb-4 here because it's the last line. */}
          <span className="text-blue-500 inline-block">To Transform Your </span>
          <span className="text-gray-900 inline-block">Business Today</span>
        </h1>


        <p className="text-gray-700 text-lg md:text-xl max-w-3xl">
          We create high-performance websites tailored to your business goals.
          From landing pages to full-scale platforms, our focus is on speed, security, and usability.
          Affordable website design packages crafted for Indian businesses.
          No hidden charges, just results.
        </p>
        
      </section>

      <PricingSection />

      {/* Projects Section */}
      <section ref={offerSectionRef} className="px-6 md:px-12 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">

          {/* Left Column: Sticky heading + description */}
          <div className="md:w-1/3 flex flex-col justify-start relative">
            <div className="sticky top-20">
              <h2 className="text-5xl md:text-6xl font-extrabold mb-6 navlogo leading-tight text-black">
                What We
              </h2>
              <h2 className="text-5xl md:text-6xl font-extrabold mb-6 navlogo leading-tight text-black">
                Have <span className="text-blue-500">Built</span>
              </h2>
              <p className="text-gray-700 text-lg md:text-xl">
                Check out some of our recent projects. We leverage modern technologies to solve real-world business challenges.
              </p>
            </div>
          </div>

          {/* Right Column: Indicator + Project Cards */}
          <div className="md:w-2/3 flex"> {/* Changed back to flex to align indicator/cards horizontally on desktop */}

            {/* Vertical Scroll Indicator Track - Visible on medium screens and up (md:block) */}
            <div className="w-[2px] bg-gray-200 mr-6 md:mr-10 relative flex-shrink-0 hidden md:block">
              <div
                className="w-full absolute top-0 left-0"
                style={{
                  height: `${scrollProgress}%`,
                  background: 'linear-gradient(to bottom, transparent, #3B82F6, transparent)',
                  boxShadow: '1px 1px 2px rgba(59, 130, 246, 1)',
                  borderRadius: '9999px',
                }}
              />
            </div>

            <div className="flex flex-col w-full"> {/* Container to stack cards and dots */}
              {/* Project Cards Container */}
              <div
                ref={scrollContainerRef}
                className="flex overflow-x-scroll md:overflow-x-visible flex-row md:flex-col space-x-6 md:space-x-0 space-y-0 md:space-y-12 w-full pb-4 scrollbar-hide"
              >
                {projects.map((item, i) => (
                  <div
                    key={i}
                    className="p-2 bg-white shadow-2xl transform transition hover:-translate-y-2 hover:scale-[1.01] relative flex-shrink-0 w-11/12 md:w-full"
                  >
                    {/* Image Tag */}
                    <img
                      src={item.imageUrl}
                      alt={`Preview of ${item.title}`}
                      className="w-full h-40 lg:h-100 object-cover mb-4 rounded-lg bg-white"
                    />

                    {/* Text content needs its own padding since the card itself is p-2 */}
                    <div className="px-4 py-2">
                      <h3 className="text-2xl lg:text-5xl md:text-4xl text-blue-500 font-semibold iceland mb-2">{item.title}</h3>

                      {/* Project Description */}
                      <p className="text-black/80 mb-4">{item.desc}</p>

                      {/* CTA Button */}
                      <button className="relative overflow-hidden group rounded-lg py-2 px-4 bg-blue-500 cursor-pointer text-white w-[150px] mb-3 lg:mb-0">
                        {/* Sliding overlay */}
                        <span className="absolute inset-0 bg-blue-900 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>

                        {/* Button content */}
                        <span className="relative text-xl flex items-center gap-2 justify-center group-hover:text-white transition-colors duration-300 iceland">
                          Live Perview
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Slider Indicator Dots (Mobile Only) */}
              <div className="flex justify-center mt-6 md:hidden">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToCard(index)}
                    className={`w-3 h-3 mx-1 rounded-full transition-colors duration-300 ${activeIndex === index ? 'bg-blue-600 scale-110' : 'bg-gray-400'
                      }`}
                    aria-label={`Go to project ${index + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Website;
import React, { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";


// inside your component

const BlogSection = () => {
    const blogPosts = [
        {
            title: "Your Website: Your 24/7 Salesperson",
            desc: "A slow or outdated site can lose clients. We build fast, responsive websites that attract attention, engage visitors, and convert them into paying customers—so your business works even while you sleep.",
            img: "/b1.jpg",
        },
        {
            title: "Design That Builds Trust",
            desc: "Your visuals speak before you do. Stunning graphics and branding create credibility, help you stand out from competitors, and make your audience remember you.",
            img: "/b4.jpg",
        },
        {
            title: "Ads That Actually Deliver",
            desc: "Wasting money on ads that don’t convert is costly. We craft data-driven campaigns that target the right audience, bringing real leads and measurable ROI for your business.",
            img: "/b3.jpg",
        },
        {
            title: "Why Partner With Us",
            desc: "We don’t just deliver projects—we drive results. Every website, graphic, or campaign is strategically designed to grow your audience, your leads, and ultimately your revenue.",
            img: "/b2.jpg",
        },
    ];

    const [current, setCurrent] = useState(0);
    const [cardsVisible, setCardsVisible] = useState(1);

    const updateLayout = () => {
        if (window.innerWidth >= 1024) {
            setCardsVisible(3);
        } else if (window.innerWidth >= 768) {
            setCardsVisible(2);
        } else {
            setCardsVisible(1);
        }
    };

    useEffect(() => {
        updateLayout();
        window.addEventListener("resize", updateLayout);
        return () => window.removeEventListener("resize", updateLayout);
    }, []);

    useEffect(() => {
        const maxIndex = Math.max(0, blogPosts.length - cardsVisible);
        if (current > maxIndex) {
            setCurrent(maxIndex);
        }
    }, [cardsVisible, current, blogPosts.length]);

    const prevSlide = () => {
        if (current > 0) setCurrent((prev) => prev - 1);
    };

    const nextSlide = () => {
        if (current < blogPosts.length - cardsVisible) setCurrent((prev) => prev + 1);
    };

    return (
        <section className="bg-white px-6 lg:px-16 py-12 lg:mt-10 mb-15 lg:mb-30">
            {/* Section Header */}
            <p className="text-blue-500 text-[0.75rem] font-semibold uppercase tracking-widest mb-4 md:mb-8  text-center lg:text-left">
                INSIGHTS & STRATEGY || Blogs
            </p>

           <h1 className="text-6xl md:text-6xl navlogo font-black tracking-tighter uppercase leading-[0.85] mb-12 text-slate-900">
                
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-blue-500 to-blue-200">
                   WHY YOUR BUSINESS NEEDS THIS
                </span> <br/>
                <br/>
                 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-800 via-blue-500 to-blue-200">
                  AND HOW WE MAKE IT WORK FOR YOU
                </span>
            </h1>
            {/* Navigation Buttons */}
            <div className="flex justify-end mb-4 gap-2">
                <button
                    onClick={prevSlide}
                    disabled={current === 0}
                    className={`p-2 rounded-full shadow transition ${current === 0
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-blue-500 text-white hover:bg-blue-700 cursor-pointer"
                        }`}
                >
                    <FaArrowLeft />
                </button>
                <button
                    onClick={nextSlide}
                    disabled={current >= blogPosts.length - cardsVisible}
                    className={`p-2 rounded-full shadow transition ${current >= blogPosts.length - cardsVisible
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-blue-500 text-white hover:bg-blue-700 cursor-pointer"
                        }`}
                >
                    <FaArrowRight />
                </button>
            </div>

            {/* Slider */}
            <div className="overflow-hidden">
                <div
                    className="flex transition-transform duration-500 ease-in-out gap-4"
                    style={{
                        transform: `translateX(calc(-${current} * (${100 / cardsVisible}% + ${16 / cardsVisible}px)))`,
                    }}
                >
                    {blogPosts.map((post, idx) => (
                        <div
                            key={idx}
                            className="flex-shrink-0"
                            style={{
                                width: `calc((100% - ${(cardsVisible - 1) * 16}px) / ${cardsVisible})`,
                                height: "30rem",
                            }}
                        >
                            <div className="relative group h-full rounded-xl overflow-hidden shadow-lg cursor-pointer">
                                {/* Background Image */}
                                <img
                                    src={post.img}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div
                                    className="absolute inset-0 bg-black/55 transition-colors duration-300 group-hover:bg-black/70 flex flex-col justify-center items-start p-6"
                                >
                                    <p className="text-sm text-gray-200 mb-4" style={{
                                        display: "-webkit-box",
                                        WebkitLineClamp: 3, // limits to 3 lines
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                    }}>{post.desc}</p>
                                </div>

                                {/* Title & Learn More */}
                                <div className="absolute bottom-6 left-6 z-10">
                                    <h3 className="text-xl lg:text-3xl font-bold iceland text-white mb-3 "
                                        style={{
                                            minHeight: "3rem", // adjust depending on line-height, e.g., 1.5rem * 2
                                            lineHeight: "1.5rem",
                                        }}>
                                        {post.title}
                                    </h3>

                                    <Link
                                        to="/contactus"
                                        className="relative inline-flex items-center px-4 py-2 font-bold text-lg rounded shadow overflow-hidden text-black bg-white group iceland"
                                    >
                                        {/* Overlay span that slides from right */}
                                        <span className="absolute inset-0 bg-blue-500 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>

                                        {/* Button content */}
                                        <span className="relative  underline underline-offset-8 flex items-center gap-2 group-hover:text-white transition-colors duration-300">
                                            Learn More

                                        </span>
                                    </Link>



                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Meta Ads Client",
      location: "India",
      text: "They've been managing our Meta Ads for over a year, and the biggest difference has been consistency. We're able to generate relevant leads on a regular basis without constantly having to worry about the campaigns.",
      tag: "Meta Ads • 1+ Year",
    },
    {
      id: 2,
      name: "Devraj",
      location: "Data Entry Dashboard",
      text: "They built a complete data-entry dashboard that made our workflow much easier to manage. From assigning work to tracking submissions and keeping everything organised, the system has made our daily operations much more efficient.",
      tag: "Dashboard Development",
    },
    {
      id: 3,
      name: "Lamoria Travels",
      location: "Chirawa, Rajasthan",
      text: "Crafted our visiting card and brochure with exceptional attention to detail. Both designs are elegant, professional, and visually appealing—perfectly reflecting our brand's identity.",
      tag: "Branding & Brochure",
    },
    {
      id: 4,
      name: "Shruti Bhardwaj",
      location: "RK Vyas Industries, Rajasthan",
      text: "Did an outstanding job creating our label. The design is sleek, sophisticated, and perfectly captures the essence of our brand. We couldn't be happier with the result!",
      tag: "Label Design",
    },
    {
      id: 5,
      name: "Ankit",
      location: "Hotel Booking Project",
      text: "The hotel booking website design was intuitive and user-friendly. They delivered a flawless interface that will significantly improve our conversion rates.",
      tag: "UI/UX Development",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextReview = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  const goToReview = (index) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const review = reviews[activeIndex];

  return (
    <section className="bg-[#F8FAFC] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">

        {/* ==================================================
            HEADER
        ================================================== */}

        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-gray-200 pb-8 md:mb-20 lg:flex-row lg:items-end">

          <div className="max-w-4xl">

            <div className="mb-5 flex items-center gap-4">
              <div className="h-px w-12 bg-blue-600" />

              <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-blue-800 md:text-[10px]">
                Testimonials
              </span>
            </div>

            <h2 className="passero-one text-6xl leading-[0.95] tracking-tighter text-[#1A1A1A] md:text-8xl lg:text-[100px]">
              What Our Clients
              <br />
              <span className="text-blue-800">
                Say About Us
              </span>
            </h2>

          </div>

          {/* Counter */}

          <div className="flex items-center gap-3 font-mono text-xs text-gray-400">

            <span className="text-blue-800">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <span>/</span>

            <span>
              {String(reviews.length).padStart(2, "0")}
            </span>

          </div>

        </div>


        {/* ==================================================
            TESTIMONIAL VIEWPORT
        ================================================== */}

        <div className="relative h-[500px] overflow-hidden sm:h-[440px] md:h-[360px] lg:h-[330px]">

          <AnimatePresence
            mode="wait"
            custom={direction}
          >

            <motion.div
              key={review.id}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction > 0 ? 100 : -100,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: direction > 0 ? -100 : 100,
              }}
              transition={{
                duration: 0.55,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-0 flex items-center"
            >

              <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-20">

                {/* ==================================================
                    QUOTE
                ================================================== */}

                <div className="relative lg:col-span-8">

                  {/* Decorative Quote */}

                  <span className="pointer-events-none absolute -left-5 -top-14 select-none font-serif text-[120px] leading-none text-blue-800/[0.04] md:-left-8 md:-top-20 md:text-[190px]">
                    “
                  </span>

                  <p className="alegreya-sc relative text-2xl leading-[1.35] tracking-tight text-[#353434] md:text-4xl md:leading-[1.25] lg:text-5xl">
                    "{review.text}"
                  </p>

                  {/* Verified Line */}

                  <div className="mt-8 flex items-center gap-4">

                    <div className="h-[2px] w-12 bg-blue-600" />

                    <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-blue-800 md:text-[9px]">
                      Verified Client
                    </span>

                  </div>

                </div>


                {/* ==================================================
                    CLIENT INFO
                ================================================== */}

                <div className="flex flex-col justify-center lg:col-span-4">

                  {/* Service Tag */}

                  <div className="inline-flex w-fit border border-gray-100 bg-white px-4 py-3 shadow-sm">

                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-blue-800">
                      {review.tag}
                    </span>

                  </div>


                  {/* Client */}

                  <div className="mt-6">

                    <h3 className="font-serif text-3xl text-[#1A1A1A] md:text-4xl">
                      {review.name}
                    </h3>

                    <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-gray-400">
                      {review.location}
                    </p>

                  </div>

                </div>

              </div>

            </motion.div>

          </AnimatePresence>

        </div>


        {/* ==================================================
            CONTROLS
        ================================================== */}

        <div className="mt-10 flex h-14 items-center justify-between border-t border-gray-200 pt-6">

          {/* ==================================================
              DOTS
          ================================================== */}

          <div className="flex items-center gap-2">

            {reviews.map((item, index) => (
              <button
                key={item.id}
                onClick={() => goToReview(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "w-10 bg-blue-600"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}

          </div>


          {/* ==================================================
              ARROWS
          ================================================== */}

          <div className="flex items-center gap-3">

            {/* Previous */}

            <button
              onClick={previousReview}
              aria-label="Previous testimonial"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <FiArrowLeft
                size={18}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </button>


            {/* Next */}

            <button
              onClick={nextReview}
              aria-label="Next testimonial"
              className="group flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white transition-all duration-300 hover:bg-blue-700"
            >
              <FiArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
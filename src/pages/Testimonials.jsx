{/* ================= TESTIMONIAL ================= */}

<div className="relative h-[500px] overflow-hidden sm:h-[440px] md:h-[360px] lg:h-[330px]">

  <AnimatePresence mode="wait" custom={direction}>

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

        {/* ================= QUOTE ================= */}

        <div className="relative lg:col-span-8">

          <span className="pointer-events-none absolute -left-5 -top-14 select-none font-serif text-[120px] leading-none text-blue-800/[0.04] md:-left-8 md:-top-20 md:text-[190px]">
            “
          </span>

          <p className="relative alegreya-sc text-2xl leading-[1.35] tracking-tight text-[#353434] md:text-4xl md:leading-[1.25] lg:text-5xl">
            {review.text}"
          </p>

          <div className="mt-8 flex items-center gap-4">

            <div className="h-[2px] w-12 bg-blue-600" />

            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-blue-800 md:text-[9px]">
              Verified Client
            </span>

          </div>

        </div>

        {/* ================= CLIENT INFO ================= */}

        <div className="flex flex-col justify-center lg:col-span-4">

          <div className="inline-flex w-fit border border-gray-100 bg-white px-4 py-3 shadow-sm">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-blue-800">
              {review.tag}
            </span>
          </div>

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


{/* ================= CONTROLS ================= */}

<div className="mt-10 flex h-14 items-center justify-between border-t border-gray-200 pt-6">

  {/* DOTS */}

  <div className="flex items-center gap-2">

    {reviews.map((item, index) => (
      <button
        key={item.id}
        onClick={() => {
          setDirection(index > activeIndex ? 1 : -1);
          setActiveIndex(index);
        }}
        aria-label={`Go to testimonial ${index + 1}`}
        className={`h-1.5 rounded-full transition-all duration-500 ${
          index === activeIndex
            ? "w-10 bg-blue-600"
            : "w-2 bg-gray-300 hover:bg-gray-400"
        }`}
      />
    ))}

  </div>

  {/* ARROWS */}

  <div className="flex items-center gap-3">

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
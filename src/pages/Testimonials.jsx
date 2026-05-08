// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Lamoria Travels",
      location: "Chirawa, Rajasthan",
      text: "Crafted our visiting card and brochure with exceptional attention to detail. Both designs are elegant, professional, and visually appealing—perfectly reflecting our brand’s identity.",
      tag: "Branding & Brochure"
    },
    {
      id: 2,
      name: "Shurti Bhardwaj",
      location: "RK Vyas Industries, Rajasthan",
      text: "Did an outstanding job creating our label. The design is sleek, sophisticated, and perfectly captures the essence of our brand. We couldn’t be happier with the result!",
      tag: "Label Design"
    },
    {
      id: 3,
      name: "Ankit",
      location: "Hotel Booking Project",
      text: " The hotel booking website design was intuitive and user-friendly. They delivered a flawless interface that will significantly improve our conversion rates.",
      tag: "UI/UX Development"
    }
  ];

  return (
    <section id="testimonials" className="pt-12 md:pt-20 bg-gray-10 px-4 md:px-6 py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-baseline mb-16 md:mb-24 border-b border-gray-200 pb-6 gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <div className="h-px w-12 bg-blue-600"></div>
              <span className="text-blue-800 font-bold tracking-[0.5em] text-[9px] md:text-[10px] uppercase">
                Testimonials
              </span>
            </div>
            <h2 className="text-7xl   lg:text-[110px] passero-one font-serif text-[#1A1A1A] leading-[1.1] md:leading-[0.85] tracking-tighter">
              What Our Clients <br /> 
              <span className="text-blue-800">Say About Us</span>
            </h2>
          </div>
        </div>

        {/* Staggered Quote Wall */}
        <div className="space-y-20 md:space-y-32">
          {reviews.map((review, index) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-24 items-start ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              
              {/* LARGE QUOTE TEXT */}
              <div className="w-full lg:w-[65%] group cursor-default">
                <div className="relative">
                  {/* Decorative Background Mark - Adjusted size for mobile */}
                  <span className="absolute -top-10 -left-4 md:-top-16 md:-left-8 text-[100px] md:text-[180px] font-serif text-emerald-800/3 select-none pointer-events-none group-hover:text-orange-600/5 transition-colors duration-700">
                    “
                  </span> 
                  
                  <h3 className="text-2xl md:text-4xl lg:text-5xl alegreya-sc text-[#353434] leading-[1.3] md:leading-[1.15] tracking-tight relative transition-transform duration-700 group-hover:translate-x-2">
                   {review.text}"
                  </h3>
                  
                  {/* Modern Running Line */}
                  <div className="mt-6 md:mt-8 flex items-center gap-4">
                    <div className="h-[1.5px] w-8 md:w-12 bg-orange-600 transition-all duration-700 group-hover:w-24"></div>
                    <span className="text-[8px] md:text-[9px] font-bold tracking-[0.4em] text-blue-800 uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">Verified Client</span>
                  </div>
                </div>
              </div>

              {/* CLIENT INFO CARD */}
              <div className={`w-full lg:w-[35%] lg:pt-20 ${index % 2 !== 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                <div className="space-y-3 md:space-y-4">
                  <div className="inline-block py-2 px-4 md:py-3 md:px-5 bg-white shadow-sm border border-gray-100">
                    <p className="text-blue-800 font-bold tracking-[0.2em] text-[9px] md:text-[10px] uppercase">
                      {review.tag}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-2xl md:text-3xl font-serif text-[#1A1A1A] mb-1">
                      {review.name}
                    </p>
                    <p className="text-gray-400 text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase">
                      {review.location}
                    </p>
                  </div>
                  
                  {/* Subtle Separator for mobile */}
                  <div className="h-[1px] w-12 bg-gray-200 lg:hidden"></div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
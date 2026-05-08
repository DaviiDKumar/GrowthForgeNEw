
const AdsMarketing = () => {
  const services = [
  {
    title: "Social Media Ads",
    imageUrl: "https://placehold.co/400x250/f0f4f8/1e3a8a?text=Social+Ads",
    desc: "Reach your ideal audience on Facebook, Instagram, and LinkedIn with tailored ads that drive clicks and real leads.",
    price: "₹5,000",
    delivery: "3-5 Days",
    features: ["Custom ad visuals", "Precise audience targeting", "Performance tracking"],
    cta: "Launch Campaign",
  },
  {
    title: "Google Ads",
    imageUrl: "https://placehold.co/400x250/f0f4f8/065f46?text=Google+Ads",
    desc: "Show your business to customers actively searching online. Our campaigns focus on clicks that convert.",
    price: "₹7,500",
    delivery: "3-5 Days",
    features: ["Keyword research", "Compelling ad copy", "Conversion tracking"],
    cta: "Start Google Ads",
  },
  {
    title: "SEO Optimization",
    imageUrl: "https://placehold.co/400x250/f0f4f8/9a3412?text=SEO",
    desc: "Improve organic reach and visibility on search engines with actionable SEO strategies.",
    price: "₹4,000",
    delivery: "5-7 Days",
    features: ["Keyword optimization", "On-page & content updates", "Backlink strategy"],
    cta: "Optimize SEO",
  },
  {
    title: "Campaign Analytics",
    imageUrl: "https://placehold.co/400x250/f0f4f8/4c1d95?text=Analytics",
    desc: "Understand exactly how your campaigns are performing and get actionable insights.",
    price: "₹3,500",
    delivery: "2-3 Days",
    features: ["Conversion tracking", "Clear reports", "Growth recommendations"],
    cta: "Get Analytics",
  },
];


  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">

      {/* Hero Section */}
      <header className="pt-12 pb-6 px-6 lg:px-16 text-left bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <p className="text-base font-semibold tracking-widest uppercase text-blue-500 mb-8 ml-2">
            Results-Driven Marketing
          </p>

          <h1 className=" md:text-6xl hidden md:block font-extrabold leading-tight navlogo text-gray-900 mb-4 ">
            Ads & Marketing <span className="text-blue-500">That Works.</span>
          </h1>

          <h1 className=" md:hidden block text-3xl font-extrabold leading-tight navlogo text-gray-900 mb-5">
            Ads & Marketing
          </h1>

          <h1 className=" md:hidden block text-3xl font-extrabold leading-tight navlogo text-gray-900">
            <span className="text-blue-500">That Works.</span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-600 ">
            We create marketing campaigns designed to grow your business. From social media to search engines, every strategy is crafted to attract real customers and increase revenue.
          </p>
        </div>
      </header>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm flex flex-col transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg"
              >
                {/* Image */}
                <div className="h-52 bg-gray-100">
                  <img
                    src={s.imageUrl}
                    alt={s.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-extrabold mb-2 text-gray-900">{s.title}</h3>
                  <p className="text-gray-600 mb-2 text-sm leading-relaxed">{s.desc}</p>

                  {/* Pricing and Delivery */}
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-gray-800 font-semibold text-lg">{s.price}</p>
                    <p className="text-gray-500 text-sm">{s.delivery}</p>
                  </div>

                  {/* Key Features */}
                  <ul className="text-gray-600 text-sm mb-4 list-disc list-inside space-y-1">
                    {s.features.map((f, index) => (
                      <li key={index}>{f}</li>
                    ))}
                  </ul>

                  {/* CTA button */}
                  <button className="mt-auto px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300 shadow-md">
                    {s.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 bg-blue-500 text-white">
        <div className="max-w-5xl mx-auto text-left md:text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 ">
            Ready to Get More Customers?
          </h2>
          <p className="text-xl mb-10 opacity-90 font-light">
            Talk to our marketing experts today and start campaigns that bring real results.
          </p>
          <a
            href="#contact"
            className="inline-block px-12 py-4 bg-white text-blue-500 font-bold rounded-full shadow-xl hover:bg-gray-100 transition duration-300 transform hover:scale-[1.05]"
          >
            Get Started
          </a>
        </div>
      </section>

    </div>
  );
};

export default AdsMarketing;

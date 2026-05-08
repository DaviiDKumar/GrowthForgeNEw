import React from 'react';

const GraphicDesign = () => {
 const services = [
  {
    title: "Social Media Post",
    imageUrl: "https://placehold.co/400x250/f0f4f8/1e3a8a?text=Social+Post",
    desc: "Custom social media visuals designed to engage your audience and boost brand awareness.",
    price: "₹99",
    delivery: "2 Days",
    features: ["High-resolution graphics", "Editable templates", "Unlimited revisions"],
    cta: "Order Now",
  },
  {
    title: "Flyers / Brochures",
    imageUrl: "https://placehold.co/400x250/f0f4f8/065f46?text=Flyers",
    desc: "Eye-catching flyers and brochures for events, promotions, and marketing campaigns.",
    price: "₹299",
    delivery: "3 Days",
    features: ["Print-ready design", "Custom layout & branding", "Unlimited revisions"],
    cta: "Create Flyer",
  },
  {
    title: "Labels & Packaging",
    imageUrl: "https://placehold.co/400x250/f0f4f8/9a3412?text=Labels",
    desc: "Professional labels and packaging designs to make your products stand out on shelves.",
    price: "₹999",
    delivery: "4 Days",
    features: ["Custom designs", "Print-ready files", "Brand-compliant colors"],
    cta: "Get Label Design",
  },
  {
    title: "Business Card & Stationery",
    imageUrl: "https://placehold.co/400x250/f0f4f8/4c1d95?text=Cards",
    desc: "Professional business cards, letterheads, and stationery for a cohesive brand identity.",
    price: "₹799",
    delivery: "2-3 Days",
    features: ["Custom templates", "High-quality printing guide", "Unlimited revisions"],
    cta: "Design Now",
  },
];


  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">

      {/* Hero Section */}
      <header className="pt-12 pb-6 px-6 lg:px-16 text-left bg-gray-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <p className="text-base font-semibold tracking-widest uppercase text-blue-500 mb-8 ml-2">
            Professional Design Services
          </p>

          <h1 className=" md:text-6xl hidden md:block font-extrabold leading-tight navlogo text-gray-900 mb-4 ">
            Graphic Design <span className="text-blue-500">Made Simple.</span>
          </h1>

          <h1 className=" md:hidden block text-3xl font-extrabold leading-tight navlogo text-gray-900 mb-5">
            Graphic Design
          </h1>

          <h1 className="  md:hidden block text-3xl font-extrabold leading-tight navlogo text-gray-900">
            <span className="text-blue-500">Made Simple.</span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-600 ">
            We provide clean, professional, and impactful design solutions tailored for scaling businessess—from business essentials to comprehensive campaign graphics.
          </p>
        </div>
      </header>

      {/* Services Section */}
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
              <p className="text-gray-800 font-semibold text-lg">₹999</p>
              <p className="text-gray-500 text-sm">2-3 Days</p>
            </div>

            {/* Key Features */}
            <ul className="text-gray-600 text-sm mb-4 list-disc list-inside space-y-1">
              <li>High-resolution print-ready files</li>
              <li>Customizable templates</li>
              <li>Unlimited revisions</li>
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
            Ready to Elevate Your Brand Presence?
          </h2>
          <p className="text-xl mb-10 opacity-90 font-light">
            Discuss your project with our design team and get a quote within 24 hours. Professional results, guaranteed.
          </p>
          <a
            href="#contact"
            className="inline-block px-12 py-4 bg-white text-blue-500 font-bold rounded-full shadow-xl hover:bg-gray-100 transition duration-300 transform hover:scale-[1.05]"
          >
            Start Now
          </a>
        </div>
      </section>

    </div>
  );
};

export default GraphicDesign;

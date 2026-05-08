import React from 'react';

const PricingSection = () => {

const tiers = [
  {
    name: "Basic",
    price: "₹9,999",
    period: "/project",
    description: "Ideal for startups or individuals needing a clean, functional website to get online fast.",
    includes: [
      "Up to 5-page responsive website",
      "Custom layout using modern UI",
      "Basic SEO setup (Google-friendly)",
      "Contact form integration",
      "Hosting & domain guidance",
      "Delivery in 7 working days",
      "Free maintenance for 15 days",
    ],
  },
  {
    name: "Best Seller",
    price: "₹18,999",
    period: "/project",
    description: "Perfect for small businesses wanting a strong online presence with better design & performance.",
    includes: [
      "Up to 10-page responsive website",
      "Dynamic CMS (Admin Panel / Blog)",
      "On-page SEO & Google indexing",
      "WhatsApp chat & form integrations",
      "Performance optimization (speed & security)",
      "Delivery in 10–12 working days",
      "Free support for 30 days",
    ],
  },
  {
    name: "Premium",
    price: "₹29,999",
    period: "/project",
    description: "For established brands or agencies needing high-end custom web solutions and branding features.",
    includes: [
      "Unlimited pages with custom design",
      "Advanced CMS + eCommerce setup",
      "Premium SEO & analytics integration",
      "Custom animations & interactions",
      "Dedicated project manager & updates",
      "Priority delivery (7–10 days)",
      "Free 45-day post-launch support",
    ],
  },
];


  return (
    <section className="py-10 lg:py-20 bg-white relative">
      <h1 className="text-5xl md:text-5xl md:hidden font-bold bg-white py-8 mt-3 mb-3 px-4 text-center   max-w-7xl leading-tight iceland" >
                Choose Plan
              </h1>
      <div className="mx-auto px-6 lg:px-8">
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="relative flex flex-col p-0 rounded-xl border border-gray-200 shadow-md overflow-hidden bg-gray-100 text-gray-800"
            >
              {/* Header */}
              <div className="p-8 mb-2 bg-white">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {tier.name}
                  </h3>

                  {/* Icons */}
                  {tier.isFeatured ? (
                    // ⭐ Best Seller
                    <span className="text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round"
                          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    </span>
                  ) : tier.isPremium ? (
                    // 🛡️ Premium
                    <span className="text-yellow-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.192-2.058-.512-3.016z" />
                      </svg>
                    </span>
                  ) : (
                    // 💻 Basic Plan Icon (Monitor)
                    <span className="text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round"
                          d="M3 5h18M3 5v10a2 2 0 002 2h14a2 2 0 002-2V5M8 21h8" />
                      </svg>
                    </span>
                  )}
                </div>

                {/* Price & Period */}
                <div className="flex items-end mb-4">
                  <span className="text-3xl font-bold text-gray-900">{tier.price}</span>
                  <span className="text-base font-normal text-gray-500 ml-1">{tier.period}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600">{tier.description}</p>
              </div>

              {/* Ribbon */}
              {tier.isFeatured && (
                <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-bl-lg">
                  Most Popular
                </div>
              )}

              {/* Button */}
              <div className="px-0 pt-0 relative">
                <button
                  className="group relative w-full overflow-hidden bg-black text-white text-xl rounded-xl iceland font-semibold py-4 px-6 flex items-center justify-between transition duration-300 hover:cursor-pointer"
                >
                  <span className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
                  <span className="relative z-10 transition-colors duration-300">Get started</span>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="relative z-10 h-6 w-8 transform rotate-[320deg] transition-transform duration-300 group-hover:rotate-[360deg]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* What's Included */}
              <div className="p-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-900 mb-3">
                  What's included:
                </h4>
                <ul className="text-left space-y-3">
                  {tier.includes.map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <span className="h-1.5 w-1.5 min-w-[6px] bg-red-500 rounded-full mt-2 mr-3"></span>
                      <span className="text-sm leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

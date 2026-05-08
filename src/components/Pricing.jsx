import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

const categories = [
  {
    name: "Website\nDevelopment",
    points: [
      "Basic One-Page Website|₹499",
      "Startup Landing Page|₹1,499",
      "Small Business Website (3-5 pages)|₹4,499",
      "E-commerce Lite (Up to 10 Products)|₹9,999",
      "Custom Website / Enterprise|Contact for Quote",
    ],
  },
  {
    name: "Graphic\nDesign & Branding",
    points: [
      "Social Media Post|₹99",
      "Flyers / Brochures|₹299",
      "Business Card & Stationery Set|₹799",
      "Labels & Packaging Design|₹999",
      "Custom Illustrations / Branding Kit|Contact for Quote",
    ],
  },
  {
    name: "Digital\nMarketing",
    points: [
      "Email Campaign Setup|₹1,500/month",
      "SEO Starter Plan (Small Website)|₹3,000/month",
      "Meta Ads / Facebook Ads|₹4,500/month",
      "Google Ads Basic Campaign|₹5,000/month",
      "Complete Digital Marketing Package|Contact for Quote",
    ],
  },
];

const Pricing = () => {
  const [selected, setSelected] = useState({ category: null, point: null });

  const handleSelect = (catIdx, pointIdx) => {
    // toggle selection: unselect if same item clicked again
    if (selected.category === catIdx && selected.point === pointIdx) {
      setSelected({ category: null, point: null });
    } else {
      setSelected({ category: catIdx, point: pointIdx });
    }
  };

  const selectedText =
    selected.category !== null
      ? `${categories[selected.category].points[selected.point].replace("|", " – ")}`
      : "";

  return (
    <section className="py-24 bg-white w-full font-sans">
      {/* Header */}
      <div className="md:text-center pl-4 lg:px-12 mb-6">
        <p className="font-semibold text-blue-600 mb-2 flex items-center lg:justify-center">
          <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>PRICING
        </p>
        <h2 className="text-5xl navlogo md:text-6xl font-extrabold mb-8 mt-4 text-gray-900 leading-tight">
          Pick the <span className="text-blue-600">Perfect </span> Plan <br /> for Your{" "}
          <span className="text-blue-600">Business</span>
        </h2>
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-6">
          One selection at a time. Choose wisely and continue with your selection.
        </p>
      </div>

      {/* Categories */}
      <div className="px-4 my-20 lg:px-12 grid sm:grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((cat, catIdx) => (
          <div
            key={catIdx}
            className="flex flex-col p-2 rounded-xl bg-gray-100 border border-gray-100 shadow-2xl hover:shadow-xl transition transform min-h-[480px]"
          >
            {/* Category Header */}
            <h3 className="text-3xl md:text-4xl font-bold navlogo text-gray-900 whitespace-pre-line leading-relaxed mb-6">
              {cat.name}
            </h3>

            {/* Points */}
            <ul className="space-y-4 mb-6 flex-1">
              {cat.points.map((point, idx) => {
                const isSelected = selected.category === catIdx && selected.point === idx;
                const [title, price] = point.split("|");
                return (
                  <li
                    key={idx}
                    onClick={() => handleSelect(catIdx, idx)}
                    className={`cursor-pointer p-3 rounded-lg transition flex items-start justify-between border text-base md:text-lg leading-snug ${
                      isSelected
                        ? "bg-gradient-to-r from-indigo-500 to-indigo-400 text-white font-semibold border-indigo-600 shadow-lg"
                        : "bg-gray-50 hover:bg-indigo-50 text-gray-700 border-gray-200"
                    }`}
                  >
                    <span className="flex flex-col gap-1">
                      <span className="flex items-start gap-3">
                        {!isSelected && (
                          <span className="mt-1 w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></span>
                        )}
                        <span>{title}</span>
                      </span>
                      <span className={`ml-5 ${isSelected ? "text-white" : "text-gray-600"}`}>
                        {price}
                      </span>
                    </span>
                    {isSelected && <FaCheckCircle className="text-white w-5 h-5 ml-2 mt-1" />}
                  </li>
                );
              })}
            </ul>

            {/* Mobile-only Continue Button */}
            <div className="mt-4 md:hidden flex justify-center">
              <button
                disabled={selected.category === null}
                className={`group relative w-full max-w-xs overflow-hidden rounded-xl font-semibold py-4 px-6 text-lg flex items-center justify-between transition duration-300 iceland ${
                  selected.category !== null
                    ? "bg-black text-white hover:bg-gray-900"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <span className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
                <span className="relative z-10 transition-colors duration-300">
                  {selected.category !== null ? `Continue: ${selectedText}` : "Choose Plan"}
                </span>
              </button>
            </div>

            {/* Optional Callout */}
            <p className="text-gray-400 text-sm italic mt-auto pt-2 md:mt-0">
              Click to select your preferred plan
            </p>
          </div>
        ))}
      </div>

      {/* Desktop-only Continue Button */}
      <div className="mt-12 hidden md:flex justify-center">
        <button
          disabled={selected.category === null}
          className={`group relative w-full max-w-2xl iceland overflow-hidden rounded-xl font-semibold py-4 px-8 text-lg md:text-xl flex items-center justify-between transition duration-300 cursor-pointer ${
            selected.category !== null
              ? "bg-black text-white hover:bg-gray-900"
              : "bg-gray-400 text-gray-200 cursor-not-allowed"
          }`}
        >
          <span className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></span>
          <span className="relative z-10 transition-colors duration-300">
            {selected.category !== null ? `Continue: ${selectedText}` : "Choose Plan"}
          </span>
        </button>
      </div>
    </section>
  );
};

export default Pricing;

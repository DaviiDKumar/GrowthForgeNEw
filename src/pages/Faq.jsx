import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { StudioEyebrow } from "../components/ui/StudioPrimitives";

const FAQ_ITEMS = [
  {
    id: "01",
    tag: "Capabilities",
    question: "What services do you offer?",
    answer:
      "We specialize in high-converting websites, brand & UI/UX design, SEO and search visibility, conversion optimisation, and performance-focused Meta Ads campaigns.",
  },
  {
    id: "02",
    tag: "Timeline",
    question: "How long does a project take?",
    answer:
      "Focused single-page or starter builds typically launch within 3–5 days, while comprehensive custom websites and multi-channel setups are usually delivered within 2 weeks.",
  },
  {
    id: "03",
    tag: "Pricing",
    question: "What is your pricing structure?",
    answer:
      "Our pricing is transparent and aligned with scope. We offer fixed-scope project builds for websites and structured management models for ongoing Meta Ads and optimisation.",
  },
  {
    id: "04",
    tag: "Ownership",
    question: "Do I own the work?",
    answer:
      "Yes. All custom source code, design assets, and ad account data built for your engagement belong to you upon completion with no vendor lock-in.",
  },
  {
    id: "05",
    tag: "Revisions",
    question: "Can I request revisions?",
    answer:
      "Yes. We iterate closely with your feedback during design and development so the final launch reflects your business accurately and clearly.",
  },
  {
    id: "06",
    tag: "Getting Started",
    question: "How do I get started?",
    answer:
      "Send us a short brief through the contact page or email us directly. We review your current website or campaign setup and outline a clear next step within 24 hours.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      data-surface="light"
      className="border-t border-[var(--gb-border)] bg-[var(--gb-bg-secondary)] px-6 py-24 text-[var(--gb-ink)] sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Studio Visual */}
          <div className="lg:col-span-5">
            <StudioEyebrow>Common Questions</StudioEyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--gb-ink)] sm:text-5xl">
              Clear answers before we start.
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-[var(--gb-ink-secondary)]">
              Everything business owners typically ask about timelines,
              ownership, deliverables, and getting started.
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--gb-border)] bg-[var(--gb-bg-interactive)]">
              <img
                src="/Faq2.jpg"
                alt="GrowthBasket design and engineering workspace"
                width={1200}
                height={900}
                loading="lazy"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>
          </div>

          {/* Right Accessible Accordion */}
          <div className="divide-y divide-[var(--gb-border)] border-y border-[var(--gb-border)] lg:col-span-7">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = activeIndex === index;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleAccordion(index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[var(--gb-accent)]">
                        {item.id}
                      </span>
                      <span className="font-display text-lg font-semibold tracking-tight text-[var(--gb-ink)] transition-colors group-hover:text-[var(--gb-accent)] sm:text-xl">
                        {item.question}
                      </span>
                    </div>

                    <ChevronDown
                      className={`size-5 shrink-0 text-[var(--gb-ink-secondary)] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[var(--gb-accent)]" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-9 pr-4 font-sans text-sm leading-relaxed text-[var(--gb-ink-secondary)] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

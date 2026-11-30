import { ArrowDown } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProblemSearch() {
  const cards = [
    {
      title: "Google & Bing Search",
      text: "Customers search actively every day. Clear page hierarchy and fast performance help search engines match your business to buyer intent.",
    },
    {
      title: "AI Answer Engines",
      text: "AI systems rely on clear factual entity information, structured data, and consistent service descriptions.",
    },
    {
      title: "Customer Choice",
      text: "Modern buyers rarely dig past page one. The business that is easiest to find and understand earns the enquiry.",
    },
  ];

  return (
    <section className="border-t border-white/10 bg-[#08090A] py-20 text-[#F1F0ED] sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 text-center sm:px-10 lg:px-16">
        <span className="text-xs uppercase tracking-[0.22em] text-[#777873]">
          The takeaway
        </span>

        <h2 className="mt-6 font-display text-4xl font-medium tracking-[-0.045em] text-[#F1F0ED] md:text-6xl lg:text-7xl">
          Your problem was never
          <br />
          <span className="text-[#777873]">getting customers.</span>
          <br />
          It was getting discovered.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base text-[#A5A49F] md:text-xl md:leading-relaxed">
          Customers are already searching. Search and answer systems are
          already comparing options.
          <span className="mt-3 block font-medium text-[#F1F0ED]">
            Is your website ready to earn that choice?
          </span>
        </p>

        <div className="mt-14 grid gap-5 text-left md:grid-cols-3">
          {cards.map((item, index) => (
            <Card
              key={item.title}
              className="rounded-none border-white/10 bg-[#101112] transition-colors hover:border-white/30"
            >
              <CardHeader>
                <span className="font-mono text-xs text-[#777873]">
                  0{index + 1}
                </span>
                <CardTitle className="mt-2 font-display text-xl font-medium text-[#F1F0ED]">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-[#92928D]">
                  {item.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-16 rounded-none border-white/10 bg-[#101112]">
          <CardContent className="px-6 py-10 md:px-14 md:py-12">
            <h3 className="font-display text-3xl font-medium tracking-[-0.035em] text-[#F1F0ED] md:text-5xl">
              Being invisible is no longer an option
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-base text-[#92928D]">
              Strong digital foundations make your business clear to both
              human buyers and search crawlers.
            </p>

            <ArrowDown className="mx-auto mt-6 size-5 text-[#92928D]" />

            <p className="mt-4 text-sm text-[#A5A49F]">
              Ready to strengthen your website and visibility?{" "}
              <span className="font-medium text-[#F1F0ED]">
                Explore our services or start a brief below.
              </span>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ArrowDown } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

const MIN = 5000;
const MAX = 50000;

const MODES = {
  unoptimized: {
    label: "Unoptimized Funnel",
    items: [
      {
        short: "Browsing",
        label: "Clicks from people just browsing",
        pct: 0.34,
        wasted: true,
      },
      {
        short: "No action",
        label: "Clicks that never called or messaged",
        pct: 0.21,
        wasted: true,
      },
      {
        short: "Duplicate",
        label: "Duplicate & accidental clicks",
        pct: 0.07,
        wasted: true,
      },
      {
        short: "Customers",
        label: "Reached an actual customer",
        pct: 0.38,
        wasted: false,
      },
    ],
  },
  connected: {
    label: "Connected System",
    items: [
      {
        short: "Browsing",
        label: "Filtered out via clearer ad copy",
        pct: 0.16,
        wasted: true,
      },
      {
        short: "No action",
        label: "Unqualified drop-offs",
        pct: 0.12,
        wasted: true,
      },
      {
        short: "Duplicate",
        label: "Duplicate & accidental clicks",
        pct: 0.05,
        wasted: true,
      },
      {
        short: "Customers",
        label: "High-intent enquiries & buyers",
        pct: 0.67,
        wasted: false,
      },
    ],
  },
};

function money(n) {
  return `₹${Math.round(n / 10) * 10}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export default function ProblemAds() {
  const [spend, setSpend] = useState(20000);
  const [mode, setMode] = useState("unoptimized");

  const lineItems = MODES[mode].items;
  const wastedTotal = Math.round(
    spend *
      lineItems
        .filter((item) => item.wasted)
        .reduce((total, item) => total + item.pct, 0)
  );
  const keptTotal = spend - wastedTotal;
  const wastedPct = Math.round((wastedTotal / spend) * 100);
  const keptPct = 100 - wastedPct;

  return (
    <section className="bg-[#08090A] px-6 py-14 text-[#F1F0ED] sm:px-10 sm:py-20 lg:px-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-[#777873]">
            Meta Ads efficiency audit (illustrative model)
          </span>
          <h1 className="mt-5 font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-[#F1F0ED] sm:text-6xl">
            Your ads get clicks.{" "}
            <span className="text-red-400">Not customers.</span>
          </h1>
          <p className="mt-5 text-sm leading-8 text-[#A5A49F] sm:text-base">
            Running Meta Ads isn&rsquo;t the problem—running ads that send
            unqualified clicks to an unclear landing page is. Adjust your
            budget or compare funnel alignment below.
          </p>

          {/* Funnel Alignment Toggle */}
          <div className="mt-8 inline-flex rounded-full border border-white/15 bg-[#101112] p-1">
            {Object.entries(MODES).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-medium transition-colors ${
                  mode === key
                    ? "bg-[#EAE9E5] text-[#111210]"
                    : "text-[#92928D] hover:text-white"
                }`}
              >
                {cfg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Analytics Dashboard Card */}
        <Card className="mt-12 overflow-hidden rounded-none border-white/10 bg-[#101112] py-0">
          {/* Top KPI Strip */}
          <div className="grid divide-y divide-white/10 border-b border-white/10 bg-[#141517] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#777873]">
                Monthly ad spend
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-[#F1F0ED]">
                {money(spend)}
              </p>
            </div>

            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#777873]">
                Illustrative leakage ({wastedPct}%)
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-red-400">
                {money(wastedTotal)}
              </p>
            </div>

            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#777873]">
                Effective reach ({keptPct}%)
              </p>
              <p className="mt-2 font-display text-3xl font-medium tabular-nums text-[#EAE9E5]">
                {money(keptTotal)}
              </p>
            </div>
          </div>

          <CardContent className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#92928D]">
                    Monthly budget slider
                  </span>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#F1F0ED]">
                    {money(spend)}
                  </span>
                </div>

                <Slider
                  min={MIN}
                  max={MAX}
                  step={1000}
                  value={[spend]}
                  onValueChange={([val]) => setSpend(val)}
                  aria-label="Monthly ad spend"
                  className="mt-5 cursor-pointer"
                />

                <div className="mt-3 flex justify-between font-mono text-xs tabular-nums text-[#777873]">
                  <span>₹5,000</span>
                  <span>₹25,000</span>
                  <span>₹50,000</span>
                </div>
              </div>

              <div className="space-y-2.5">
                {lineItems.map((item) => (
                  <div
                    key={item.short}
                    className="flex items-center justify-between border border-white/10 bg-[#08090A] px-4 py-3 text-xs sm:text-sm"
                  >
                    <span className="text-[#D4D2CC]">{item.label}</span>
                    <span
                      className={`font-mono tabular-nums ${
                        item.wasted ? "text-red-400" : "text-[#EAE9E5]"
                      }`}
                    >
                      {money(spend * item.pct)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Lightweight Custom Visualization */}
            <div className="lg:col-span-7">
              <Card className="flex h-full flex-col justify-between rounded-none border-white/10 bg-[#08090A]">
                <CardHeader className="pb-2">
                  <CardTitle className="font-mono text-xs font-normal text-[#92928D]">
                    Spend distribution (INR — illustrative breakdown)
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-end pt-6">
                  <div className="grid h-[240px] grid-cols-4 items-end gap-4 border-b border-white/10 pb-4 sm:gap-6">
                    {lineItems.map((item) => {
                      const barPct = Math.round(item.pct * 100);
                      const heightPct = Math.min(100, Math.max(14, barPct * 1.35));
                      return (
                        <div
                          key={item.short}
                          className="flex h-full flex-col items-center justify-end gap-2"
                        >
                          <span className="font-mono text-[11px] tabular-nums text-[#A5A49F]">
                            {barPct}%
                          </span>
                          <div
                            className={`w-full max-w-[68px] transition-all duration-500 ${
                              item.wasted ? "bg-red-500/80" : "bg-[#EAE9E5]"
                            }`}
                            style={{ height: `${heightPct}%` }}
                            aria-label={`${item.short}: ${money(spend * item.pct)}`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 grid grid-cols-4 gap-4 text-center sm:gap-6">
                    {lineItems.map((item) => (
                      <div key={item.short}>
                        <p className="text-xs font-medium text-[#F1F0ED]">
                          {item.short}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#777873]">
                          {money(spend * item.pct)}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        <div className="mt-10 flex flex-col items-center text-center">
          <p className="font-mono text-xs text-[#777873]">
            Illustrative model for diagnostic comparison — not a guarantee or
            account quote.
          </p>
          <ArrowDown className="mt-4 size-4 text-[#92928D]" />
        </div>
      </div>
    </section>
  );
}

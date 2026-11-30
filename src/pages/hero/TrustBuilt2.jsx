import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, RotateCw } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ease = [0.22, 1, 0.36, 1];

const STAGES = [
  { key: "query", label: "01 · Search Query", delay: 0 },
  { key: "scanning", label: "02 · Scanning Signals", delay: 900 },
  { key: "results", label: "03 · Results & Outcome", delay: 2200 },
];

const COMPETITORS = [
  {
    name: "Competitor Website 1",
    url: "competitor-one.example",
    description:
      "Clear service pages, fast load time, and structured search signals.",
  },
  {
    name: "Competitor Website 2",
    url: "competitor-two.example",
    description:
      "Consistent brand positioning that earns visibility on search.",
  },
];

export default function TrustBuilt2() {
  const [stageIndex, setStageIndex] = useState(0);
  const [runId, setRunId] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return undefined;

    setStageIndex(0);
    const t1 = setTimeout(() => setStageIndex(1), STAGES[1].delay);
    const t2 = setTimeout(() => setStageIndex(2), STAGES[2].delay);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isInView, runId]);

  const showResults = stageIndex >= 2;

  return (
    <section
      ref={sectionRef}
      className="border-t border-white/10 bg-[#08090A] py-20 text-[#F1F0ED] sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div className="text-center">
          <h2 className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.045em] text-[#F1F0ED] sm:text-5xl md:text-7xl">
            They search two ways.
            <br />
            You <span className="text-red-400">disappear</span> both times.
          </h2>
          <p className="mt-5 text-base text-[#A5A49F] sm:text-lg">
            Traditional search and AI answer systems favor clarity and visible
            authority.
          </p>

          {/* Interactive Step Jump Controls */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/15 bg-[#101112] p-1">
            {STAGES.map((stage, idx) => (
              <button
                key={stage.key}
                type="button"
                onClick={() => setStageIndex(idx)}
                className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                  stageIndex === idx
                    ? "bg-[#EAE9E5] text-[#111210]"
                    : "text-[#92928D] hover:text-white"
                }`}
              >
                {stage.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 sm:mt-14">
          {/* Google Search Panel */}
          <Card className="overflow-hidden rounded-none border-white/10 bg-[#101112] py-0">
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#141517] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="ml-2 flex-1 truncate rounded-full border border-white/10 bg-[#08090A] px-3 py-1 font-mono text-xs text-[#92928D]">
                search · best service provider near me
              </span>
            </div>

            <div className="min-h-[340px] p-6">
              <p className="font-mono text-xs text-[#777873]">Search Engines</p>

              {stageIndex === 0 && (
                <div className="mt-6 border border-white/15 bg-[#08090A] px-4 py-2.5 font-mono text-sm text-[#F1F0ED]">
                  best provider near me
                </div>
              )}

              {stageIndex === 1 && (
                <div className="mt-8 border border-white/10 bg-[#141517] p-5">
                  <p className="text-sm font-medium text-[#F1F0ED]">
                    Evaluating websites &amp; trust signals...
                  </p>
                  <div className="mt-4 h-1 overflow-hidden bg-white/10">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.1, ease: "linear" }}
                      className="h-full bg-[#EAE9E5]"
                    />
                  </div>
                </div>
              )}

              {showResults && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="mt-5 space-y-3.5"
                >
                  {COMPETITORS.map((r, i) => (
                    <div
                      key={r.name}
                      className="border border-white/10 bg-[#141517] p-4"
                    >
                      <p className="font-mono text-xs text-emerald-400">
                        {r.url}
                      </p>
                      <h3 className="mt-1 text-base font-medium text-[#F1F0ED]">
                        {r.name}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#92928D]">
                        {r.description}
                      </p>
                      {i === 0 && (
                        <Badge className="mt-2.5 bg-emerald-500/15 font-mono text-[11px] text-emerald-300 hover:bg-emerald-500/15">
                          Clicked first
                        </Badge>
                      )}
                    </div>
                  ))}

                  <div className="border border-dashed border-red-500/40 bg-red-500/10 px-4 py-3">
                    <p className="text-sm font-medium text-red-300">
                      Your Business — Missing from top results
                    </p>
                    <p className="mt-1 text-xs text-red-300/80">
                      Unclear site structure keeps strong businesses hidden.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </Card>

          {/* AI Panel */}
          <Card className="flex flex-col justify-between overflow-hidden rounded-none border-white/10 bg-[#101112] py-0">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141517] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center border border-white/10 bg-[#08090A] text-[#D4D2CC]">
                  <Cpu className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F1F0ED]">AI Answer</p>
                  <p className="text-xs text-[#777873]">Answer engines</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/15 font-mono text-[11px] text-emerald-400 hover:bg-emerald-500/15">
                Active
              </Badge>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex justify-end">
                <div className="max-w-[82%] border border-white/10 bg-[#141517] px-4 py-3 text-sm text-[#F1F0ED]">
                  Who&rsquo;s the best provider for this service?
                </div>
              </div>

              {stageIndex === 1 && (
                <div className="mt-5 border border-white/10 bg-[#141517] p-4">
                  <p className="text-sm text-[#A5A49F]">
                    Scanning service clarity and entity consistency...
                  </p>
                </div>
              )}

              {showResults && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="mt-5 border border-white/10 bg-[#141517] p-5"
                >
                  <p className="font-mono text-xs text-[#92928D]">
                    Recommended providers
                  </p>
                  <ol className="mt-4 space-y-3 text-sm text-[#F1F0ED]">
                    <li className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#777873]">01</span>
                      <span>Competitor 1 — Clear positioning &amp; structure</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#777873]">02</span>
                      <span>Competitor 2 — Consistent service entity data</span>
                    </li>
                    <li className="flex items-center gap-3 text-red-400">
                      <span className="font-mono text-xs text-[#777873]">--</span>
                      <span>Your Business — Not clearly indexed or structured</span>
                    </li>
                  </ol>
                </motion.div>
              )}

              <div className="mt-auto pt-6">
                {showResults && (
                  <p className="text-center text-sm font-medium text-red-400">
                    Clear structure and factual visibility put your business in
                    the conversation.
                  </p>
                )}
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => setRunId((r) => r + 1)}
            className="cursor-pointer rounded-full border-white/15 bg-[#101112] px-6 text-[#EAE9E5] hover:bg-white/10"
          >
            <RotateCw className="mr-2 size-3.5" />
            Replay sequence
          </Button>
        </div>
      </div>
    </section>
  );
}

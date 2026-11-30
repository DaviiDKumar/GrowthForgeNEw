import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Clock,
  RotateCw,
  User,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ease = [0.22, 1, 0.36, 1];

const TIMINGS = {
  outdated: { arrive: 300, waiting: 1100, leave: 2400 },
  modern: { arrive: 300, loaded: 1000, load: 1600, explore: 2700 },
};

function WebsitePreview({ mode, replayKey }) {
  const [stage, setStage] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const showLossPopup = mode === "outdated" && stage >= 3;

  useEffect(() => {
    if (!isInView) return undefined;

    setStage(0);
    const timers =
      mode === "outdated"
        ? [
            setTimeout(() => setStage(1), TIMINGS.outdated.arrive),
            setTimeout(() => setStage(2), TIMINGS.outdated.waiting),
            setTimeout(() => setStage(3), TIMINGS.outdated.leave),
          ]
        : [
            setTimeout(() => setStage(1), TIMINGS.modern.arrive),
            setTimeout(() => setStage(2), TIMINGS.modern.loaded),
            setTimeout(() => setStage(3), TIMINGS.modern.load),
            setTimeout(() => setStage(4), TIMINGS.modern.explore),
          ];

    return () => timers.forEach(clearTimeout);
  }, [mode, replayKey, isInView]);

  const websiteLoaded = mode === "modern" && stage >= 3;
  const exploring = mode === "modern" && stage >= 4;
  const left = mode === "outdated" && stage >= 3;

  return (
    <div ref={containerRef} className="mx-auto mt-6 w-full max-w-lg">
      <div className="relative overflow-hidden border border-white/10 bg-[#101112]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#141517] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />

          <div className="ml-2 flex-1 truncate rounded-full border border-white/10 bg-[#08090A] px-3 py-1 font-mono text-xs text-[#92928D]">
            {websiteLoaded ? "yourbusiness.com/home" : "yourbusiness.com"}
          </div>

          {websiteLoaded && (
            <Badge className="bg-emerald-500/15 font-mono text-[11px] text-emerald-400 hover:bg-emerald-500/15">
              Live
            </Badge>
          )}
        </div>

        <div className="relative min-h-[340px] p-5 sm:p-7">
          <AnimatePresence mode="wait">
            {websiteLoaded ? (
              <motion.div
                key="website"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 bg-[#EAE9E5]" />
                    <span className="text-sm font-medium text-[#F1F0ED]">
                      Your Business
                    </span>
                  </div>

                  <div className="flex gap-3 text-xs text-[#777873]">
                    <span>Services</span>
                    <span>Pricing</span>
                    <span>Contact</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Badge className="border border-white/15 bg-white/[0.06] font-mono text-[11px] text-[#D4D2CC] hover:bg-white/[0.06]">
                    Clear positioning
                  </Badge>

                  <h3 className="mt-4 font-display text-2xl font-medium leading-tight text-[#F1F0ED]">
                    Turn visitors <br /> into enquiries
                  </h3>

                  <p className="mt-3 text-xs leading-5 text-[#92928D]">
                    A website designed to build confidence and make the next
                    step obvious.
                  </p>

                  <span className="mt-5 inline-block rounded-full bg-[#EAE9E5] px-4 py-1.5 text-xs font-medium text-[#111210]">
                    Start a conversation
                  </span>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-2.5">
                  {["Fast Load", "Clear Offer", "Direct CTA"].map((pill) => (
                    <div
                      key={pill}
                      className="border border-white/10 bg-[#08090A] p-3"
                    >
                      <p className="font-mono text-xs font-medium text-[#F1F0ED]">
                        {pill}
                      </p>
                      <p className="mt-1 text-[11px] text-[#777873]">Verified</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4 pt-4"
              >
                <div className="h-7 w-3/4 bg-white/[0.06]" />
                <div className="h-3 w-full bg-white/[0.04]" />
                <div className="h-3 w-5/6 bg-white/[0.04]" />
                <div className="h-32 bg-white/[0.04]" />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {exploring && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="absolute inset-0 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
              >
                <div className="w-full max-w-[270px] border border-emerald-500/30 bg-[#0D1110] p-5 text-center">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Check className="size-4" />
                  </div>
                  <h4 className="mt-3 text-base font-medium text-white">
                    Trust established
                  </h4>
                  <p className="mt-2 text-xs leading-5 text-[#A5A49F]">
                    Visitor stayed, explored, and reached out.
                  </p>
                  <div className="mt-4 bg-emerald-500/15 px-3 py-2">
                    <p className="font-mono text-sm font-medium text-emerald-300">
                      New enquiry
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showLossPopup && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease }}
                className="absolute inset-0 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
              >
                <div className="w-full max-w-[270px] border border-red-500/30 bg-[#120C0D] p-5 text-center">
                  <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-red-500/20 text-red-400">
                    <X className="size-4" />
                  </div>
                  <h4 className="mt-3 text-base font-medium text-white">
                    Slow or unclear site
                  </h4>
                  <p className="mt-2 text-xs leading-5 text-[#A5A49F]">
                    Visitor waited, got no clarity, and left for a competitor.
                  </p>
                  <div className="mt-4 bg-red-500/15 px-3 py-2">
                    <p className="font-mono text-sm font-medium text-red-300">
                      Customer lost
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Card className="mt-4 rounded-none border-white/10 bg-[#101112] py-4">
        <CardContent className="px-5">
          <p className="text-xs font-medium text-[#92928D]">Visitor journey</p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[
              { icon: User, title: "Arrived", active: stage >= 1 },
              {
                icon: Clock,
                title:
                  mode === "outdated" && stage >= 2
                    ? "Still loading"
                    : stage >= 2
                    ? "Loaded"
                    : "Waiting",
                active: stage >= 2,
              },
              {
                icon: exploring ? Check : left ? X : ArrowRight,
                title: exploring ? "Exploring" : left ? "Left" : "Outcome",
                active: exploring || left,
              },
            ].map((item) => {
              const StepIcon = item.icon;
              return (
                <div key={item.title}>
                  <div
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                      item.active
                        ? "bg-[#EAE9E5] text-[#111210]"
                        : "bg-white/[0.06] text-[#777873]"
                    }`}
                  >
                    <StepIcon className="size-4" />
                  </div>
                  <p className="mt-2 text-xs text-[#D4D2CC]">{item.title}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function TrustBuilt() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section className="bg-[#08090A] py-16 text-[#F1F0ED] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <h1 className="text-center font-display text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-[#F1F0ED] sm:text-5xl md:text-7xl">
          People visit your website.
          <br />
          <span className="text-red-400">Then they decide.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-center text-base leading-8 text-[#A5A49F] sm:text-lg">
          Your website isn&rsquo;t just a digital brochure. It&rsquo;s your
          first impression, your salesperson, and often your only chance to earn
          trust. Compare what happens when visitors land on an outdated site
          versus a focused modern one.
        </p>

        {/* Mobile Tabs */}
        <div className="mt-10 lg:hidden">
          <Tabs defaultValue="outdated" className="w-full items-center">
            <TabsList className="rounded-full border border-white/15 bg-[#101112] p-1">
              <TabsTrigger
                value="outdated"
                className="cursor-pointer rounded-full px-4 py-1.5 text-xs text-[#92928D] data-[state=active]:bg-[#EAE9E5] data-[state=active]:text-[#111210]"
              >
                Losing trust
              </TabsTrigger>
              <TabsTrigger
                value="modern"
                className="cursor-pointer rounded-full px-4 py-1.5 text-xs text-[#92928D] data-[state=active]:bg-[#EAE9E5] data-[state=active]:text-[#111210]"
              >
                Building trust
              </TabsTrigger>
            </TabsList>
            <TabsContent value="outdated" className="w-full">
              <WebsitePreview mode="outdated" replayKey={replayKey} />
            </TabsContent>
            <TabsContent value="modern" className="w-full">
              <WebsitePreview mode="modern" replayKey={replayKey} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Desktop Side-by-Side */}
        <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-2">
          <div>
            <div className="flex justify-center">
              <Badge
                variant="outline"
                className="border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs text-red-300"
              >
                <X className="mr-1.5 size-3.5" />
                Losing trust
              </Badge>
            </div>
            <WebsitePreview mode="outdated" replayKey={replayKey} />
          </div>

          <div>
            <div className="flex justify-center">
              <Badge
                variant="outline"
                className="border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs text-emerald-300"
              >
                <Check className="mr-1.5 size-3.5" />
                Building trust
              </Badge>
            </div>
            <WebsitePreview mode="modern" replayKey={replayKey} />
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => setReplayKey((k) => k + 1)}
            className="cursor-pointer rounded-full border-white/15 bg-[#101112] px-6 text-[#EAE9E5] hover:bg-white/10"
          >
            <RotateCw className="mr-2 size-3.5" />
            Compare again
          </Button>
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center justify-center px-4 text-center sm:mt-20">
        <span className="text-sm text-[#92928D]">
          And what happens when customers search before visiting?
        </span>
        <ArrowDown className="mt-3 size-4 text-[#92928D]" />
      </div>
    </section>
  );
}

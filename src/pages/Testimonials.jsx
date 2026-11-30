import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { VERIFIED_TESTIMONIALS } from "../data/work";
import { StudioEyebrow } from "../components/ui/StudioPrimitives";
import { MOTION_EASE } from "../components/motion/motionTokens";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();

  const reviews = VERIFIED_TESTIMONIALS;
  const review = reviews[activeIndex];

  const nextReview = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  return (
    <section
      data-surface="light"
      className="border-t border-[var(--gb-border)] bg-[var(--gb-bg)] px-6 py-24 text-[var(--gb-ink)] sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--gb-border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <StudioEyebrow>Client Feedback</StudioEyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em] text-[var(--gb-ink)] sm:text-5xl lg:text-6xl">
              What clients say after working with us.
            </h2>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[var(--gb-ink-muted)]">
            <span className="font-semibold text-[var(--gb-accent)]">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span>/</span>
            <span>{String(reviews.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Quote Stage */}
        <div className="relative min-h-[280px] py-12 sm:min-h-[240px] lg:py-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={review.id}
              custom={direction}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, x: direction > 0 ? 36 : -36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                reducedMotion
                  ? undefined
                  : { opacity: 0, x: direction > 0 ? -36 : 36 }
              }
              transition={{ duration: 0.4, ease: MOTION_EASE }}
              className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <blockquote className="lg:col-span-8">
                <p className="font-display text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-[var(--gb-ink)] sm:text-3xl lg:text-4xl">
                  &ldquo;{review.text}&rdquo;
                </p>
              </blockquote>

              <div className="flex flex-col justify-between border-t border-[var(--gb-border)] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <span className="inline-flex w-fit rounded-full border border-[var(--gb-border)] bg-[var(--gb-bg-secondary)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--gb-accent)]">
                  {review.tag}
                </span>

                <div className="mt-6">
                  <p className="font-display text-2xl font-semibold text-[var(--gb-ink)]">
                    {review.name}
                  </p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[var(--gb-ink-muted)]">
                    {review.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between border-t border-[var(--gb-border)] pt-6">
          <div className="flex items-center gap-2">
            {reviews.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToReview(index)}
                aria-label={`View testimonial ${index + 1}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-10 bg-[var(--gb-accent)]"
                    : "w-2 bg-[var(--gb-border-strong)] hover:bg-[var(--gb-ink-muted)]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={previousReview}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--gb-border-strong)] bg-[var(--gb-bg-interactive)] text-[var(--gb-ink)] transition-colors hover:border-[var(--gb-accent)] hover:text-[var(--gb-accent)]"
            >
              <ArrowLeft className="size-4" />
            </button>

            <button
              type="button"
              onClick={nextReview}
              aria-label="Next testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[var(--gb-accent)] text-white transition-colors hover:bg-[var(--gb-accent-hover)]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

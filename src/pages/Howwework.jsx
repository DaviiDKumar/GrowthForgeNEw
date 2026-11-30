import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBullseye,
  FaMousePointer,
  FaCheck,
} from "react-icons/fa";
import {
  FiGlobe,
  FiMessageCircle,
  FiPhone,
  FiShield,
  FiExternalLink,
} from "react-icons/fi";
import { useInView } from "react-intersection-observer";

// --------------------------------------------------
// MOBILE CHECK
// --------------------------------------------------

const useIsMobile = (breakpoint = 1260) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      if (typeof window !== "undefined") {
        setIsMobile(window.innerWidth < breakpoint);
      }
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint]);

  return isMobile;
};

// --------------------------------------------------
// DATA
// --------------------------------------------------



const processSteps = [
  {
    id: 1,
    title: "Get You Discovered",
    type: "ads",
    description:
      "We put your business in front of the right people through targeted Meta Ads, so more potential customers can discover what you offer.",
  },

  {
    id: 2,
    title: "Make Your Website Work",
    type: "website",
    description:
      "We make your website clear and easy to understand, so visitors quickly know what you do, what you offer, and why they should choose you.",
  },

  {
    id: 3,
    title: "Make Your Business Trustworthy",
    type: "trust",
    description:
      "We create a professional first impression that makes your business feel credible, reliable, and worth considering.",
  },

  {
    id: 4,
    title: "Make It Easy to Enquire",
    type: "conversion",
    description:
      "We make the next step obvious and effortless, whether someone wants to call, message, book, or send an enquiry.",
  },
];



// --------------------------------------------------
// CUSTOM POINTER
// --------------------------------------------------

const CustomMousePointer = ({ className = "" }) => (
  <FaMousePointer className={className} />
);

// --------------------------------------------------
// META ADS VISUAL
// --------------------------------------------------

const AdsVisual = ({ active }) => {
  return (
    <div className="absolute inset-x-6 top-7 bottom-[178px] lg:inset-x-8 lg:top-9 lg:bottom-[152px]">
      <p
        className={`text-[10px] font-bold uppercase tracking-[0.22em] transition-colors duration-500 ${
          active ? "text-slate-400" : "text-white/40 group-hover:text-slate-400"
        }`}
      >
        Meta Campaign
      </p>

      <div className="relative mt-5 flex items-center justify-between px-1">
        <div className="flex flex-col items-center">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-500 lg:h-16 lg:w-16 ${
              active
                ? "border-blue-500/30 bg-blue-50 text-blue-500"
                : "border-white/20 bg-white/5 text-white group-hover:border-blue-500/30 group-hover:bg-blue-50 group-hover:text-blue-500"
            }`}
          >
            <FaBullseye className="text-lg lg:text-xl" />
          </div>

          <p
            className={`mt-1.5 text-[9px] font-bold uppercase tracking-[0.16em] transition-colors duration-500 ${
              active
                ? "text-slate-400"
                : "text-white/40 group-hover:text-slate-400"
            }`}
          >
            Audience
          </p>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-3">
          <div
            className={`absolute inset-x-2 h-px transition-colors duration-500 ${
              active ? "bg-blue-200" : "bg-white/20 group-hover:bg-blue-200"
            }`}
          />

          <FaArrowRight
            className={`relative z-10 text-xs transition-colors duration-500 ${
              active
                ? "text-blue-500"
                : "text-white/30 group-hover:text-blue-500"
            }`}
          />
        </div>

        <div className="flex flex-col items-center">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 lg:h-16 lg:w-16 ${
              active
                ? "bg-blue-50 text-blue-500"
                : "bg-white/10 text-white group-hover:bg-blue-50 group-hover:text-blue-500"
            }`}
          >
            <CustomMousePointer className="text-base lg:text-lg" />
          </div>

          <p
            className={`mt-1.5 text-[9px] font-bold uppercase tracking-[0.16em] transition-colors duration-500 ${
              active
                ? "text-slate-400"
                : "text-white/40 group-hover:text-slate-400"
            }`}
          >
            Clicks
          </p>
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 rounded-2xl border p-3 transition-all duration-500 ${
          active
            ? "border-slate-200 bg-white shadow-xl shadow-slate-900/10"
            : "border-white/10 bg-white/[0.06] group-hover:border-slate-200 group-hover:bg-white"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex -space-x-2">
              <span className="h-7 w-7 rounded-full border-2 border-white bg-slate-200" />
              <span className="h-7 w-7 rounded-full border-2 border-white bg-slate-300" />
              <span className="h-7 w-7 rounded-full border-2 border-white bg-slate-400" />
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-blue-500 text-[8px] font-bold text-white">
                +
              </span>
            </div>

            <div>
              <p
                className={`text-[11px] font-bold transition-colors duration-500 ${
                  active
                    ? "text-slate-800"
                    : "text-white group-hover:text-slate-800"
                }`}
              >
                People discovering you
              </p>

              <p
                className={`text-[8px] transition-colors duration-500 ${
                  active
                    ? "text-slate-400"
                    : "text-white/40 group-hover:text-slate-400"
                }`}
              >
                Targeted reach
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

// --------------------------------------------------
// WEBSITE VISUAL
// --------------------------------------------------

const WebsiteVisual = ({ active }) => {
  return (
    <div
      className={`absolute inset-4 top-5 bottom-[178px] flex flex-col overflow-hidden rounded-2xl border transition-all duration-500 lg:inset-x-5 lg:top-5 lg:bottom-[152px] ${
        active
          ? "border-slate-200 bg-white shadow-2xl shadow-blue-950/20"
          : "border-white/20 bg-white/[0.06] group-hover:border-slate-200 group-hover:bg-white group-hover:shadow-2xl"
      }`}
    >
      {/* Browser bar */}
      <div
        className={`flex h-8 shrink-0 items-center gap-1.5 border-b px-3 transition-colors duration-500 ${
          active
            ? "border-slate-100 bg-slate-50/80"
            : "border-white/10 bg-white/[0.04] group-hover:border-slate-100 group-hover:bg-slate-50/80"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-red-300" />
        <span className="h-2 w-2 rounded-full bg-yellow-300" />
        <span className="h-2 w-2 rounded-full bg-green-300" />

        <div
          className={`ml-2 flex h-5 flex-1 items-center gap-2 rounded-full px-2.5 transition-colors duration-500 ${
            active
              ? "bg-white shadow-sm"
              : "bg-white/10 group-hover:bg-white group-hover:shadow-sm"
          }`}
        >
          <FiGlobe
            className={`text-[9px] ${
              active
                ? "text-slate-400"
                : "text-white/40 group-hover:text-slate-400"
            }`}
          />

          <span
            className={`text-[8px] font-medium ${
              active
                ? "text-slate-600"
                : "text-white/60 group-hover:text-slate-600"
            }`}
          >
            yourbusiness.com
          </span>
        </div>

        <FiExternalLink
          className={`text-[10px] ${
            active
              ? "text-slate-400"
              : "text-white/40 group-hover:text-slate-400"
          }`}
        />
      </div>

      {/* Website content */}
      <div className="flex-1 overflow-hidden bg-white px-3.5 py-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-4.5 w-4.5 rounded bg-blue-500" />
            <div className="h-1.5 w-14 rounded-full bg-slate-900" />
          </div>

          <div className="hidden items-center gap-2.5 sm:flex">
            <span className="h-1 w-5 rounded-full bg-slate-200" />
            <span className="h-1 w-5 rounded-full bg-slate-200" />
            <span className="h-5 w-10 rounded-full bg-blue-500" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-[1.1fr_.9fr] items-center gap-3">
          <div>
            <div className="h-1 w-8 rounded-full bg-blue-500" />
            <div className="mt-2 h-3.5 w-[90%] rounded-full bg-slate-900" />
            <div className="mt-1.5 h-3.5 w-[70%] rounded-full bg-slate-900" />

            <div className="mt-2.5 h-1.5 w-[85%] rounded-full bg-slate-200" />
            <div className="mt-1.5 h-1.5 w-[60%] rounded-full bg-slate-200" />

            <div className="mt-3 flex gap-1.5">
              <div className="h-6 w-16 rounded-full bg-blue-500" />
              <div className="h-6 w-14 rounded-full border border-slate-200" />
            </div>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-blue-400 to-blue-600">
            <div className="absolute bottom-1.5 left-1.5 right-1.5 rounded-lg bg-white/20 p-1.5 backdrop-blur-sm">
              <div className="h-1 w-10 rounded-full bg-white" />
              <div className="mt-1 h-0.5 w-14 rounded-full bg-white/60" />
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1.5">
          <div className="rounded-lg bg-slate-50 p-2">
            <div className="h-3.5 w-3.5 rounded bg-blue-100" />
            <div className="mt-1.5 h-1 w-7 rounded-full bg-slate-300" />
          </div>

          <div className="rounded-lg bg-slate-50 p-2">
            <div className="h-3.5 w-3.5 rounded bg-blue-100" />
            <div className="mt-1.5 h-1 w-7 rounded-full bg-slate-300" />
          </div>

          <div className="rounded-lg bg-blue-50 p-2">
            <div className="h-3.5 w-3.5 rounded bg-blue-500" />
            <div className="mt-1.5 h-1 w-7 rounded-full bg-blue-300" />
          </div>
        </div>
      </div>

      {/* Clear message */}
      <div className="absolute bottom-2.5 right-2.5 rounded-xl border border-white/80 bg-white/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
        <div className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-500">
            <FaCheck className="text-[8px]" />
          </span>

          <div>
            <p className="text-[9px] font-bold text-slate-800">
              Clear in seconds
            </p>
            <p className="text-[7px] text-slate-400">
              No confusion. No guessing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --------------------------------------------------
// TRUST VISUAL
// --------------------------------------------------

const TrustVisual = ({ active }) => {
  return (
    <div className="absolute inset-x-6 top-8 bottom-[178px] lg:inset-x-8 lg:top-10 lg:bottom-[152px]">
      <div className="flex items-start justify-between">
        <div>
          <p
            className={`text-[10px] font-bold uppercase tracking-[0.22em] ${
              active
                ? "text-slate-400"
                : "text-white/40 group-hover:text-slate-400"
            }`}
          >
            First impression
          </p>

          <div
            className={`mt-1.5 text-5xl font-black leading-none tracking-[-0.08em] transition-colors duration-500 lg:text-6xl ${
              active
                ? "text-slate-900"
                : "text-white group-hover:text-slate-900"
            }`}
          >
            4.9
          </div>

          <div className="mt-1 text-base tracking-wide text-blue-500">
            ★★★★★
          </div>
        </div>

        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-500 lg:h-18 lg:w-18 ${
            active
              ? "bg-blue-50 text-blue-500"
              : "bg-white/10 text-white group-hover:bg-blue-50 group-hover:text-blue-500"
          }`}
        >
          <FiShield className="text-2xl" />
        </div>
      </div>

      <div
        className={`absolute bottom-0 left-0 right-0 rounded-2xl border p-3 transition-all duration-500 ${
          active
            ? "border-slate-200 bg-white shadow-xl shadow-slate-900/10"
            : "border-white/10 bg-white/[0.06] group-hover:border-slate-200 group-hover:bg-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p
              className={`text-[11px] font-bold ${
                active
                  ? "text-slate-800"
                  : "text-white group-hover:text-slate-800"
              }`}
            >
              Looks professional.
            </p>

            <p
              className={`mt-0.5 text-[9px] ${
                active
                  ? "text-slate-400"
                  : "text-white/40 group-hover:text-slate-400"
              }`}
            >
              Clear • Reliable • Worth trusting
            </p>
          </div>

          <div className="flex -space-x-2">
            <span className="h-7 w-7 rounded-full border-2 border-white bg-slate-200" />
            <span className="h-7 w-7 rounded-full border-2 border-white bg-slate-300" />
            <span className="h-7 w-7 rounded-full border-2 border-white bg-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

// --------------------------------------------------
// CONVERSION VISUAL
// --------------------------------------------------

const ConversionVisual = ({ active }) => {
  return (
    <div className="absolute inset-x-6 top-7 bottom-[178px] lg:inset-x-8 lg:top-9 lg:bottom-[152px]">
      <p
        className={`text-[10px] font-bold uppercase tracking-[0.22em] ${
          active ? "text-slate-400" : "text-white/40 group-hover:text-slate-400"
        }`}
      >
        The next step
      </p>

      <div className="mt-4 flex items-center justify-center gap-2.5">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 lg:h-14 lg:w-14 ${
            active
              ? "border-slate-200 bg-white text-slate-600 shadow-sm"
              : "border-white/20 bg-white/5 text-white group-hover:border-slate-200 group-hover:bg-white group-hover:text-slate-600"
          }`}
        >
          <FiGlobe className="text-base" />
        </div>

        <div
          className={`h-px w-8 transition-colors duration-500 ${
            active ? "bg-blue-300" : "bg-white/30 group-hover:bg-blue-300"
          }`}
        />

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 lg:h-14 lg:w-14 ${
            active
              ? "bg-blue-50 text-blue-500"
              : "bg-white/10 text-white group-hover:bg-blue-50 group-hover:text-blue-500"
          }`}
        >
          <CustomMousePointer className="text-base" />
        </div>

        <div
          className={`flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-white shadow-md ${
            active ? "animate-pulse" : ""
          }`}
        >
          <FaArrowRight className="text-[10px]" />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3.5">
        <div
          className={`rounded-2xl border p-3 transition-all duration-500 ${
            active
              ? "border-slate-200 bg-white shadow-lg"
              : "border-white/10 bg-white/[0.06] group-hover:border-slate-200 group-hover:bg-white"
          }`}
        >
          <FiPhone
            className={`text-base ${
              active ? "text-blue-500" : "text-white group-hover:text-blue-500"
            }`}
          />

          <p
            className={`mt-1.5 text-[11px] font-bold ${
              active
                ? "text-slate-800"
                : "text-white group-hover:text-slate-800"
            }`}
          >
            Call
          </p>

          <p
            className={`text-[8px] ${
              active
                ? "text-slate-400"
                : "text-white/40 group-hover:text-slate-400"
            }`}
          >
            Talk directly
          </p>
        </div>

        <div
          className={`rounded-2xl border p-3 transition-all duration-500 ${
            active
              ? "border-slate-200 bg-white shadow-lg"
              : "border-white/10 bg-white/[0.06] group-hover:border-slate-200 group-hover:bg-white"
          }`}
        >
          <FiMessageCircle
            className={`text-base ${
              active ? "text-blue-500" : "text-white group-hover:text-blue-500"
            }`}
          />

          <p
            className={`mt-1.5 text-[11px] font-bold ${
              active
                ? "text-slate-800"
                : "text-white group-hover:text-slate-800"
            }`}
          >
            Message
          </p>

          <p
            className={`text-[8px] ${
              active
                ? "text-slate-400"
                : "text-white/40 group-hover:text-slate-400"
            }`}
          >
            Start chat
          </p>
        </div>
      </div>
    </div>
  );
};

// --------------------------------------------------
// CARD
// --------------------------------------------------

const ProcessCard = ({ title, description, type, featured }) => {
  const isMobileLayout = useIsMobile(1260);
  const { ref, inView } = useInView({ threshold: 0.25 });

  const mobileActive = isMobileLayout && inView;

  const baseClass =
    "group relative isolate overflow-hidden rounded-3xl transition-all duration-500 ease-out";

  // Tighter card heights
  const standardHeight = featured
    ? "min-h-[500px] lg:min-h-[540px]"
    : "min-h-[470px] lg:min-h-[500px]";

  // IMPORTANT:
  // Mobile starts white. Desktop starts blue.
  const cardState = isMobileLayout
    ? mobileActive
      ? "z-30 scale-[1.01] bg-white shadow-2xl shadow-blue-950/25 ring-2 ring-white ring-offset-2 ring-offset-blue-500"
      : "bg-white shadow-xl shadow-blue-950/10"
    : "bg-blue-500 shadow-2xl shadow-blue-950/30 hover:z-30 lg:hover:scale-[1.015] lg:hover:bg-white lg:hover:shadow-2xl lg:hover:ring-2 lg:hover:ring-white/70 lg:hover:ring-offset-2 lg:hover:ring-offset-blue-500";

  const textColor = mobileActive
    ? "text-slate-900"
    : "text-white group-hover:text-slate-900";

  const descriptionColor = mobileActive
    ? "text-slate-600"
    : "text-white/80 group-hover:text-slate-600";

  if (featured) {
    return (
      <div
        ref={ref}
        className={`${baseClass} ${standardHeight} ${cardState}`}
      >
        {/* Visual */}
        <WebsiteVisual active={mobileActive || !isMobileLayout} />

        {/* Desktop hover fade / Mobile white protection */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 transition-all duration-500 ${
            isMobileLayout
              ? "bg-gradient-to-t from-white via-white/95 to-transparent"
              : "bg-gradient-to-t from-white via-white/95 to-transparent"
          }`}
        />

        {/* Text */}
        <div className="absolute bottom-5 left-6 right-6 z-30 lg:bottom-6 lg:left-7 lg:right-7">
          <h3 className="mb-1 text-2xl font-semibold leading-tight text-slate-900">
            {title}
          </h3>

          <p className="max-w-xl text-sm leading-5 text-slate-600">
            {description}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`${baseClass} ${standardHeight} ${cardState}`}
    >
      {/* Background glow */}
      <div
        className={`pointer-events-none absolute -right-24 -top-24 z-0 h-64 w-64 rounded-full blur-3xl transition-all duration-700 ${
          mobileActive
            ? "bg-blue-100/60"
            : "bg-blue-400/20 group-hover:bg-blue-100/80"
        }`}
      />

      {/* Visuals */}
      {type === "ads" && <AdsVisual active={mobileActive} />}
      {type === "trust" && <TrustVisual active={mobileActive} />}
      {type === "conversion" && (
        <ConversionVisual active={mobileActive} />
      )}

      {/* Text protection */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 transition-all duration-500 ${
          isMobileLayout
            ? "bg-gradient-to-t from-white via-white/95 to-transparent"
            : "bg-gradient-to-t from-blue-500 via-blue-500/95 to-transparent group-hover:from-white group-hover:via-white/95"
        }`}
      />

      {/* Text */}
      <div className="absolute bottom-5 left-6 right-6 z-30 lg:bottom-6 lg:left-7 lg:right-7">
        <h3
          className={`mb-1 text-2xl font-semibold leading-tight ${textColor}`}
        >
          {title}
        </h3>

        <p className={`max-w-xl text-sm leading-5 ${descriptionColor}`}>
          {description}
        </p>
      </div>
    </div>
  );
};

// --------------------------------------------------
// SECTION
// --------------------------------------------------

const Howwework = () => {
  return (
    <section className="relative overflow-hidden bg-blue-500">
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-700/30 blur-3xl" />

      <div className="relative mx-auto flex max-w-[1700px] flex-col lg:flex-row">
        {/* LEFT */}
        <div className="flex w-full flex-col justify-center px-8 py-12 sm:px-10 lg:w-2/5 lg:px-16 lg:py-16">
          <div className="border-l-4 border-white/80 pl-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-white/70">
              Our process
            </p>

           <h2 className="text-5xl font-black uppercase leading-[0.85] tracking-tighter text-white sm:text-6xl md:text-7xl">
  <span className="block">HOW</span>

  <span className="mt-3 block bg-gradient-to-r from-white via-white to-white/20 bg-clip-text text-transparent">
    WE SOLVE
  </span>

  <span className="mt-3 block bg-gradient-to-r from-white via-white to-white/20 bg-clip-text text-transparent">
    YOUR
  </span>

  <span className="mt-3 block bg-gradient-to-r from-white via-white to-white/20 bg-clip-text text-transparent">
    PROBLEMS.
  </span>
</h2>
          </div>

          <p className="mt-7 max-w-lg text-lg leading-7 text-white/90 lg:text-xl">
            Your customers need to find you, understand you, trust you, and
            know what to do next. That is what we focus on.
          </p>

          <Link
            to="/contactus"
            className="group mt-7 flex w-fit items-center gap-3 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-blue-500 shadow-xl transition-all duration-300 hover:bg-blue-700 hover:text-white"
          >
            Get Started

            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* RIGHT */}
        <div className="w-full px-6 pb-12 sm:px-8 lg:w-3/5 lg:px-12 lg:py-16">
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
            <ProcessCard {...processSteps[0]} />

            <ProcessCard {...processSteps[1]} featured />

            <ProcessCard {...processSteps[2]} />

            <ProcessCard {...processSteps[3]} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Howwework;

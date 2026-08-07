import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const services = [
  {
    id: "ads",
    number: "01",
    eyebrow: "GET FOUND",
    title: "Meta Ads",
    description:
      "We put your business in front of the right audience and turn attention into genuine enquiries.",
    stages: [
      {
        title: "Reach",
        label: "ATTENTION",
        detail: "The right people see you.",
      },
      {
        title: "Engage",
        label: "INTEREST",
        detail: "They stop, explore and respond.",
      },
      {
        title: "Convert",
        label: "ENQUIRY",
        detail: "Interest becomes an opportunity.",
      },
    ],
  },
  {
    id: "website",
    number: "02",
    eyebrow: "GET CHOSEN",
    title: "Websites + UI/UX",
    description:
      "We create clear, modern digital experiences that help visitors understand your business and take action.",
    stages: [
      {
        title: "Understand",
        label: "CLARITY",
        detail: "People immediately know what you do.",
      },
      {
        title: "Believe",
        label: "TRUST",
        detail: "The experience gives them confidence.",
      },
      {
        title: "Act",
        label: "ACTION",
        detail: "The next step feels obvious.",
      },
    ],
  },
];

function AdsSystem({ active, setActive }) {
  const stage = services[0].stages[active];

  return (
    <div className="relative w-full overflow-hidden rounded-[26px] border border-slate-800 bg-[#0c0e12] p-5 sm:p-6">
      {/* header */}
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/30">
            Campaign flow
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Attention → Enquiry
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
          <span className="text-[9px] font-medium text-white/30">
            ACTIVE
          </span>
        </div>
      </div>

      {/* visual */}
      <div className="relative mt-5 h-[190px] sm:h-[210px]">
        {/* horizontal guide */}
        <div className="absolute left-4 right-4 top-1/2 h-px bg-white/[0.07]" />

        {/* animated path */}
        <svg
          viewBox="0 0 600 180"
          className="absolute inset-0 h-full w-full overflow-visible"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M 30 125 C 130 125, 135 75, 270 90 S 420 110, 570 35"
            fill="none"
            stroke="rgba(59,130,246,.18)"
            strokeWidth="2"
          />

          <motion.path
            d="M 30 125 C 130 125, 135 75, 270 90 S 420 110, 570 35"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="6 9"
            animate={{ strokeDashoffset: [0, -30] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </svg>

        {/* stages */}
        <div className="absolute inset-0 flex items-center justify-between px-1">
          {services[0].stages.map((item, index) => {
            const selected = active === index;

            return (
              <button
                key={item.label}
                onMouseEnter={() => setActive(index)}
                onClick={() => setActive(index)}
                className="relative z-10 outline-none"
              >
                <motion.div
                  animate={{
                    y: selected ? -7 : 0,
                  }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col items-center"
                >
                  {/* node */}
                  <div
                    className={`relative flex h-[58px] w-[58px] items-center justify-center rounded-2xl border transition-all duration-300 sm:h-[66px] sm:w-[66px] ${
                      selected
                        ? "border-blue-400/60 bg-blue-500/10 shadow-[0_0_35px_rgba(59,130,246,.16)]"
                        : "border-white/10 bg-white/[0.025]"
                    }`}
                  >
                    <div
                      className={`h-3 w-3 rounded-full transition-all duration-300 ${
                        selected
                          ? "bg-blue-400 shadow-[0_0_18px_rgba(96,165,250,.9)]"
                          : "bg-white/20"
                      }`}
                    />

                    {selected && (
                      <motion.div
                        initial={{ scale: 0.7, opacity: 0.8 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-0 rounded-2xl border border-blue-400/40"
                      />
                    )}
                  </div>

                  <p
                    className={`mt-3 text-[9px] font-black tracking-[0.16em] transition-colors ${
                      selected
                        ? "text-blue-400"
                        : "text-white/35"
                    }`}
                  >
                    {item.label}
                  </p>
                </motion.div>
              </button>
            );
          })}
        </div>
      </div>

      {/* active detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={stage.title}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="border-t border-white/[0.07] pt-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">
                {stage.title}
              </p>
              <p className="mt-1 text-[10px] text-white/35">
                {stage.detail}
              </p>
            </div>

            <span className="font-mono text-[9px] text-blue-400">
              0{active + 1} / 03
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function WebsiteSystem({ active, setActive }) {
  const stage = services[1].stages[active];

  return (
    <div className="relative w-full overflow-hidden rounded-[26px] border border-slate-200 bg-white p-5 sm:p-6">
      {/* header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-400">
            Experience flow
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-900">
            Clarity → Action
          </p>
        </div>

        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-slate-200" />
          <span className="h-2 w-2 rounded-full bg-slate-200" />
          <span className="h-2 w-2 rounded-full bg-slate-200" />
        </div>
      </div>

      {/* visual */}
      <div className="relative mt-5 h-[190px] sm:h-[210px]">
        {/* browser */}
        <motion.div
          animate={{
            y: active === 0 ? 5 : active === 1 ? 0 : -5,
            scale: active === 2 ? 1.015 : 1,
          }}
          transition={{ duration: 0.5, ease }}
          className="absolute left-[4%] right-[4%] top-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_15px_40px_rgba(15,23,42,.08)]"
        >
          {/* browser bar */}
          <div className="flex h-7 items-center gap-1.5 border-b border-slate-100 px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />

            <div className="ml-3 h-3 flex-1 rounded-full bg-slate-50" />
          </div>

          <div className="p-5">
            {/* nav */}
            <div className="flex items-center justify-between">
              <div className="h-2 w-10 rounded-full bg-slate-900" />

              <div className="flex gap-2">
                <span className="h-1 w-6 rounded bg-slate-200" />
                <span className="h-1 w-6 rounded bg-slate-200" />
                <span className="h-1 w-6 rounded bg-slate-200" />
              </div>
            </div>

            {/* content */}
            <div className="mt-7 grid grid-cols-[1fr_80px] gap-5">
              <div>
                <motion.div
                  animate={{
                    width:
                      active === 0
                        ? "55%"
                        : active === 1
                        ? "72%"
                        : "85%",
                  }}
                  className="h-1.5 rounded-full bg-violet-500"
                />

                <p className="mt-3 text-2xl font-black leading-[0.85] tracking-[-0.06em] text-slate-950">
                  Make your
                  <br />
                  business
                  <br />
                  <span className="text-violet-500">
                    understood.
                  </span>
                </p>

                <div className="mt-4 h-5 w-16 rounded-full bg-slate-950" />
              </div>

              <motion.div
                animate={{
                  height:
                    active === 0
                      ? 55
                      : active === 1
                      ? 70
                      : 82,
                }}
                className="rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500"
              />
            </div>
          </div>
        </motion.div>

        {/* floating trust/action indicators */}
        <motion.div
          animate={{
            x: active === 0 ? 0 : active === 1 ? 8 : 16,
            opacity: active === 0 ? 0.5 : 1,
          }}
          className="absolute bottom-2 left-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            <span className="text-[8px] font-black tracking-widest text-slate-500">
              TRUST
            </span>
          </div>
        </motion.div>
      </div>

      {/* stages */}
      <div className="border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between">
          {services[1].stages.map((item, index) => {
            const selected = active === index;

            return (
              <React.Fragment key={item.label}>
                <button
                  onMouseEnter={() => setActive(index)}
                  onClick={() => setActive(index)}
                  className="group outline-none"
                >
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{
                        rotate: selected ? 45 : 0,
                        scale: selected ? 1.08 : 1,
                        backgroundColor: selected
                          ? "#7c3aed"
                          : "#f8fafc",
                      }}
                      transition={{ duration: 0.3 }}
                      className="h-7 w-7 rounded-lg border border-slate-200"
                    />

                    <span
                      className={`hidden text-[9px] font-black tracking-[0.14em] sm:block ${
                        selected
                          ? "text-violet-600"
                          : "text-slate-400"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </button>

                {index < 2 && (
                  <div className="mx-2 h-px flex-1 bg-slate-200" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stage.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-3 flex items-center justify-between"
          >
            <div>
              <p className="text-xs font-bold text-slate-900">
                {stage.title}
              </p>

              <p className="mt-1 text-[10px] text-slate-400">
                {stage.detail}
              </p>
            </div>

            <span className="font-mono text-[9px] text-violet-500">
              0{active + 1} / 03
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ServiceRow({ service }) {
  const [active, setActive] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.75,
        ease,
      }}
      className="grid gap-10 border-t border-slate-200 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-20"
    >
      {/* left */}
      <div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-slate-400">
            {service.number}
          </span>

          <span
            className={`h-px w-8 ${
              service.id === "ads"
                ? "bg-blue-500"
                : "bg-violet-500"
            }`}
          />
        </div>

        <p
          className={`mt-8 text-[10px] font-bold uppercase tracking-[0.3em] ${
            service.id === "ads"
              ? "text-blue-600"
              : "text-violet-600"
          }`}
        >
          {service.eyebrow}
        </p>

        <h3 className="mt-3 text-5xl font-black tracking-[-0.07em] text-slate-950 sm:text-6xl">
          {service.title}
        </h3>

        <p className="mt-5 max-w-md text-base leading-7 text-slate-500">
          {service.description}
        </p>

        {/* stage selector */}
        <div className="mt-8 flex gap-2">
          {service.stages.map((stage, index) => (
            <button
              key={stage.label}
              onMouseEnter={() => setActive(index)}
              onClick={() => setActive(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === index
                  ? service.id === "ads"
                    ? "w-10 bg-blue-500"
                    : "w-10 bg-violet-500"
                  : "w-5 bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {/* visual */}
      <div>
        {service.id === "ads" ? (
          <AdsSystem
            active={active}
            setActive={setActive}
          />
        ) : (
          <WebsiteSystem
            active={active}
            setActive={setActive}
          />
        )}
      </div>
    </motion.div>
  );
}

export default function WhatWeDo() {
  return (
    <section
      id="services"
      className="bg-[#f5f5f2] py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.75,
            ease,
          }}
        >
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-500" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
              What we do
            </span>
          </div>

          <h2 className="mt-7 max-w-4xl text-6xl font-black leading-[0.82] tracking-[-0.08em] text-slate-950 sm:text-8xl lg:text-[7.5rem]">
            Get found.
            <br />
            <span className="text-slate-300">
              Get chosen.
            </span>
          </h2>

          <p className="mt-8 max-w-lg text-base leading-7 text-slate-500 sm:text-lg">
            We work on the two parts of your digital presence
            that matter most — bringing people in and giving
            them a reason to choose you.
          </p>
        </motion.div>

        {/* services */}
        <div className="mt-20 sm:mt-28 lg:mt-36">
          {services.map((service) => (
            <ServiceRow
              key={service.id}
              service={service}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
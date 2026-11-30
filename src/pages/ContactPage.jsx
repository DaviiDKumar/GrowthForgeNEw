import React, { useState, useRef } from "react";
import {
  FaPhone,
  FaWhatsapp,
  FaRegEnvelope,
  FaRegClock,
} from "react-icons/fa";
import { FiInstagram, FiLinkedin, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const ContactMPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef(null);

  const handleWhatsapp = () => {
    window.open("https://wa.me/919999999999", "_blank", "noopener,noreferrer");
  };

  const handleBookCall = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New enquiry from ${formData.name}${formData.business ? ` (${formData.business})` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nBusiness: ${formData.business || "N/A"}\nService: ${formData.service || "N/A"}\n\n${formData.message}`
    );
    window.location.href = `mailto:dk7641@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      business: "",
      service: "",
      message: "",
    });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-white text-slate-900">
      {/* =====================================================
          BACKGROUND GRID
      ====================================================== */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(#EEF1F6 1px, transparent 1px), linear-gradient(90deg, #EEF1F6 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Blue glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-3xl" />

      {/* =====================================================
          PAGE CONTENT
      ====================================================== */}
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* =====================================================
            HEADER
        ====================================================== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <div className="mb-7 flex items-center gap-3">
            <div className="h-px w-10 bg-[#0356C9]" />

            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.35em] text-[#0356C9]">
              Contact / 01
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-5xl font-black uppercase leading-[0.88] tracking-[-0.055em] text-slate-900 sm:text-6xl md:text-7xl lg:text-8xl">
                LET'S
                <br />
                <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-300 bg-clip-text text-transparent">
                  WORK TOGETHER.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="border-l-2 border-[#0356C9] pl-5 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
                Have a business that needs to be discovered, understood, and
                trusted online? Tell us where you are and what you want to
                achieve.
              </p>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            MAIN CONTACT AREA
        ====================================================== */}
        <div className="mt-20 grid gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-16">
          {/* ===================================================
              LEFT
          ==================================================== */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="lg:col-span-5"
          >
            {/* Main contact card */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9">
              {/* Decorative grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(#E8ECF2 1px, transparent 1px), linear-gradient(90deg, #E8ECF2 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              <div className="relative">
                {/* Profile */}
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-white shadow-lg">
                    <img
                      src="/prof.jpg"
                      alt="DataTechService"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-[#0356C9]">
                      Start a conversation
                    </p>

                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      Speak with our team
                    </p>
                  </div>
                </div>

                <h2 className="mt-9 font-display text-3xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-slate-900 sm:text-4xl">
                  Have a project
                  <br />
                  <span className="text-slate-300">in mind?</span>
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
                  Whether you need better advertising, a stronger website, or
                  a complete digital system, let's talk about what your
                  business actually needs.
                </p>

                {/* CTA buttons */}
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleBookCall}
                    className="group flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#0356C9] cursor-pointer"
                  >
                    Book a Call
                    <FaPhone className="text-xs transition-transform duration-300 group-hover:rotate-12" />
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsapp}
                    className="group flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-green-500 hover:bg-green-500 hover:text-white"
                  >
                    WhatsApp
                    <FaWhatsapp className="text-sm transition-transform duration-300 group-hover:scale-110" />
                  </button>
                </div>
              </div>
            </div>

            {/* =================================================
                CONTACT DETAILS
            ================================================== */}
            <div className="mt-12">
              <div className="mb-5 flex items-center gap-3">
                <div className="h-px w-8 bg-slate-300" />

                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-slate-400">
                  Direct Contact
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {/* Email */}
                <a
                  href="mailto:dk7641@gmail.com"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0356C9] hover:shadow-[0_20px_50px_rgba(15,23,42,0.07)]"
                >
                  <div className="flex items-start justify-between">
                    <FaRegEnvelope className="text-xl text-[#0356C9]" />

                    <FiArrowRight className="text-sm text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0356C9]" />
                  </div>

                  <p className="mt-7 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold text-slate-700">
                    dk7641@gmail.com
                  </p>
                </a>

                {/* Hours */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <FaRegClock className="text-xl text-[#0356C9]" />

                  <p className="mt-7 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Working Hours
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    Mon – Sat · 9AM – 6PM
                  </p>
                </div>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/growthforge.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#0356C9] hover:shadow-[0_20px_50px_rgba(15,23,42,0.07)]"
                >
                  <div className="flex items-start justify-between">
                    <FiInstagram className="text-xl text-[#0356C9]" />

                    <FiArrowRight className="text-sm text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0356C9]" />
                  </div>

                  <p className="mt-7 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Instagram
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    @growthforge.in
                  </p>
                </a>

                {/* LinkedIn */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start justify-between">
                    <FiLinkedin className="text-xl text-[#0356C9]" />
                  </div>

                  <p className="mt-7 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                    LinkedIn
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    DataTechService
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ===================================================
              RIGHT — FORM
          ==================================================== */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_25px_80px_rgba(15,23,42,0.06)] sm:p-10 lg:p-12">
              {/* Form header */}
              <div className="mb-10">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-[#0356C9]">
                  Contact / 02
                </p>

                <h2 className="mt-3 font-display text-4xl font-black uppercase leading-[0.92] tracking-[-0.04em] text-slate-900 sm:text-5xl">
                  TELL US
                  <br />
                  <span className="text-slate-300">ABOUT YOUR BUSINESS.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-slate-500">
                  Give us a little context. We'll take it from there.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name */}
                <div className="group relative">
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-400"
                  >
                    Your Name
                  </label>

                  <input
                    ref={nameInputRef}
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    className="w-full border-0 border-b border-slate-200 bg-transparent px-0 py-3 text-base text-slate-900 outline-none placeholder:text-slate-300 focus:border-transparent"
                  />

                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#0356C9] transition-all duration-300 group-focus-within:w-full" />
                </div>

                {/* Email */}
                <div className="group relative">
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-400"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="you@business.com"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    className="w-full border-0 border-b border-slate-200 bg-transparent px-0 py-3 text-base text-slate-900 outline-none placeholder:text-slate-300 focus:border-transparent"
                  />

                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#0356C9] transition-all duration-300 group-focus-within:w-full" />
                </div>

                {/* Business */}
                <div className="group relative">
                  <label
                    htmlFor="business"
                    className="mb-2 block font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-400"
                  >
                    Business / Company
                  </label>

                  <input
                    id="business"
                    type="text"
                    placeholder="Your business name"
                    value={formData.business}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, business: e.target.value }));
                    }}
                    className="w-full border-0 border-b border-slate-200 bg-transparent px-0 py-3 text-base text-slate-900 outline-none placeholder:text-slate-300 focus:border-transparent"
                  />

                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#0356C9] transition-all duration-300 group-focus-within:w-full" />
                </div>

                {/* What do you need */}
                <div className="group relative">
                  <label
                    htmlFor="service"
                    className="mb-2 block font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-400"
                  >
                    What do you need?
                  </label>

                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, service: e.target.value }));
                    }}
                    className="w-full appearance-none border-0 border-b border-slate-200 bg-transparent px-0 py-3 text-base text-slate-700 outline-none focus:border-transparent"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option>Meta Ads</option>
                    <option>Website</option>
                    <option>Meta Ads + Website</option>
                    <option>Complete Digital Presence</option>
                    <option>Something else</option>
                  </select>

                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#0356C9] transition-all duration-300 group-focus-within:w-full" />
                </div>

                {/* Message */}
                <div className="group relative">
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-400"
                  >
                    Tell us more
                  </label>

                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your business, your current situation, or what you're trying to achieve..."
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                    }}
                    className="w-full resize-none border-0 border-b border-slate-200 bg-transparent px-0 py-3 text-base leading-7 text-slate-900 outline-none placeholder:text-slate-300 focus:border-transparent"
                  />

                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#0356C9] transition-all duration-300 group-focus-within:w-full" />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full cursor-pointer items-center justify-between rounded-full bg-[#0356C9] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-slate-900"
                >
                  <span>Send Message</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                    <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </button>

                <p className="text-center font-mono text-[8px] uppercase tracking-[0.2em] text-slate-300">
                  {submitted
                    ? "Your email client has been opened to send your message."
                    : "We'll get back to you as soon as possible."}
                </p>
              </form>
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ====================================================== */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-20 border-y border-slate-200 py-7 sm:mt-24"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-lg font-semibold tracking-tight text-slate-700 sm:text-xl">
              Get discovered.
              <span className="mx-2 text-slate-300">→</span>
              Make it clear.
              <span className="mx-2 text-slate-300">→</span>
              Build trust.
              <span className="mx-2 text-slate-300">→</span>
              Get enquiries.
            </p>

            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400">
              DataTechService / Contact
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactMPage;
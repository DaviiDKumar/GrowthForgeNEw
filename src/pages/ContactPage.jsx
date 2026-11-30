import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import {
  ChevronRight,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "../config/site";
import { openWhatsappChat, submitContactMessage } from "../lib/contactForm";

const ContactMPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    work: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const nameInputRef = useRef(null);

  const handleWhatsapp = () => {
    openWhatsappChat();
  };

  const handleBookCall = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    setSending(true);
    setSubmitted(false);
    setError("");

    try {
      await submitContactMessage(formData);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        work: "",
        message: "",
      });
    } catch (err) {
      setError(err.message || "Could not send message. Please try WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  const updateField = (field, value) => {
    setSubmitted(false);
    setError("");
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-[#08090A] text-[#F1F0ED]">
      <div className="mx-auto max-w-[1400px] px-6 pb-28 sm:px-10 lg:px-16">
        {/* BREADCRUMB */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 pt-28 text-xs text-[#777873]"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight size={13} />
          <span className="text-[#D4D2CC]">Contact</span>
        </nav>

        <div className="grid gap-14 pt-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Panel */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#92928D]">
                <span className="h-px w-10 bg-[#777873]" />
                Typically replies within 24 hours
              </div>

              <h1 className="mt-8 font-display text-[clamp(2.75rem,6.5vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                Start your project<span className="text-[#777873]">.</span>
              </h1>

              <p className="mt-6 text-base leading-8 text-[#A5A49F]">
                Have a business that needs to be discovered, understood, and
                trusted online? Pick what you need and send us a brief.
              </p>

              <div className="mt-10 border border-white/10 bg-[#101112] p-7">
                <div className="flex items-center gap-4">
                  <img
                    src="/prof.jpg"
                    alt="GrowthBasket"
                    width={96}
                    height={96}
                    className="h-12 w-12 rounded-full border border-white/15 object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#F1F0ED]">
                      Speak directly with our team
                    </p>
                    <p className="text-xs text-[#777873]">
                      Direct brief &amp; project review
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleBookCall}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#EAE9E5] px-5 py-3 text-xs font-medium text-[#111210] transition-colors hover:bg-white"
                  >
                    <Phone className="size-3.5" />
                    Send a brief
                  </button>
                  {siteConfig.contact.whatsappHref && (
                    <button
                      type="button"
                      onClick={handleWhatsapp}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-medium text-[#EAE9E5] transition-colors hover:border-white/50 hover:text-white"
                    >
                      <MessageCircle className="size-3.5" />
                      WhatsApp
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/10 border border-white/10 bg-[#101112]">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center justify-between px-6 py-4 text-sm transition-colors hover:bg-white/[0.03]"
              >
                <span className="flex items-center gap-3 text-[#92928D]">
                  <Mail className="size-4 text-[#D4D2CC]" />
                  Email
                </span>
                <span className="font-mono text-xs text-[#EAE9E5]">
                  {siteConfig.contact.email}
                </span>
              </a>
              <a
                href={siteConfig.contact.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-6 py-4 text-sm transition-colors hover:bg-white/[0.03]"
              >
                <span className="flex items-center gap-3 text-[#92928D]">
                  <Instagram className="size-4 text-[#D4D2CC]" />
                  Instagram
                </span>
                <span className="font-mono text-xs text-[#EAE9E5]">
                  @growthbasket.in
                </span>
              </a>
            </div>
          </div>

          {/* Right Panel — Brief Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-10 rounded-2xl p-6 sm:p-10"
            >
              <div>
                <p className="text-[12px] uppercase tracking-widest text-blue-300 lg:text-sm">
                  Fill The Form To Reach Out
                </p>
                <h2 className="iceland text-5xl font-extrabold text-white/90">
                  Write Us Your Message
                </h2>
              </div>

              {/* Name Input */}
              <div className="relative">
                <input
                  ref={nameInputRef}
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="peer w-full bg-transparent py-3 text-white placeholder-gray-400 focus:outline-none"
                  required
                />
                <span className="absolute bottom-0 left-0 h-[1px] w-full bg-white" />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 peer-focus:w-full" />
              </div>

              {/* Email Input */}
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="peer w-full bg-transparent py-3 text-white placeholder-gray-400 focus:outline-none"
                  required
                />
                <span className="absolute bottom-0 left-0 h-[1px] w-full bg-white" />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 peer-focus:w-full" />
              </div>

              {/* Work Needed Input */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="What Work Needs To Be Done? (e.g. Website, Meta Ads, SEO)"
                  value={formData.work}
                  onChange={(e) => updateField("work", e.target.value)}
                  className="peer w-full bg-transparent py-3 text-white placeholder-gray-400 focus:outline-none"
                  required
                />
                <span className="absolute bottom-0 left-0 h-[1px] w-full bg-white" />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 peer-focus:w-full" />
              </div>

              {/* Message Textarea */}
              <div className="relative">
                <textarea
                  placeholder="Your Message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="peer w-full resize-none bg-transparent py-3 text-white placeholder-gray-400 focus:outline-none"
                  required
                />
                <span className="absolute bottom-0 left-0 h-[1px] w-full bg-white" />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-300 peer-focus:w-full" />
              </div>

              {/* Submit & WhatsApp Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="group relative w-full cursor-pointer overflow-hidden rounded-lg border border-black bg-blue-500 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="absolute inset-0 -translate-x-full bg-blue-800 transition-transform duration-300 group-hover:translate-x-0" />
                  <span className="iceland relative flex items-center justify-center gap-2 text-xl transition-colors duration-300">
                    {sending ? "Sending..." : "Send Message"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openWhatsappChat(formData)}
                  className="group relative w-full cursor-pointer overflow-hidden rounded-lg border border-black bg-[#16A34A] px-4 py-2 text-white"
                >
                  <span className="absolute inset-0 -translate-x-full bg-[#075E54] transition-transform duration-300 group-hover:translate-x-0" />
                  <span className="iceland relative flex items-center justify-center gap-2 text-xl transition-colors duration-300">
                    Chat on WhatsApp <FaWhatsapp />
                  </span>
                </button>
              </div>

              {submitted && (
                <p className="text-sm text-emerald-300">
                  Message sent! We have received your details and will reply soon.
                </p>
              )}

              {error && (
                <p className="text-sm text-red-400">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactMPage;

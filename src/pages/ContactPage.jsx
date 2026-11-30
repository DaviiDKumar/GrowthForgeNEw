import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "../config/site";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const serviceOptions = [
  "Meta Ads Setup",
  "Web Development",
  "SEO & Search Visibility",
  "UI/UX Design",
  "Conversion Optimisation",
  "Complete Digital Presence",
];

const ContactMPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    service: "Meta Ads Setup",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const nameInputRef = useRef(null);

  const handleWhatsapp = () => {
    if (!siteConfig.contact.whatsappHref) return;
    window.open(siteConfig.contact.whatsappHref, "_blank", "noopener,noreferrer");
  };

  const handleBookCall = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New enquiry from ${formData.name}${
        formData.business ? ` (${formData.business})` : ""
      }`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nBusiness: ${
        formData.business || "N/A"
      }\nService: ${formData.service || "N/A"}\n\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData((prev) => ({
      ...prev,
      name: "",
      email: "",
      business: "",
      message: "",
    }));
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
            <div className="border border-white/10 bg-[#101112] p-7 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-service-trigger"
                    className="mb-2 block text-xs uppercase tracking-[0.16em] text-[#777873]"
                  >
                    Focus area
                  </label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => {
                      setSubmitted(false);
                      setFormData((prev) => ({ ...prev, service: value }));
                    }}
                  >
                    <SelectTrigger
                      id="contact-service-trigger"
                      className="h-12 w-full rounded-none border-white/15 bg-[#08090A] text-[#F1F0ED]"
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-[#101112] text-[#F1F0ED]">
                      {serviceOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                      <SelectItem value="Something else">
                        Something else
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs uppercase tracking-[0.16em] text-[#777873]"
                    >
                      Your name
                    </label>
                    <Input
                      ref={nameInputRef}
                      id="name"
                      type="text"
                      placeholder="Your name"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        setSubmitted(false);
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }));
                      }}
                      className="h-12 rounded-none border-white/15 bg-[#08090A] text-[#F1F0ED] placeholder:text-[#555651]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs uppercase tracking-[0.16em] text-[#777873]"
                    >
                      Email address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@business.com"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setSubmitted(false);
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                      }}
                      className="h-12 rounded-none border-white/15 bg-[#08090A] text-[#F1F0ED] placeholder:text-[#555651]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="business"
                    className="mb-2 block text-xs uppercase tracking-[0.16em] text-[#777873]"
                  >
                    Business / company
                  </label>
                  <Input
                    id="business"
                    type="text"
                    placeholder="Your business name"
                    value={formData.business}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({
                        ...prev,
                        business: e.target.value,
                      }));
                    }}
                    className="h-12 rounded-none border-white/15 bg-[#08090A] text-[#F1F0ED] placeholder:text-[#555651]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs uppercase tracking-[0.16em] text-[#777873]"
                  >
                    Project details
                  </label>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your business, current setup, and what you want to achieve..."
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setSubmitted(false);
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }));
                    }}
                    className="resize-none rounded-none border-white/15 bg-[#08090A] text-[#F1F0ED] placeholder:text-[#555651]"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex h-12 w-full cursor-pointer items-center justify-between rounded-full bg-[#EAE9E5] px-7 text-sm font-medium text-[#111210] transition-colors hover:bg-white"
                >
                  <span>Send brief</span>
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {submitted && (
                  <div className="flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                    <Check className="size-4 shrink-0" />
                    <span>
                      Your email client has been opened to send your brief.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactMPage;

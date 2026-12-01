import { useState, useRef } from "react";
import { FaPhone, FaWhatsapp, FaRegEnvelope, FaRegClock } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi"; // outline brand icons

import { siteConfig } from "../config/site";
import { openWhatsappChat, submitContactMessage } from "../lib/contactForm";

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: "", email: "", work: "", message: "" });
    const [sending, setSending] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const nameInputRef = useRef(null);

    const handlewhtsapp = () => {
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
            setFormData({ name: "", email: "", work: "", message: "" });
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
        <div className="min-h-screen bg-black/90 flex flex-col  px-3 lg:px-6 pt-16 pb-5">
            {/* Subheading */}
            <h4 className="text-base text-blue-600 ml-4 lg:ml-0 uppercase tracking-widest mb-8">
                Contact Us
            </h4>
            <h2 className="hidden lg:block lg:text-6xl text-white/80 navlogo uppercase tracking-widest mb-8">
                Let's Work Together
            </h2>
            <h2 className="text-4xl lg:hidden text-white/80 navlogo ml-4 uppercase tracking-widest mb-8">
                Let's Work 
            </h2>
            <h2 className="text-4xl lg:hidden text-white/80 navlogo ml-4 uppercase tracking-widest mb-8">
                Together
            </h2>

            {/* Main Section */}
            <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-12 my-10">
                {/* Left Side: Info Boxes */}
                <div className="w-full lg:w-1/2 flex-col flex gap-10 ">

                    <div className="bg-white/2 rounded-xl shadow-lg p-2 md:p-4 lg:p-6 flex flex-col items-center  hover:shadow-2xl transition-shadow ">
                        {/* Top circular image */}
                        <div className="max-w-[90%]">
                            <img
                                src="/prof.jpg"
                                alt="Profile"
                                className="w-30 h-30 rounded-full mb-2 object-cover"
                            />

                            {/* Heading */}
                            <h3 className="text-5xl font-semibold text-white mb-2 iceland">
                                Speak With Us Now
                            </h3>


                            {/* Short description */}
                            <p className="text-gray-300 text-sm mb-15">
                                Schedule a call with our expert team to discuss your project requirements in detail. We’ll understand your goals, suggest the best solutions, and provide a clear roadmap to help you achieve results efficiently and effectively.
                            </p>


                            {/* CTA buttons */}


                            <div className="flex flex-col lg:flex-row gap-5 w-full">
                                {/* Book a Call Button */}
                                <div className="flex flex-col lg:flex-row  lg:gap-5 gap-3 w-full">
                                    {/* Book a Call Button */}
                                    <button
                                        type="button"
                                        onClick={handleBookCall}
                                        className="relative overflow-hidden group rounded-lg py-2 px-4 bg-white cursor-pointer text-black   lg:w-1/2 w-full mb-3 lg:mb-0"
                                    >
                                        {/* Sliding overlay */}
                                        <span className="absolute inset-0 bg-blue-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>

                                        {/* Button content */}
                                        <span className="relative text-xl flex items-center gap-2 justify-center group-hover:text-white transition-colors duration-300 iceland">
                                            Book a Call <FaPhone />
                                        </span>
                                    </button>

                                    {/* Chat on WhatsApp Button */}
                                    <button
                                        type="button"
                                        onClick={handlewhtsapp}
                                        className="relative overflow-hidden group  rounded-lg py-2 px-4 bg-white cursor-pointer text-black lg:w-1/2 w-full mb-3 lg:mb-0"
                                    >
                                        <span className="absolute inset-0 bg-green-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                                        <span className="relative text-xl flex items-center gap-2 justify-center group-hover:text-white transition-colors duration-300 iceland">
                                            Chat on WhatsApp <FaWhatsapp />
                                        </span>
                                    </button>
                                </div>



                            </div>
                        </div>

                    </div>

                    <h2 className="text-white text-2xl navlogo underline underline-offset-8">Connect With Us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 w-full">
                        {/* Email Card */}
                        <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="bg-white/2 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col items-start transition-colors hover:bg-white/5"
                        >
                            <FaRegEnvelope className="text-white w-10 h-10 mb-4" />

                            <p className="text-gray-300 break-all">{siteConfig.contact.email}</p>
                        </a>

                        {/* Working Hours Card */}
                        <div className="bg-white/2 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col items-start">
                            <FaRegClock className="text-white w-10 h-10 mb-4" />

                            <p className="text-gray-300">Mon-Sat: 9AM - 6PM</p>
                        </div>

                        {/* Instagram Card */}
                        <a
                            href={siteConfig.contact.instagramHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white/2 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col items-start transition-colors hover:bg-white/5"
                        >
                            <FiInstagram className="text-white w-10 h-10 mb-4" />

                            <p className="text-gray-300">@growthbasket.in</p>
                        </a>

                        {/* WhatsApp Card */}
                        {siteConfig.contact.whatsappHref && (
                            <a
                                href={siteConfig.contact.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white/2 backdrop-blur-sm rounded-2xl shadow-lg p-6 flex flex-col items-start transition-colors hover:bg-white/5"
                            >
                                <FaWhatsapp className="text-white w-10 h-10 mb-4" />

                                <p className="text-gray-300">WhatsApp Direct</p>
                            </a>
                        )}
                    </div>

                </div>

                {/* Right Side: Contact Form */}
                <div className="flex-1">
                    <form onSubmit={handleSubmit} className=" rounded-2xl  p-10 flex flex-col gap-10">
                        {/* Name Input */}
                        <div>
                            <p className="text-[12px] lg:text-sm text-blue-300 uppercase tracking-widest  ">Fill The Form To Reach Out</p>
                            <h2 className="text-5xl font-extrabold text-white/90 iceland ">Write Us Your Message</h2>
                        </div>
                        <div className="relative">
                            <input
                                ref={nameInputRef}
                                type="text"
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={(e) => updateField("name", e.target.value)}
                                className="w-full bg-transparent text-white placeholder-gray-400 py-3 focus:outline-none peer"
                                required
                            />
                            {/* White underline */}
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white"></span>
                            {/* Sliding blue underline */}
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 peer-focus:w-full"></span>
                        </div>

                        {/* Email Input */}
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Your Email"
                                value={formData.email}
                                onChange={(e) => updateField("email", e.target.value)}
                                className="w-full bg-transparent text-white placeholder-gray-400 py-3 focus:outline-none peer"
                                required
                            />
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white"></span>
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 peer-focus:w-full"></span>
                        </div>

                        {/* Work Needed Input */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="What Work Needs To Be Done? (e.g. Website, Meta Ads, SEO)"
                                value={formData.work}
                                onChange={(e) => updateField("work", e.target.value)}
                                className="w-full bg-transparent text-white placeholder-gray-400 py-3 focus:outline-none peer"
                                required
                            />
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white"></span>
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 peer-focus:w-full"></span>
                        </div>

                        {/* Message Textarea */}
                        <div className="relative">
                            <textarea
                                placeholder="Your Message"
                                rows={6}
                                value={formData.message}
                                onChange={(e) => updateField("message", e.target.value)}
                                className="w-full bg-transparent text-white placeholder-gray-400 py-3 resize-none focus:outline-none peer"
                                required
                            />
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white"></span>
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 peer-focus:w-full"></span>
                        </div>

                        {/* Submit & WhatsApp Buttons */}
                        <div className="flex flex-col gap-3">
                            <button
                                type="submit"
                                disabled={sending}
                                className="relative overflow-hidden group rounded-lg py-2 px-4 bg-blue-500 cursor-pointer text-white border border-black w-full disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {/* Sliding overlay */}
                                <span className="absolute inset-0 bg-blue-800 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>

                                {/* Button content */}
                                <span className="relative text-xl flex items-center gap-2 justify-center transition-colors duration-300 iceland">
                                    {sending ? "Sending..." : "Send Message"}
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() => openWhatsappChat(formData)}
                                className="relative overflow-hidden group rounded-lg py-2 px-4 bg-[#16A34A] cursor-pointer text-white border border-black w-full"
                            >
                                <span className="absolute inset-0 bg-[#075E54] -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                                <span className="relative text-xl flex items-center gap-2 justify-center transition-colors duration-300 iceland">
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
    );
};

export default ContactPage;
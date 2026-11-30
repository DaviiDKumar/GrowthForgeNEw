
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  X,
  Instagram,
  MessageCircle,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/aboutus" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contactus" },
    { name: "Blog", href: "/blog" },
  ];

  const expertises = [
    {
      name: "High-Converting Websites",
      href: "/services/high-converting-websites",
    },
    {
      name: "Meta Ads Campaigns",
      href: "/services/meta-ads",
    },
    {
      name: "UI/UX Design",
      href: "/services/ui-ux-design",
    },
    {
      name: "SEO & Visibility",
      href: "/services/seo-visibility",
    },
    {
      name: "Conversion Optimisation",
      href: "/services/conversion-optimisation",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const isActive = (href) => location.pathname === href;

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <nav
        className={`fixed left-0 top-0 z-[100] w-full transition-all duration-500 ${
          scrolled
            ? "h-20 border-b border-gray-200 bg-white shadow-lg"
            : "h-24 bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
          {/* LOGO */}

          <Link
            to="/"
            className="group z-[110] flex shrink-0 cursor-pointer items-center gap-2.5 sm:gap-3"
            onClick={closeMenu}
          >
            <img
              src="/gb3.png"
              alt=""
              width={512}
              height={512}
              className={`shrink-0 object-contain select-none transition-all duration-500 ${
                scrolled
                  ? "h-9 w-9 sm:h-10 sm:w-10"
                  : "h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12"
              }`}
            />
            <img
              src="/gb4.png"
              alt="GrowthBasket"
              width={1000}
              height={405}
              className={`w-auto shrink-0 object-contain select-none transition-all duration-500 ${
                scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10 md:h-11"
              }`}
            />
          </Link>

          {/* MENU TRIGGER */}

          <button
            onClick={() => setIsOpen(true)}
            className="group z-[110] flex cursor-pointer items-center gap-6"
            aria-label="Open menu"
          >
            <span className="alegreya-sc hidden text-[12px] font-bold uppercase tracking-[0.4em] text-black md:block">
              Menu
            </span>

            <div className="flex flex-col gap-2">
              <div className="h-[2px] w-10 bg-black transition-all group-hover:bg-[var(--orange)]" />
              <div className="ml-auto h-[2px] w-6 bg-black transition-all group-hover:w-10 group-hover:bg-[var(--orange)]" />
            </div>
          </button>
        </div>
      </nav>

      {/* =====================================================
          FULL SCREEN MENU
      ====================================================== */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed inset-0 z-[150] flex flex-col bg-white text-black"
          >
            {/* DRAWER HEADER */}

            <div className="mx-auto flex h-24 w-full max-w-7xl shrink-0 items-center justify-between px-6 sm:px-8 lg:h-28 lg:px-12">
              <div className="alegreya-sc text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400 sm:text-[12px]">
                Navigation
              </div>

              <button
                onClick={closeMenu}
                className="group flex cursor-pointer items-center gap-4"
                aria-label="Close menu"
              >
                <span className="alegreya-sc text-[10px] font-bold uppercase tracking-[0.5em] text-black transition-colors group-hover:text-[var(--orange)] sm:text-[12px]">
                  Close
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 transition-all duration-500 group-hover:border-[var(--orange)] group-hover:bg-[var(--orange)] sm:h-12 sm:w-12">
                  <X
                    size={20}
                    strokeWidth={1.5}
                    className="transition-colors group-hover:text-white"
                  />
                </div>
              </button>
            </div>

            {/* DRAWER CONTENT */}

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 lg:px-12">
              <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 py-10 sm:py-12 lg:grid-cols-12 lg:gap-16 lg:py-16">
                {/* =================================================
                    LEFT — MAIN LINKS
                ================================================== */}

                <div className="flex flex-col space-y-4 md:space-y-5 lg:col-span-7">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{
                        opacity: 0,
                        x: -20,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: 0.1 + i * 0.08,
                      }}
                    >
                      <Link
                        to={link.href}
                        onClick={closeMenu}
                        className="group inline-flex cursor-pointer items-center gap-5 md:gap-8"
                      >
                        {/* NUMBER */}

                        <span
                          className={`passero-one text-xl transition-all duration-500 md:text-2xl ${
                            isActive(link.href)
                              ? "text-[var(--orange)] opacity-100"
                              : "text-slate-300 opacity-60 group-hover:text-[var(--orange)] group-hover:opacity-100"
                          }`}
                        >
                          0{i + 1}
                        </span>

                        {/* TITLE */}

                        <div
                          className={`flex items-center gap-4 transition-all duration-500 md:gap-5 ${
                            isActive(link.href)
                              ? "translate-x-3 md:translate-x-5"
                              : "group-hover:translate-x-3 md:group-hover:translate-x-5"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full transition-all duration-500 ${
                              isActive(link.href)
                                ? "scale-100 bg-[var(--orange)] opacity-100"
                                : "scale-0 bg-[var(--orange)] opacity-0 group-hover:scale-100 group-hover:opacity-100"
                            }`}
                          />

                          <span
                            className={`alegreya-sc text-4xl font-bold tracking-tight transition-colors duration-500 sm:text-5xl md:text-6xl lg:text-7xl ${
                              isActive(link.href)
                                ? "text-[var(--orange)]"
                                : "text-black group-hover:text-[var(--orange)]"
                            }`}
                          >
                            {link.name}
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* =================================================
                    RIGHT — SERVICES
                ================================================== */}

                <div className="space-y-10 lg:col-span-4 lg:col-start-9">
                  <div>
                    <span className="alegreya-sc mb-6 block border-b border-blue-100 pb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--orange)] sm:text-[12px]">
                      What We Do
                    </span>

                    <div className="flex flex-col">
                      {expertises.map((item, index) => (
                        <motion.div
                          key={item.href}
                          initial={{
                            opacity: 0,
                            x: 15,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            delay: 0.3 + index * 0.08,
                          }}
                        >
                          <Link
                            to={item.href}
                            onClick={closeMenu}
                            className={`group flex items-center justify-between border-b border-gray-100 py-4 text-base transition-colors duration-300 sm:text-lg ${
                              isActive(item.href)
                                ? "text-[var(--orange)]"
                                : "text-gray-500 hover:text-black"
                            }`}
                          >
                            <span className="alegreya-sc">
                              {item.name}
                            </span>

                            <ArrowUpRight
                              size={16}
                              className={`transition-all duration-300 ${
                                isActive(item.href)
                                  ? "translate-x-0 opacity-100 text-[var(--orange)]"
                                  : "-translate-x-2 opacity-0 text-[var(--orange)] group-hover:translate-x-0 group-hover:opacity-100"
                              }`}
                            />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* =================================================
                      CONTACT CARD
                  ================================================== */}

                  <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50 p-7 shadow-sm sm:p-8">
                    <span className="alegreya-sc mb-4 block text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--orange)]">
                      Let's Talk
                    </span>

                    <p className="funnel-sans mb-8 max-w-sm text-base leading-relaxed text-gray-600 sm:text-lg">
                      Every business has hidden growth opportunities.
                      Let's find yours.
                    </p>

                    <Link
                      to="/contactus"
                      onClick={closeMenu}
                      className="group mb-7 inline-flex items-center gap-3 text-sm font-semibold text-black transition-colors hover:text-[var(--orange)]"
                    >
                      Start a conversation
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>

                    {/* SOCIALS */}

                    <div className="flex gap-6">
                      <a
                        href="https://www.instagram.com/growthforge.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[var(--orange)]"
                      >
                        <Instagram size={21} />
                      </a>

                      <a
                        href="https://wa.me/919999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[var(--orange)]"
                      >
                        <MessageCircle size={21} />
                      </a>

                      <a
                        href="mailto:dk7641@gmail.com"
                        aria-label="Email"
                        className="text-gray-400 transition-all hover:-translate-y-1 hover:text-[var(--orange)]"
                      >
                        <Mail size={21} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;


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

import { getRouteMeta, THEME_WORLDS } from "../config/routes";
import { siteConfig } from "../config/site";
import { useReducedMotionPref } from "../hooks/useReducedMotionPref";
import { MOTION_EASE } from "./motion/motionTokens";

const Navbar = () => {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const reducedMotion = useReducedMotionPref();
  const isOpen = openPath === location.pathname;

  const { theme } = getRouteMeta(location.pathname);
  const isDarkTheme = theme === THEME_WORLDS.ARCHITECTURAL;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "AI Search Visibility", href: "/ai-search-visibility" },
    { name: "Pricing", href: "/pricing" },
    { name: "About Us", href: "/aboutus" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contactus" },
  ];

  const expertises = siteConfig.serviceLinks;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.dataset.scrollLocked = "true";
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      delete document.documentElement.dataset.scrollLocked;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      delete document.documentElement.dataset.scrollLocked;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const isActive = (href) =>
    href === "/"
      ? location.pathname === "/"
      : location.pathname === href || location.pathname.startsWith(`${href}/`);

  const closeMenu = () => setOpenPath(null);

  return (
    <>
      <nav
        aria-label="Primary"
        className={`fixed left-0 top-0 z-[100] w-full transition-all duration-500 ${
          scrolled
            ? "h-20 border-b border-[var(--gb-border)] backdrop-blur-xl shadow-sm"
            : "h-24 bg-transparent"
        }`}
        style={scrolled ? { backgroundColor: "var(--gb-nav-bg)" } : undefined}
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
                isDarkTheme ? "brightness-0 invert" : ""
              } ${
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
                isDarkTheme ? "brightness-0 invert" : ""
              } ${scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10 md:h-11"}`}
            />
          </Link>

          {/* Crawlable primary & service navigation links preserved in initial DOM */}
          <ul className="sr-only">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} tabIndex={-1}>
                  {link.name}
                </Link>
              </li>
            ))}
            {expertises.map((item) => (
              <li key={item.href}>
                <Link to={item.href} tabIndex={-1}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* RIGHT ACTIONS */}
          <div className="z-[110] flex items-center gap-5">
            <button
              type="button"
              onClick={() => setOpenPath(location.pathname)}
              className="group flex cursor-pointer items-center gap-4"
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="primary-navigation-drawer"
            >
              <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--gb-ink)] transition-colors group-hover:text-[var(--gb-accent)] md:block">
                Menu
              </span>

              <div className="flex flex-col gap-1.5">
                <div className="h-[2px] w-8 bg-[var(--gb-ink)] transition-all duration-300 group-hover:bg-[var(--gb-accent)]" />
                <div className="ml-auto h-[2px] w-5 bg-[var(--gb-ink)] transition-all duration-300 group-hover:w-8 group-hover:bg-[var(--gb-accent)]" />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* FULL SCREEN MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="primary-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-theme={theme}
            data-lenis-prevent
            initial={reducedMotion ? { opacity: 0 } : { y: "-100%" }}
            animate={reducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{
              duration: reducedMotion ? 0.15 : 0.65,
              ease: MOTION_EASE,
            }}
            className="fixed inset-0 z-[150] flex flex-col overscroll-none bg-[var(--gb-bg)] text-[var(--gb-ink)]"
          >
            {/* DRAWER HEADER */}
            <div className="mx-auto flex h-24 w-full max-w-7xl shrink-0 items-center justify-between border-b border-[var(--gb-border)] px-6 sm:px-8 lg:h-28 lg:px-12">
              <div className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--gb-ink-muted)]">
                Navigation
              </div>

              <button
                type="button"
                onClick={closeMenu}
                className="group flex cursor-pointer items-center gap-4"
                aria-label="Close navigation menu"
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--gb-ink)] transition-colors group-hover:text-[var(--gb-accent)]">
                  Close
                </span>

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gb-border-strong)] transition-all duration-300 group-hover:border-[var(--gb-accent)] group-hover:bg-[var(--gb-accent)] sm:h-12 sm:w-12">
                  <X
                    size={20}
                    strokeWidth={1.5}
                    className="text-[var(--gb-ink)] transition-colors group-hover:text-[var(--gb-accent-ink)]"
                  />
                </div>
              </button>
            </div>

            {/* DRAWER CONTENT */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-8 lg:px-12"
            >
              <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 py-10 sm:py-12 lg:grid-cols-12 lg:gap-16 lg:py-14">
                {/* LEFT — MAIN LINKS */}
                <div className="flex flex-col space-y-3 md:space-y-4 lg:col-span-7">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: reducedMotion ? 0 : 0.06 + i * 0.05,
                        duration: reducedMotion ? 0 : 0.4,
                        ease: MOTION_EASE,
                      }}
                    >
                      <Link
                        to={link.href}
                        onClick={closeMenu}
                        className="group inline-flex cursor-pointer items-center gap-5 md:gap-8"
                      >
                        <span
                          className={`font-mono text-sm transition-all duration-300 md:text-base ${
                            isActive(link.href)
                              ? "text-[var(--gb-accent)] opacity-100"
                              : "text-[var(--gb-ink-muted)] opacity-70 group-hover:text-[var(--gb-accent)] group-hover:opacity-100"
                          }`}
                        >
                          0{i + 1}
                        </span>

                        <div
                          className={`flex items-center transition-all duration-300 ${
                            isActive(link.href)
                              ? "translate-x-3 md:translate-x-4"
                              : "group-hover:translate-x-3 md:group-hover:translate-x-4"
                          }`}
                        >
                          <span
                            className={`font-display text-3xl font-semibold tracking-tight transition-colors duration-300 sm:text-5xl md:text-6xl ${
                              isActive(link.href)
                                ? "text-[var(--gb-accent)]"
                                : "text-[var(--gb-ink)] group-hover:text-[var(--gb-accent)]"
                            }`}
                          >
                            {link.name}
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* RIGHT — SERVICES & CONTACT */}
                <div className="space-y-10 lg:col-span-4 lg:col-start-9">
                  <div>
                    <span className="mb-5 block border-b border-[var(--gb-border)] pb-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--gb-accent)]">
                      Capabilities
                    </span>

                    <div className="flex flex-col">
                      {expertises.map((item, index) => (
                        <motion.div
                          key={item.href}
                          initial={reducedMotion ? false : { opacity: 0, x: 15 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: reducedMotion ? 0 : 0.2 + index * 0.05,
                            duration: reducedMotion ? 0 : 0.4,
                            ease: MOTION_EASE,
                          }}
                        >
                          <Link
                            to={item.href}
                            onClick={closeMenu}
                            className={`group flex items-center justify-between border-b border-[var(--gb-border)] py-3.5 font-display text-base font-medium transition-colors duration-300 sm:text-lg ${
                              isActive(item.href)
                                ? "text-[var(--gb-accent)]"
                                : "text-[var(--gb-ink-secondary)] hover:text-[var(--gb-ink)]"
                            }`}
                          >
                            <span>{item.name}</span>

                            <ArrowUpRight
                              size={16}
                              className={`text-[var(--gb-accent)] transition-all duration-300 ${
                                isActive(item.href)
                                  ? "translate-x-0 opacity-100"
                                  : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                              }`}
                            />
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* CONTACT CARD */}
                  <div className="relative overflow-hidden rounded-3xl border border-[var(--gb-border)] bg-[var(--gb-bg-secondary)] p-7 sm:p-8">
                    <span className="mb-3 block font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--gb-accent)]">
                      Let&apos;s Talk
                    </span>

                    <p className="mb-6 max-w-sm font-sans text-base leading-relaxed text-[var(--gb-ink-secondary)]">
                      Every business has hidden growth opportunities.
                      Let&apos;s find yours.
                    </p>

                    <Link
                      to="/contactus"
                      onClick={closeMenu}
                      className="group mb-6 inline-flex items-center gap-3 text-sm font-semibold text-[var(--gb-ink)] transition-colors hover:text-[var(--gb-accent)]"
                    >
                      Start a conversation
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>

                    <div className="flex gap-6">
                      <a
                        href={siteConfig.contact.instagramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="text-[var(--gb-ink-muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--gb-accent)]"
                      >
                        <Instagram size={20} />
                      </a>

                      {siteConfig.contact.whatsappHref && (
                        <a
                          href={siteConfig.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="WhatsApp"
                          className="text-[var(--gb-ink-muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--gb-accent)]"
                        >
                          <MessageCircle size={20} />
                        </a>
                      )}

                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        aria-label="Email"
                        className="text-[var(--gb-ink-muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--gb-accent)]"
                      >
                        <Mail size={20} />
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

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { X, Instagram, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';

import logoIcon from '/logomain2.png'; // Adjust the path as necessary
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blog' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contactus' },
  ];


  const expertises = ["High-Converting Websites", "Meta Ads Campaigns", "UI/UX Design", "SEO & Visibility", "Conversion Optimisation"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  const isActive = (href) => location.pathname === href;

  return (
    <>
      {/* MAIN NAV BAR */}
      <nav className={`fixed w-full z-[100] transition-all duration-500 cursor-default ${scrolled
        ? 'h-20 bg-white shadow-lg border-b border-gray-200'
        : 'h-24 bg-transparent'
        }`}>
        <div className="max-w-7xl mx-auto px-8 h-full flex justify-between items-center">

          {/* LOGO using navlogo class */}
          <Link to="/" className="z-[110] group cursor-pointer" onClick={() => setIsOpen(false)}>
            <div className="flex flex-col leading-none navlogo">
              <div className="flex items-center navlogo h-30"> {/* Added items-center and height constraints */}

                {/* --- NEW IMAGE INSERTED HERE --- */}
                <img
                  src={logoIcon}
                  alt="DataTech"
                  className={`
w-auto transition-all duration-500
${scrolled
                      ? "h-14 md:h-16"
                      : "h-16 md:h-24"}
`}
                />
              </div>
            </div>
          </Link>

          {/* MENU TRIGGER */}
          <button onClick={() => setIsOpen(true)} className="group flex items-center gap-6 cursor-pointer z-[110]">
            <span className="hidden md:block text-[12px] font-bold tracking-[0.4em] uppercase text-black alegreya-sc">
              Menu
            </span>
            <div className="flex flex-col gap-2">
              <div className="w-10 h-[2px] bg-black group-hover:bg-[var(--orange)] transition-all" />
              <div className="w-6 h-[2px] self-end bg-black group-hover:w-10 group-hover:bg-[var(--orange)] transition-all" />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[150] bg-white text-black flex flex-col"
          >
            {/* DRAWER HEADER */}
            <div className="shrink-0 h-28 px-8 flex justify-between items-center max-w-7xl mx-auto w-full">
              <div className="text-[12px] font-bold tracking-[0.5em] text-gray-400 uppercase alegreya-sc">Navigation</div>
              <button onClick={() => setIsOpen(false)} className="group flex items-center gap-4 cursor-pointer">
                <span className="text-[12px] font-bold tracking-[0.5em] uppercase text-black group-hover:text-[var(--orange)] transition-colors alegreya-sc">Close</span>
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[var(--orange)] group-hover:border-[var(--orange)] transition-all duration-500">
                  <X size={20} strokeWidth={1.5} className="group-hover:text-white" />
                </div>
              </button>
            </div>

            {/* DRAWER CONTENT */}
            <div className="flex-1 overflow-y-auto px-8">
              <div className="max-w-7xl mx-auto w-full py-12 grid grid-cols-1 lg:grid-cols-12 gap-16">

                {/* LEFT: LINKS */}
                <div className="lg:col-span-7 flex flex-col space-y-4 md:space-y-6">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + (i * 0.1) }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className="group inline-flex items-center gap-8 cursor-pointer"
                      >
                        <span
                          className={`
        text-2xl passero-one transition-all duration-500
        ${isActive(link.href)
                              ? "text-[var(--orange)] opacity-100"
                              : "text-slate-300 opacity-60 group-hover:opacity-100 group-hover:text-[var(--orange)]"
                            }
    `}
                        >
                          0{i + 1}
                        </span>
                        <div
                          className={`
        flex items-center gap-5
        transition-all duration-500
        ${isActive(link.href)
                              ? "translate-x-5"
                              : "group-hover:translate-x-5"
                            }
    `}
                        >

                          {/* Active Dot */}

                          <span
                            className={`
            w-2.5 h-2.5 rounded-full transition-all duration-500
            ${isActive(link.href)
                                ? "bg-[var(--orange)] opacity-100 scale-100"
                                : "bg-[var(--orange)] opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100"
                              }
        `}
                          />

                          {/* Text */}

                          <span
                            className={`
            text-4xl md:text-7xl font-bold tracking-tight transition-colors duration-500 alegreya-sc
            ${isActive(link.href)
                                ? "text-[var(--orange)]"
                                : "text-black group-hover:text-[var(--orange)]"
                              }
        `}
                          >
                            {link.name}
                          </span>

                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* RIGHT: INFO */}
                <div className="lg:col-span-4 lg:col-start-9 space-y-12">
                  <div className="space-y-8">
                    <span className="text-[var(--orange)] font-bold tracking-[0.3em] text-[12px] uppercase block border-b border-blue-100 pb-2 alegreya-sc">What We Do</span>
                    <div className="flex flex-col space-y-5">
                      {expertises.map((item) => (
                        <div key={item} className="group flex items-center justify-between text-xl text-gray-500 hover:text-black transition-colors cursor-pointer alegreya-sc">
                          {item}
                          <ArrowUpRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[var(--orange)]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-8 bg-gray-50 border border-gray-100 rounded-3xl relative overflow-hidden group/card shadow-sm">
                    <span className="text-[var(--orange)] font-bold tracking-[0.3em] text-[10px] uppercase block mb-4 alegreya-sc">Let's Talk</span>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8 funnel-sans">Every business has hidden
                      growth opportunities.

                      Let's find yours.</p>
                    <div className="flex gap-8">
                      <Instagram size={22} className="text-gray-400 hover:text-[var(--orange)] transition-all hover:-translate-y-1 cursor-pointer" />
                      <MessageCircle size={22} className="text-gray-400 hover:text-[var(--orange)] transition-all hover:-translate-y-1 cursor-pointer" />
                      <Mail size={22} className="text-gray-400 hover:text-[var(--orange)] transition-all hover:-translate-y-1 cursor-pointer" />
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
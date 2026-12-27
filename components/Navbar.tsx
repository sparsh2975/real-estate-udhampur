"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Our Vision", href: "#vision" },
  { label: "Properties", href: "#properties" },
  { label: "Map", href: "#map" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-premium ${
        scrolled ? "glass border-b border-gold/15" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="group flex items-center gap-3"
        >
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute inset-0 rotate-45 border border-gold/70 transition-transform duration-500 ease-premium group-hover:rotate-[135deg]" />
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[17px] tracking-[0.02em] text-warm-white">
              Real Estate
            </span>
            <span className="mt-0.5 text-[11px] tracking-[0.2em] text-gold">
              UDHAMPUR
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative text-[15px] text-sage transition-colors duration-300 hover:text-warm-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 after:ease-premium hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#properties"
          onClick={(e) => handleNavClick(e, "#properties")}
          className="hidden rounded-full border border-gold/60 px-5 py-2.5 text-[14px] text-warm-white transition-all duration-300 ease-premium hover:border-gold hover:bg-gold hover:text-forest-deep md:inline-block"
        >
          Explore Properties
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-warm-white md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden glass border-t border-gold/15 md:hidden"
          >
            <ul className="flex flex-col px-6 py-6">
              {LINKS.map((link) => (
                <li key={link.href} className="border-b border-warm-white/10">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block py-4 font-serif text-xl text-warm-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-6">
                <a
                  href="#properties"
                  onClick={(e) => handleNavClick(e, "#properties")}
                  className="block rounded-full border border-gold bg-gold px-5 py-3 text-center text-[15px] text-forest-deep"
                >
                  Explore Properties
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

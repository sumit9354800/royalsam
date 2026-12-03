"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, site, telLink, whatsappLink } from "@/lib/site";
import Logo from "./Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe ${
        solid ? "bg-ivory/90 py-3 shadow-[0_1px_0_rgba(36,35,33,0.08)] backdrop-blur-md" : "bg-transparent py-6"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-site flex items-center justify-between">
        <Link href="/" aria-label={`${site.name} – Home`} className="relative z-10">
          <Logo tone={solid ? "dark" : "light"} />
        </Link>

        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    solid ? "text-charcoal" : "text-white"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ease-luxe ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={telLink} className={`flex items-center gap-2 text-[13px] font-medium ${solid ? "text-charcoal" : "text-white"}`}>
            <Phone className="h-4 w-4 text-gold" aria-hidden />
            {site.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="bg-gold px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:bg-gold-dark"
          >
            Free Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`relative z-10 -mr-2 p-2 lg:hidden ${solid ? "text-charcoal" : "text-white"}`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 flex flex-col bg-espresso px-6 pb-10 pt-28 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} className="flex items-baseline gap-4 border-b border-white/10 py-4 font-serif text-4xl font-light text-ivory">
                    <span className="font-sans text-[11px] tracking-[0.2em] text-gold">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto space-y-4">
              <p className="text-[11px] uppercase tracking-luxe text-ivory/50">Serving {site.serviceArea}</p>
              <div className="grid grid-cols-2 gap-3">
                <a href={telLink} className="flex items-center justify-center gap-2 border border-white/30 py-4 text-[12px] font-semibold uppercase tracking-[0.15em] text-ivory">
                  <Phone className="h-4 w-4" aria-hidden /> Call
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gold py-4 text-[12px] font-semibold uppercase tracking-[0.15em] text-white">
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { photos, projectCategories, projects, whatsappLink, type ProjectCategory } from "@/lib/site";
import Button from "./Button";

type Filter = "All" | ProjectCategory;
const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter]);

  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setActive((i) => (i === null ? i : (i + d + visible.length) % visible.length)), [visible.length]);

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const filters: Filter[] = ["All", ...projectCategories];
  const current = active !== null ? visible[active] : null;

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-2 md:gap-3">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
          const on = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`relative px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ${
                on ? "text-white" : "text-charcoal hover:text-gold"
              }`}
            >
              {on && <motion.span layoutId="filter-pill" className="absolute inset-0 bg-espresso" transition={{ duration: 0.5, ease }} />}
              <span className="relative">{f} <span className={on ? "text-gold-light" : "text-stone-muted"}>({count})</span></span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => {
            const p = photos[project.photo];
            return (
              <motion.li
                layout
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, ease }}
                className={`scroll-mt-32 ${i % 3 === 1 ? "lg:mt-24" : ""}`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastFocus.current = e.currentTarget;
                    setActive(i);
                  }}
                  className="group block w-full text-left"
                  aria-label={`Open ${project.title} in full view`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-stone-line">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-105" />
                    <div className="absolute inset-0 flex items-center justify-center bg-espresso/0 transition-colors duration-700 group-hover:bg-espresso/35">
                      <span className="flex h-14 w-14 scale-75 items-center justify-center rounded-full bg-ivory text-charcoal opacity-0 transition-all duration-500 ease-luxe group-hover:scale-100 group-hover:opacity-100">
                        <Expand className="h-5 w-5" aria-hidden />
                      </span>
                    </div>
                  </div>
                </button>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-luxe text-gold">{project.category}</p>
                <h2 className="mt-2 font-serif text-3xl">{project.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-muted">{project.description}</p>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      {visible.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-xl border border-stone-line bg-white px-8 py-16 text-center">
          <p className="font-serif text-3xl">{filter} projects are being photographed.</p>
          <p className="mt-4 text-sm leading-relaxed text-stone-muted">
            We&rsquo;re adding new work to our portfolio. Message us on WhatsApp and we&rsquo;ll share {filter.toLowerCase()} designs with you directly.
          </p>
          <div className="mt-8">
            <Button href={whatsappLink(`Hello Royal Sam Interior, please share some of your ${filter.toLowerCase()} interior designs.`)} icon={false}>
              Request on WhatsApp
            </Button>
          </div>
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] flex flex-col bg-espresso/95 backdrop-blur-sm lg:flex-row"
            onClick={close}
          >
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.div key={current.id} initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }} className="absolute inset-4 md:inset-10">
                  <Image src={photos[current.photo].src} alt={photos[current.photo].alt} fill sizes="(min-width:1024px) 70vw, 100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              {visible.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-gold hover:text-gold">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next project" className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-gold hover:text-gold">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
            <aside onClick={(e) => e.stopPropagation()} className="max-h-[42svh] overflow-y-auto border-t border-white/10 bg-espresso p-6 text-ivory md:p-10 lg:max-h-none lg:w-[400px] lg:border-l lg:border-t-0">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[11px] font-semibold uppercase tracking-luxe text-gold">{current.label}</p>
                <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="-mr-2 -mt-2 p-2 text-ivory/70 transition-colors hover:text-gold">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-light">{current.title}</h2>
              <p className="mt-5 text-sm leading-relaxed text-ivory/65">{current.description}</p>
              <h3 className="mt-8 text-[11px] font-semibold uppercase tracking-luxe text-ivory/50">Design Highlights</h3>
              <ul className="mt-4 space-y-3 border-t border-white/10 pt-4">
                {current.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm text-ivory/85"><span className="mt-2 h-px w-4 shrink-0 bg-gold" />{h}</li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href={whatsappLink(`Hello Royal Sam Interior, I saw the "${current.title}" project and would like something similar.`)} icon={false} className="w-full">
                  I want something similar
                </Button>
              </div>
              <p className="mt-6 text-xs text-ivory/40">{(active ?? 0) + 1} / {visible.length} · Use ← → keys to browse</p>
            </aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

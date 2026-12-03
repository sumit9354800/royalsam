"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { photos, site } from "@/lib/site";
import Button from "./Button";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  const words = ["Crafting Spaces.", "Creating Experiences."];

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-espresso">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <Image src={photos.residence.src} alt={photos.residence.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: "50% 62%" }} />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-espresso/50 to-espresso/55" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-espresso/20 to-transparent" />

      <div className="container-site relative pb-20 pt-36 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
          className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/85 backdrop-blur-sm"
        >
          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden />
          Serving {site.serviceArea}
        </motion.p>

        <h1 className="display mt-8 text-[3.2rem] text-white sm:text-7xl lg:text-[6.6rem]">
          {words.map((w, i) => (
            <span key={w} className="block overflow-hidden pb-2">
              <motion.span
                className={`block ${i === 1 ? "italic text-gold-light" : ""}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.55 + i * 0.15, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease }}
            className="max-w-lg text-base leading-relaxed text-white/80 md:text-lg"
          >
            Transform your home into a timeless expression of elegance with thoughtfully designed interiors.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/projects" variant="outline-light">Explore Our Work</Button>
            <Button href="/contact">Book Free Consultation</Button>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/60 transition-colors hover:text-gold md:block"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </motion.a>
    </section>
  );
}

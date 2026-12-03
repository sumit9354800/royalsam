"use client";

import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Royal Sam Interior on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1f8f4e] p-4 text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition-all duration-500 hover:bg-[#18773f] md:bottom-8 md:right-8"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.15em] transition-all duration-500 ease-luxe group-hover:max-w-[160px] md:inline">
        Chat with us
      </span>
    </motion.a>
  );
}

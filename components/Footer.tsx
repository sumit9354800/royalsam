import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { locations, navLinks, services, site, telLink, whatsappLink } from "@/lib/site";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      <div className="container-site border-b border-white/10 py-20 md:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <h2 className="max-w-2xl font-serif text-4xl font-light leading-tight md:text-6xl">
            Let&rsquo;s design a home that feels <em className="text-gold-light">unmistakably yours.</em>
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={telLink} className="inline-flex items-center gap-3 border border-white/30 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-gold hover:text-gold">
              <Phone className="h-4 w-4" aria-hidden /> {site.phoneDisplay}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-gold px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-gold-dark">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
            Thoughtfully designed residential interiors — from modular kitchens to complete homes — for families across {site.serviceArea}.
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-luxe text-gold">Explore</h3>
          <ul className="mt-6 space-y-3 text-sm text-ivory/70">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="transition-colors hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-luxe text-gold">Services</h3>
          <ul className="mt-6 space-y-3 text-sm text-ivory/70">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="transition-colors hover:text-gold">{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-luxe text-gold">Service Area</h3>
          <p className="mt-6 flex items-start gap-2 text-sm text-ivory/70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            {locations.join(" · ")}
          </p>
          <a href={telLink} className="mt-4 flex items-center gap-2 text-sm text-ivory/70 hover:text-gold">
            <Phone className="h-4 w-4 text-gold" aria-hidden /> {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="container-site flex flex-col gap-2 border-t border-white/10 py-8 text-xs text-ivory/40 sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Interior Designer in Delhi &amp; Delhi NCR</p>
      </div>
    </footer>
  );
}

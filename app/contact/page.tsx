import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { locations, site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact – Book a Free Interior Design Consultation in Delhi NCR",
  description:
    "Call +91 9267976708 or enquire on WhatsApp to book a free interior design consultation with Royal Sam Interior, serving Delhi, Noida, Gurugram, Ghaziabad and Faridabad.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Royal Sam Interior", url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a Free Consultation"
        intro="Tell us about your home. We'll get back to you to discuss your space, ideas and next steps."
        photo="livingWarm"
        focus="50% 30%"
      />

      <section className="section">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Get in Touch</p>
            <h2 className="mt-6 text-4xl leading-tight md:text-5xl">Speak with our design team</h2>
            <ul className="mt-10 divide-y divide-stone-line border-y border-stone-line">
              <li>
                <a href={telLink} className="group flex items-center gap-5 py-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-muted">Call us</span>
                    <span className="font-serif text-2xl text-charcoal">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-white">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-muted">WhatsApp</span>
                    <span className="font-serif text-2xl text-charcoal">Chat with us</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-5 py-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-muted">Service Area</span>
                  <span className="font-serif text-2xl text-charcoal">{site.serviceArea}</span>
                  <span className="mt-1 block text-sm text-stone-muted">{locations.join(", ")}</span>
                </span>
              </li>
              <li className="flex items-start gap-5 py-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Clock className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-muted">Consultation</span>
                  <span className="font-serif text-2xl text-charcoal">Free, no obligation</span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="bg-white p-8 shadow-[0_30px_80px_-40px_rgba(33,28,24,0.25)] md:p-12 lg:col-span-8">
            <h2 className="font-serif text-3xl md:text-4xl">Project Enquiry</h2>
            <p className="mt-2 text-sm text-stone-muted">Fields marked * are required.</p>
            <div className="mt-10">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

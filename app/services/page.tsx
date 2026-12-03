import type { Metadata } from "next";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import Reveal, { ImageReveal } from "@/components/Reveal";
import { services, whatsappLink } from "@/lib/site";
import ServiceImage from "@/components/ServiceImage";

export const metadata: Metadata = {
  title: "Interior Design Services – Modular Kitchens & Home Interiors in Delhi NCR",
  description:
    "Modular kitchen design, living room and bedroom interiors, TV units, false ceilings, wardrobes, space planning and complete home interiors across Delhi NCR.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Interior Design Services | Royal Sam Interior", url: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete interior design, room by room."
        intro="From a single modular kitchen to an entire home, every service is shaped around your space, your routine and your taste."
        photo="kitchen"
        focus="50% 40%"
      />

      {/* Quick index */}
      <nav aria-label="Services" className="sticky top-[68px] z-30 hidden border-b border-stone-line bg-ivory/95 backdrop-blur lg:block">
        <ul className="container-site flex gap-8 overflow-x-auto py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-muted">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0"><a href={`#${s.slug}`} className="transition-colors hover:text-gold">{s.title}</a></li>
          ))}
        </ul>
      </nav>

      <div className="py-12 md:py-20">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-32 py-14 md:py-20">
              <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-20">
                <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <ImageReveal className="aspect-[4/5] bg-stone-line sm:aspect-[5/4] lg:aspect-[4/5]">
                    <ServiceImage service={s} sizes={s.zoom ? "100vw" : "(min-width:1024px) 50vw, 100vw"} />
                  </ImageReveal>
                </div>
                <Reveal className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                  <p className="font-serif text-xl italic text-gold">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</p>
                  <h2 id={`${s.slug}-title`} className="mt-4 text-4xl leading-tight md:text-5xl">{s.title}</h2>
                  <p className="mt-6 text-[15px] leading-relaxed text-stone-muted md:text-base">{s.long}</p>
                  <ul className="mt-8 grid gap-3 border-t border-stone-line pt-8 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-charcoal">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <Button href="/contact">Book Free Consultation</Button>
                    <Button href={whatsappLink(`Hello Royal Sam Interior, I'm interested in ${s.title}.`)} variant="outline-dark" icon={false}>
                      Ask on WhatsApp
                    </Button>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection />
    </>
  );
}

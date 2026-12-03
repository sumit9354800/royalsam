import Image from "next/image";
import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProjectFeature from "@/components/ProjectFeature";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import Reveal, { ImageReveal } from "@/components/Reveal";
import { locations, photos, processSteps, projects, services, site, whyChooseUs } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Interior Designer in Delhi NCR | Luxury Home Interiors – Royal Sam Interior" },
  description:
    "Royal Sam Interior is a home interior designer in Delhi NCR for modular kitchens, living rooms, bedrooms and complete luxury home interiors. Book a free consultation.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [kitchen, living, residence] = projects;
  return (
    <>
      <HomeHero />

      {/* About introduction */}
      <section id="about" className="section scroll-mt-20">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="relative lg:col-span-6">
            <ImageReveal className="aspect-[4/5] bg-stone-line">
              <Image src={photos.livingWarm.src} alt={photos.livingWarm.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: "40% 55%" }} />
            </ImageReveal>
            <div aria-hidden className="absolute -bottom-6 -right-6 -z-10 hidden h-2/3 w-2/3 border border-gold/50 lg:block" />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="About Royal Sam Interior" title="Where Design Meets Timeless Elegance" />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[15px] leading-relaxed text-stone-muted md:text-base">
              <p>
                Royal Sam Interior is an interior design company creating refined, livable homes across {site.serviceArea}. We
                believe a beautiful interior is never just decoration — it is the quiet result of careful planning, honest
                materials and attention to every detail.
              </p>
              <p>
                From a single modular kitchen to a complete home, our work brings together beauty, function and
                personality, so each space feels elegant on the first day and comfortable for years to come.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 grid grid-cols-3 border-y border-stone-line py-6">
              {["Beautiful", "Functional", "Personal"].map((w) => (
                <p key={w} className="text-center font-serif text-xl italic text-walnut md:text-2xl">{w}</p>
              ))}
            </Reveal>
            <Reveal delay={0.25} className="mt-10">
              <Button href="/about" variant="outline-dark">Our Story</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-white">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our Services" title="Interiors for every room of your home" />
            <Reveal><Button href="/services" variant="outline-dark">All Services</Button></Reveal>
          </div>
          <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 0.08}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects – editorial grid */}
      <section className="section">
        <div className="container-site">
          <SectionHeading
            eyebrow="Featured Projects"
            title="A selection of our recent work"
            intro="Spaces shaped by light, proportion and material — each designed around the people who live in them."
          />
          <div className="mt-20 grid gap-16 md:grid-cols-12 md:gap-x-10">
            <div className="md:col-span-7">
              <ProjectFeature project={kitchen} index={0} aspect="aspect-[4/5]" sizes="(min-width:768px) 58vw, 100vw" />
            </div>
            <div className="md:col-span-5 md:mt-48">
              <ProjectFeature project={living} index={1} aspect="aspect-[3/4]" focus="45% 50%" sizes="(min-width:768px) 42vw, 100vw" />
            </div>
            <div className="md:col-span-10 md:col-start-2">
              <ProjectFeature project={residence} index={2} aspect="aspect-[4/5] md:aspect-[16/9]" focus="50% 62%" sizes="(min-width:768px) 84vw, 100vw" />
            </div>
          </div>
          <Reveal className="mt-20 text-center">
            <Button href="/projects" variant="dark">View Full Portfolio</Button>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section bg-espresso text-ivory">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Why Choose Us" title="Designed with care. Delivered with precision." tone="dark" />
            </div>
          </div>
          <ol className="grid gap-px bg-white/10 sm:grid-cols-2 lg:col-span-8">
            {whyChooseUs.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 2) * 0.08} className="group bg-espresso p-8 transition-colors duration-500 hover:bg-[#2a241f] md:p-10">
                <span className="font-serif text-lg italic text-gold">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl text-ivory md:text-[1.7rem]">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{w.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Our Design Process" title="Six considered steps, from first conversation to final handover" align="center" />
          <ol className="mt-20 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 0.1} className="relative border-t border-stone-line pt-8">
                <span aria-hidden className="absolute -top-px left-0 h-px w-16 bg-gold" />
                <p className="font-serif text-6xl font-light text-gold/70">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-serif text-2xl text-charcoal">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Service locations */}
      <section className="border-y border-stone-line bg-white py-20 md:py-24">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Service Locations</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">Interior design across Delhi &amp; NCR</h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-px bg-stone-line sm:grid-cols-3 lg:col-span-8">
            {locations.map((l, i) => (
              <Reveal as="li" key={l} delay={i * 0.05} className="group flex items-center gap-3 bg-white px-6 py-7 transition-colors duration-500 hover:bg-ivory">
                <MapPin className="h-4 w-4 text-gold transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden />
                <span className="font-serif text-2xl text-charcoal">{l}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}

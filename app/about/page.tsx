import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import Reveal, { ImageReveal } from "@/components/Reveal";
import { photos, site, whyChooseUs } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us – Home Interior Designer in Delhi",
  description:
    "Learn about Royal Sam Interior, a residential interior design company in Delhi NCR, our design philosophy, vision and mission for creating elegant, functional homes.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Royal Sam Interior", url: "/about" },
};

const philosophy = [
  { title: "Light", text: "We plan natural and artificial light together, so every room has depth, warmth and mood." },
  { title: "Proportion", text: "Furniture, ceilings and wall elements are sized to the room — never too much, never too little." },
  { title: "Material", text: "Finishes are chosen for how they feel and age, not only for how they photograph." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Interiors with a sense of calm, craft and character."
        intro={`Royal Sam Interior designs refined residential interiors for homeowners across ${site.serviceArea}.`}
        photo="livingWarm"
        focus="50% 45%"
      />

      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Who We Are" title="A design studio devoted to the modern Indian home" />
          </div>
          <Reveal delay={0.1} className="space-y-6 text-[15px] leading-relaxed text-stone-muted md:text-base lg:col-span-7 lg:pt-14">
            <p className="font-serif text-2xl leading-snug text-charcoal md:text-3xl">
              We create homes that feel elegant, work effortlessly and reflect the people who live in them.
            </p>
            <p>
              Royal Sam Interior is a professional interior design company serving Delhi, Noida, Greater Noida, Ghaziabad,
              Gurugram and Faridabad. Our work spans modular kitchens, living rooms, bedrooms, wardrobes, false ceilings and
              complete home interiors.
            </p>
            <p>
              Every project begins by listening — to how you use your home, what you love and what isn&rsquo;t working
              today. From there, we shape layouts, select materials and refine details until the space feels both
              beautiful and completely natural to live in.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial image pair */}
      <section className="pb-24 md:pb-32">
        <div className="container-site grid gap-6 md:grid-cols-12">
          <ImageReveal className="aspect-[4/5] bg-stone-line md:col-span-7 md:aspect-[5/4]">
            <Image src={photos.residence.src} alt={photos.residence.alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" style={{ objectPosition: "50% 65%" }} />
          </ImageReveal>
          <ImageReveal delay={0.15} className="aspect-[4/5] bg-stone-line md:col-span-5 md:mt-24 md:aspect-auto">
            <Image src={photos.kitchen.src} alt={photos.kitchen.alt} fill sizes="(min-width:768px) 42vw, 100vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section bg-white">
        <div className="container-site">
          <SectionHeading
            eyebrow="Design Philosophy"
            title="Timeless over trendy. Considered over crowded."
            intro="Our interiors are calm, warm and quietly luxurious. We favour clean lines, layered lighting and natural textures — and we let every room breathe."
            align="center"
          />
          <div className="mt-20 grid gap-px bg-stone-line md:grid-cols-3">
            {philosophy.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="bg-white p-10 text-center md:p-14">
                <p className="font-serif text-5xl font-light italic text-gold">{p.title}</p>
                <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-stone-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section bg-espresso text-ivory">
        <div className="container-site grid gap-16 md:grid-cols-2 md:gap-24">
          <Reveal>
            <p className="eyebrow">Our Vision</p>
            <p className="mt-8 font-serif text-3xl font-light leading-snug md:text-4xl">
              To be a trusted name for elegant, personalised home interiors across Delhi NCR — known for spaces that stay
              beautiful long after handover.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow">Our Mission</p>
            <p className="mt-8 font-serif text-3xl font-light leading-snug md:text-4xl">
              To guide every client with clarity — thoughtful design, honest material advice and careful execution — so
              creating a home feels as good as living in it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="What You Can Expect" title="Our commitments to every client" />
          <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 3) * 0.08} className="border-t border-stone-line pt-6">
                <h3 className="font-serif text-2xl">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-muted">{w.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}

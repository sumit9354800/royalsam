import Image from "next/image";
import { photos, site, whatsappLink } from "@/lib/site";
import Button from "./Button";
import Reveal from "./Reveal";

export default function CTASection({
  title = "Ready to Transform Your Space?",
  text = `Share a few details about your home and our design team will get back to you for a free consultation, anywhere in ${site.serviceArea}.`,
}: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-espresso py-28 md:py-40">
      <Image src={photos.livingWarm.src} alt="" fill sizes="100vw" className="object-cover opacity-25" style={{ objectPosition: "50% 30%" }} />
      <div aria-hidden className="absolute inset-0 bg-espresso/60" />
      <div className="container-site relative text-center">
        <Reveal>
          <p className="eyebrow eyebrow-plain">Begin Your Project</p>
          <h2 className="mx-auto mt-6 max-w-4xl font-serif text-5xl font-light leading-[1.05] text-ivory md:text-7xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/70">{text}</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact">Discuss Your Project</Button>
            <Button href={whatsappLink()} variant="outline-light" icon={false}>
              Enquire on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

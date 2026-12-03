import Image from "next/image";
import Link from "next/link";
import { photos, type Project } from "@/lib/site";
import Reveal, { ImageReveal } from "./Reveal";

type Props = { project: Project; aspect: string; focus?: string; sizes: string; index: number };

export default function ProjectFeature({ project, aspect, focus = "50% 50%", sizes, index }: Props) {
  const p = photos[project.photo];
  return (
    <article>
      <Link href={`/projects#${project.id}`} className="group block" aria-label={`View ${project.title}`}>
        <ImageReveal className={`${aspect} bg-stone-line`} delay={index * 0.1}>
          <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105" style={{ objectPosition: focus }} />
        </ImageReveal>
        <Reveal className="mt-6 flex items-start justify-between gap-6" delay={0.1}>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-luxe text-gold">{project.label}</p>
            <h3 className="mt-3 font-serif text-3xl text-charcoal transition-colors group-hover:text-walnut md:text-4xl">{project.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-muted">{project.description}</p>
          </div>
          <span className="hidden font-serif text-5xl font-light italic text-stone-line md:block">0{index + 1}</span>
        </Reveal>
      </Link>
    </article>
  );
}

import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/site";
import HeroText from "./HeroText";

type Props = { eyebrow: string; title: string; intro: string; photo: PhotoKey; focus?: string };

/** Shorter image hero used on inner pages. */
export default function PageHero({ eyebrow, title, intro, photo, focus = "50% 50%" }: Props) {
  const p = photos[photo];
  return (
    <section className="relative flex min-h-[68svh] items-end overflow-hidden bg-espresso pb-16 pt-40 md:pb-24">
      <Image src={p.src} alt="" fill priority sizes="100vw" className="object-cover opacity-80" style={{ objectPosition: focus }} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/40" />
      <div className="container-site relative">
        <HeroText eyebrow={eyebrow} title={title} intro={intro} />
      </div>
    </section>
  );
}

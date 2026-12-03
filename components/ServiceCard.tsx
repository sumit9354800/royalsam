import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/site";
import ServiceImage from "./ServiceImage";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link href={`/services#${service.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-line">
        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.06]">
          <ServiceImage service={service} sizes={service.zoom ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"} />
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="absolute left-5 top-5 font-serif text-lg italic text-white/90">{String(index + 1).padStart(2, "0")}</span>
        <span className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-ivory text-charcoal opacity-0 transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <h3 className="mt-6 font-serif text-2xl leading-snug text-charcoal transition-colors group-hover:text-walnut">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone-muted">{service.short}</p>
    </Link>
  );
}

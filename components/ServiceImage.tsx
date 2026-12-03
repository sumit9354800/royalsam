import Image from "next/image";
import { photos, type Service } from "@/lib/site";

/** Renders a service photo, optionally zoomed into a detail of the source image. */
export default function ServiceImage({ service, sizes, className = "" }: { service: Service; sizes: string; className?: string }) {
  const p = photos[service.photo];
  const zoom = service.zoom ?? 1;
  return (
    <div className="absolute inset-0" style={{ transform: zoom > 1 ? `scale(${zoom})` : undefined, transformOrigin: service.focus }}>
      <Image src={p.src} alt={`${service.title} – Royal Sam Interior, Delhi NCR`} fill sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: service.focus }} />
    </div>
  );
}

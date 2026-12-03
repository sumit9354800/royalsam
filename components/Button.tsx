import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "gold" | "outline-light" | "outline-dark" | "dark";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-white hover:bg-gold-dark",
  dark: "bg-espresso text-ivory hover:bg-walnut",
  "outline-light": "border border-white/50 text-white hover:border-white hover:bg-white hover:text-charcoal",
  "outline-dark": "border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

export default function Button({ href, children, variant = "gold", icon = true, external, className = "", ariaLabel }: Props) {
  const cls = `group inline-flex items-center justify-center gap-3 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] transition-all duration-500 ease-luxe ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-500 ease-luxe group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}

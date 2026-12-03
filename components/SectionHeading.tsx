import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", as = "h2" }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${center ? "eyebrow-plain" : ""}`}>{eyebrow}</p>
      <H className={`mt-6 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.6rem] ${tone === "dark" ? "text-ivory" : "text-charcoal"}`}>{title}</H>
      {intro && <p className={`mt-6 text-[15px] leading-relaxed md:text-base ${tone === "dark" ? "text-ivory/65" : "text-stone-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

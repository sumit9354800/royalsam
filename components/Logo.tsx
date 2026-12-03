export default function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-charcoal" : "text-white";
  return (
    <span className="flex items-center gap-3">
      <span aria-hidden className="flex h-10 w-10 items-center justify-center border border-gold font-serif text-xl italic text-gold">
        RS
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[22px] font-medium tracking-wide transition-colors duration-500 ${text}`}>Royal Sam</span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.42em] text-gold">Interior</span>
      </span>
    </span>
  );
}

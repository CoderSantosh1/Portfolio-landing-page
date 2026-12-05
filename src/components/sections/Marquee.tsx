import { site } from "@/data";

/* ---------------- Marquee of categories ---------------- */
export default function Marquee() {
  const { items } = site.marquee;
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink/10 py-6">
      <div className="flex w-max animate-marquee gap-10">
        {row.map((c, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-5xl font-extrabold uppercase md:text-7xl">
            <span className={i % 2 ? "text-ink" : "text-outline"}>{c}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

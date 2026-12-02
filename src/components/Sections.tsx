"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import { Counter, Reveal, SplitText, Stagger, staggerItem } from "./Motion";
import { categories, gallery, instagram, profile, services, stats, strip } from "@/lib/data";

/* ---------------- Marquee of categories ---------------- */
export function Marquee() {
  const row = [...categories, ...categories];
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

/* ---------------- Work: masonry + filter + lightbox ---------------- */
const filters = ["All", "Portraits", "Landscapes", "Architecture", "Nature"];

export function Work() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = filter === "All" ? gallery : gallery.filter((g) => g.category === filter);

  return (
    <section id="work" className="px-4 py-24 sm:px-8">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 px-2">
        <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase">
          <SplitText text="Selected Work" />
        </h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${filter === f ? "text-white" : "text-ink/50 hover:text-ink"}`}
            >
              {filter === f && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="columns-2 gap-3 md:columns-3 xl:columns-4 [&>*]:mb-3">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button
              key={g.src}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(gallery.indexOf(g))}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg"
            >
              <Image
                src={g.src}
                alt={g.category}
                width={800}
                height={1000}
                sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
                className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[4/3]" : "aspect-square"}`}
              />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 transition duration-500 group-hover:opacity-100">
                <span className="scale-50 rounded-full bg-white px-5 py-2 text-xs uppercase tracking-[0.2em] text-ink transition duration-500 group-hover:scale-100">View</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-paper/95"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div key={open} className="relative h-[85vh] w-[90vw]" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 26 }}>
              <Image src={gallery[open].src} alt={gallery[open].category} fill sizes="90vw" className="object-contain" />
            </motion.div>
            <button aria-label="Close" className="absolute top-6 right-6 text-4xl text-ink">×</button>
            <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + gallery.length) % gallery.length); }} className="absolute left-4 grid h-14 w-14 place-items-center rounded-full border border-ink/20 text-ink hover:bg-ink hover:text-white">←</button>
            <button aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % gallery.length); }} className="absolute right-4 grid h-14 w-14 place-items-center rounded-full border border-ink/20 text-ink hover:bg-ink hover:text-white">→</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Full-width parallax banner ---------------- */
export function Banner({ src, line, accent }: { src: string; line: string; accent: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const clip = useTransform(scrollYProgress, [0, 0.4], ["inset(12% 8% 12% 8% round 24px)", "inset(0% 0% 0% 0% round 0px)"]);

  return (
    <motion.section ref={ref} style={{ clipPath: clip }} className="relative h-[90vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/30" />
      <div className="relative flex h-full items-center justify-center px-6 text-center">
        <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-none text-white">
          <SplitText text={line} /> <span className="text-accent"><SplitText text={accent} delay={0.3} /></span>
        </h2>
      </div>
    </motion.section>
  );
}

/* ---------------- Horizontal scroll strip (pinned) ---------------- */
export function Journeys() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-6 pl-6 sm:pl-10">
          <div className="flex w-[70vw] shrink-0 items-center md:w-[30vw]">
            <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-none">
              Jour&shy;neys <span className="block text-outline">→</span>
            </h2>
          </div>
          {strip.map((s, i) => (
            <figure key={s.src} className="group relative h-[65vh] w-[75vw] shrink-0 overflow-hidden rounded-2xl md:w-[38vw]">
              <Image src={s.src} alt={s.title} fill sizes="(min-width:768px) 38vw, 75vw" className="object-cover transition duration-1000 group-hover:scale-110" />
              <figcaption className="absolute text-white inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-6">
                <span className="font-display text-3xl font-extrabold uppercase">{s.title}</span>
                <span className="text-sm text-white/60">0{i + 1}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const down = useTransform(scrollYProgress, [0, 1], [-40, 60]);

  return (
    <section id="about" className="px-6 py-28 sm:px-10">
      <div ref={ref} className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative h-[560px] md:h-[680px]">
          <motion.div style={{ y: down }} className="absolute top-0 left-0 h-[75%] w-[68%] overflow-hidden rounded-2xl">
            <Image src="/images/about.jpg" alt={profile.name} fill sizes="40vw" className="object-cover" />
          </motion.div>
          <motion.div style={{ y: up }} className="absolute right-0 bottom-0 h-[55%] w-[50%] overflow-hidden rounded-2xl border-8 border-paper">
            <Image src="/images/gear-1.jpg" alt="Camera" fill sizes="30vw" className="object-cover" />
          </motion.div>
          <motion.div
            className="absolute top-8 right-4 grid h-28 w-28 place-items-center rounded-full bg-accent text-center font-display text-xs font-bold uppercase leading-tight text-ink"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
          >
            ✦ Since<br />2014 ✦
          </motion.div>
        </div>

        <div>
          <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-[0.9]">
            <SplitText text="Hi, I'm" />
            <br />
            <span className="text-accent"><SplitText text={profile.name.split(" ")[0] + "."} delay={0.2} /></span>
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-md text-lg text-ink/60">I chase light, people and quiet places.</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-5xl font-extrabold">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-ink/50">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services: image cards ---------------- */
export function Services() {
  return (
    <section id="services" className="px-4 py-24 sm:px-8">
      <h2 className="mb-12 px-2 font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase">
        <SplitText text="Services" />
      </h2>
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.a key={s.title} href="#contact" variants={staggerItem} className="group relative block h-[70vh] text-white min-h-[420px] overflow-hidden rounded-2xl">
            <Image src={s.src} alt={s.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover grayscale transition duration-1000 group-hover:scale-110 group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <span className="absolute top-6 left-6 font-display text-sm text-white/60">0{i + 1}</span>
            <div className="absolute inset-x-6 bottom-6">
              <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.5rem)] font-extrabold uppercase leading-none">{s.title}</h3>
              <div className="mt-4 flex items-center justify-between overflow-hidden">
                <span className="text-white/80">{s.price}</span>
                <span className="grid h-12 w-12 translate-y-16 place-items-center rounded-full bg-accent text-white transition duration-500 group-hover:translate-y-0 group-hover:rotate-[-45deg]">→</span>
              </div>
            </div>
          </motion.a>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------------- Instagram-style tile grid ---------------- */
export function Tiles() {
  return (
    <section className="py-24">
      <div className="mb-10 flex items-center justify-between px-6 sm:px-10">
        <h2 className="font-display text-3xl font-extrabold uppercase md:text-5xl">@aria.shoots</h2>
        <a href="#" className="text-xs uppercase tracking-[0.25em] text-accent hover:underline">Follow ↗</a>
      </div>
      <Stagger className="grid grid-cols-3 md:grid-cols-6">
        {instagram.map((src) => (
          <motion.div key={src} variants={staggerItem} className="group relative aspect-square overflow-hidden">
            <Image src={src} alt="" fill sizes="(min-width:768px) 17vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 grid place-items-center bg-accent/80 text-3xl text-white opacity-0 transition duration-500 group-hover:opacity-100">♥</div>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}

/* ---------------- Contact banner + footer ---------------- */
export function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      <Image src="/images/banner-3.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-paper/85" />
      <div className="relative grid gap-14 px-6 py-32 sm:px-10 lg:grid-cols-2 lg:items-end">
        <div>
          <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-[0.9]">
            <SplitText text="Let's work" />
            <br />
            <span className="text-accent"><SplitText text="together" delay={0.2} /></span>
          </h2>
          <Reveal delay={0.3}>
            <a href={`mailto:${profile.email}`} className="group mt-10 inline-flex items-center gap-4 text-2xl md:text-3xl">
              {profile.email}
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white transition duration-500 group-hover:rotate-[-45deg]">→</span>
            </a>
            <p className="mt-4 text-ink/50">{profile.phone}</p>
          </Reveal>
        </div>

        <Reveal y={60}>
          <form onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-ink/10 bg-white/80 shadow-xl p-8 backdrop-blur-md">
            {["Name", "Email"].map((f) => (
              <input key={f} name={f.toLowerCase()} type={f === "Email" ? "email" : "text"} required placeholder={f} className="w-full border-b border-ink/20 bg-transparent py-3 text-ink outline-none placeholder:text-ink/40 focus:border-accent" />
            ))}
            <textarea name="message" rows={3} required placeholder="Your idea" className="w-full resize-none border-b border-ink/20 bg-transparent py-3 text-ink outline-none placeholder:text-ink/40 focus:border-accent" />
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full rounded-full bg-accent py-4 text-xs font-bold uppercase tracking-[0.25em] text-ink">
              Send
            </motion.button>
            <AnimatePresence>
              {sent && (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center text-sm text-accent">
                  Thanks! I&apos;ll be in touch.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>

      <footer className="relative flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 px-6 py-6 text-xs uppercase tracking-[0.2em] text-ink/50 sm:px-10">
        <span>© 2026 {profile.name}</span>
        <span className="flex gap-6">
          <a href="#" className="hover:text-accent">Instagram</a>
          <a href="#" className="hover:text-accent">Behance</a>
          <a href="#home" className="hover:text-accent">Top ↑</a>
        </span>
      </footer>
    </section>
  );
}

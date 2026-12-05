"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data";

const data = site.hero;
const ease = [0.22, 1, 0.36, 1] as const;

/* Fades + slides an element in on page load */
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

/* ---------------- Hero: portfolio intro + photo collage ---------------- */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const cardUp = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const cardDown = useTransform(scrollYProgress, [0, 1], [0, 200]);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % data.slides.length), data.intervalMs);
    return () => clearInterval(t);
  }, []);

  const slide = data.slides[index];
  const words = data.titlePrefix.split(" ");

  return (
    <section id="home" ref={ref} className="relative overflow-hidden bg-paper px-6 pt-28 pb-16 sm:px-10 lg:min-h-[100svh] lg:pt-32">
      {/* soft background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 -left-40 h-[420px] w-[420px] rounded-full bg-ink/5 blur-3xl" />

      <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* ---------- text ---------- */}
        <div>
          <motion.p {...rise(0.1)} className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-xs font-medium text-ink/80 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {data.badge}
          </motion.p>

          <motion.p {...rise(0.2)} className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-ink/50">
            {data.eyebrow}
          </motion.p>

          <h1 className="mt-4 text-[clamp(2.75rem,7vw,6.25rem)] leading-[1.02] font-bold tracking-tight text-ink">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-bottom">
                <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.25 + i * 0.08, ease }}>
                  {w}
                </motion.span>
              </span>
            ))}
            <span className="relative inline-block overflow-hidden align-bottom text-accent">
              <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.25 + words.length * 0.08, ease }}>
                {data.titleHighlight}
              </motion.span>
            </span>
            {/* hand-drawn underline */}
            <svg viewBox="0 0 300 20" aria-hidden="true" className="mt-1 block h-4 w-[min(55%,320px)] text-accent sm:h-5">
              <motion.path
                d="M4 14 C 60 4, 140 4, 296 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 1, ease }}
              />
            </svg>
          </h1>

          <motion.p {...rise(0.6)} className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
            {data.description}
          </motion.p>

       

          
        </div>

        {/* ---------- photo collage ---------- */}
        <div className="relative mx-auto h-[460px] w-full max-w-[560px] sm:h-[560px] lg:h-[640px]">
          {/* main frame with changing photos */}
          <motion.div
            style={{ y: frameY }}
            initial={{ clipPath: "inset(100% 0% 0% 0% round 32px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
            transition={{ duration: 1.3, delay: 0.3, ease }}
            className="absolute top-0 right-0 bottom-10 left-[12%] overflow-hidden rounded-[2rem] bg-ink/5 shadow-2xl"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease }}
              >
                <Image src={slide.src} alt={slide.alt} fill preload={index === 0} sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
            {/* caption + slide dots */}
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
              <AnimatePresence mode="wait">
                <motion.span
                  key={slide.caption}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm font-semibold"
                >
                  {slide.caption}
                </motion.span>
              </AnimatePresence>
              <div className="flex gap-1.5">
                {data.slides.map((s, i) => (
                  <button
                    key={s.id}
                    aria-label={`Show ${s.caption}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* floating photo — top left */}
          <motion.div style={{ y: cardUp }} className="absolute top-12 left-0 z-10 w-[34%]">
            <motion.div
              initial={{ opacity: 0, rotate: -14, scale: 0.8 }}
              animate={{ opacity: 1, rotate: -6, scale: 1 }}
              transition={{ duration: 1, delay: 0.9, ease }}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl border-[6px] border-white bg-ink/10 shadow-xl"
            >
              <Image src={data.floating[0].src} alt={data.floating[0].alt} fill sizes="200px" className="object-cover" />
            </motion.div>
          </motion.div>

          {/* floating photo — bottom right */}
          <motion.div style={{ y: cardDown }} className="absolute right-[-4%] bottom-0 z-10 w-[30%]">
            <motion.div
              initial={{ opacity: 0, rotate: 14, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 5, scale: 1 }}
              transition={{ duration: 1, delay: 1.05, ease }}
              className="relative aspect-square overflow-hidden rounded-2xl border-[6px] border-white bg-ink/10 shadow-xl"
            >
              <Image src={data.floating[1].src} alt={data.floating[1].alt} fill sizes="180px" className="object-cover" />
            </motion.div>
          </motion.div>

          {/* stat card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="absolute bottom-32 left-0 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl"
          >
            <p className="text-3xl font-bold tracking-tight text-ink">{data.stat.value}</p>
            <p className="text-xs text-ink/60">{data.stat.label}</p>
          </motion.div>

          {/* spinning round badge */}
          <motion.a
            href={data.scroll.href}
            aria-label={data.scroll.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.3, ease }}
            className="absolute -top-4 right-2 z-20 grid h-28 w-28 place-items-center rounded-full bg-accent text-white shadow-xl sm:right-6"
          >
            <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 16, ease: "linear" }}>
              <defs>
                <path id="hero-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-white text-[9px] font-semibold uppercase tracking-[0.2em]">
                <textPath href="#hero-circle">{data.circleText}</textPath>
              </text>
            </motion.svg>
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="text-xl">
              ↓
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}

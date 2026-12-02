"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/lib/data";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = useCallback((step: number) => {
    setDir(step);
    setIndex((i) => (i + step + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go, index]);

  const slide = heroSlides[index];

  return (
    <section id="home" ref={ref} aria-label="Featured photography" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink">
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={slide.src}
          custom={dir}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.15, x: dir * 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* slow Ken Burns zoom */}
          <motion.div className="absolute inset-0" animate={{ scale: [1, 1.08] }} transition={{ duration: 8, ease: "linear" }}>
            <Image src={slide.src} alt={slide.alt} fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/30" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-xs font-semibold uppercase text-white/80"
        >
          People · Places · Moments
        </motion.p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          {["Stories", "told through"].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.5 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}{" "}
                {i === 1 && <em className="text-accent">light.</em>}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-10 flex flex-wrap gap-4">
          <a href="#portfolio" className="group rounded-full bg-accent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-ink">
            View Work <span className="inline-block transition group-hover:translate-x-1">→</span>
          </a>
          <a href="#contact" className="rounded-full border border-white/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white hover:bg-white/10">
            Book a Session
          </a>
        </motion.div>
      </motion.div>

      {/* controls */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button aria-label="Previous image" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/60 text-white transition hover:scale-110 hover:bg-white hover:text-ink">
          ←
        </button>
        <div className="flex gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
              className="relative h-1 w-8 overflow-hidden rounded-full bg-white/30"
            >
              {i === index && (
                <motion.span key={index} className="absolute inset-y-0 left-0 bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 6, ease: "linear" }} />
              )}
            </button>
          ))}
        </div>
        <button aria-label="Next image" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-white/60 text-white transition hover:scale-110 hover:bg-white hover:text-ink">
          →
        </button>
      </div>

      <motion.div
        className="absolute right-8 bottom-8 z-10 hidden text-[10px] uppercase tracking-[0.3em] text-white/70 sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        Scroll ↓
      </motion.div>
    </section>
  );
}

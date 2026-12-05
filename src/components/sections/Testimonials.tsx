"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { SplitText } from "@/components/ui/Motion";
import { testimonials } from "@/lib/data";

const AUTOPLAY_MS = 6000;

/* ---------------- Testimonials: auto-playing slider ---------------- */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  const go = useCallback((step: number) => {
    setDir(step);
    setIndex((i) => (i + step + testimonials.length) % testimonials.length);
  }, []);

  const goTo = (i: number) => {
    setDir(i > index ? 1 : -1);
    setIndex(i);
  };

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <section id="testimonials" className="px-6 py-24 sm:px-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.25rem,7vw,6rem)] font-extrabold uppercase leading-[0.9]">
          <SplitText text="Kind" /> <span className="text-accent"><SplitText text="words" delay={0.15} /></span>
        </h2>
        <p className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-ink/50">
          <span className="text-accent">★★★★★</span> 5.0 from 120+ clients
        </p>
      </div>

      <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        {/* client photo */}
        <motion.div
          className="relative aspect-[4/5] max-h-[620px] w-full cursor-grab overflow-hidden rounded-3xl bg-ink/5 active:cursor-grabbing sm:aspect-[4/3] lg:aspect-[4/5]"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.4}
          onDragEnd={onDragEnd}
        >
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={t.photo}
              custom={dir}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.12, x: dir * 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={t.photo} alt={t.name} fill sizes="(min-width:1024px) 40vw, 100vw" className="pointer-events-none object-cover" draggable={false} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-5 left-5 grid h-14 w-14 place-items-center rounded-full bg-accent font-display text-4xl leading-none text-white shadow-lg">“</div>
        </motion.div>

        {/* quote */}
        <div>
          <div className="relative min-h-[220px] sm:min-h-[200px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-accent" aria-label="5 out of 5 stars">★★★★★</p>
                <blockquote className="mt-4 font-display text-[clamp(1.4rem,3.2vw,2.6rem)] font-bold leading-tight">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-xs uppercase tracking-[0.25em] text-ink/50">{t.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6">
            <div className="flex items-center gap-2">
              {testimonials.map((c, i) => (
                <button
                  key={c.name}
                  aria-label={`Show review from ${c.name}`}
                  onClick={() => goTo(i)}
                  className={`relative h-11 w-11 overflow-hidden rounded-full transition sm:h-12 sm:w-12 ${i === index ? "ring-2 ring-accent ring-offset-2 ring-offset-paper" : "opacity-50 grayscale hover:opacity-100 hover:grayscale-0"}`}
                >
                  <Image src={c.photo} alt="" fill sizes="48px" className="object-cover" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="font-display text-sm font-bold">
                {String(index + 1).padStart(2, "0")} <span className="text-ink/40">/ {String(testimonials.length).padStart(2, "0")}</span>
              </span>
              <button aria-label="Previous review" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition hover:border-accent hover:bg-accent hover:text-white">
                <Icon name="left" />
              </button>
              <button aria-label="Next review" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition hover:bg-accent">
                <Icon name="right" />
              </button>
            </div>
          </div>

          {/* autoplay progress */}
          <div className="mt-4 h-0.5 w-full overflow-hidden bg-ink/10">
            <motion.div
              key={`${index}-${paused}`}
              className="h-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: paused ? 0 : "100%" }}
              transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

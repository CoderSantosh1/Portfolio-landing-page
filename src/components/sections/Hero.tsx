"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { heroSlides, profile } from "@/lib/data";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-paper">
      <motion.div style={{ scale }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={heroSlides[index]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={heroSlides[index]} alt="" fill preload={index === 0} sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />

      <motion.div style={{ y: titleY, opacity: fade }} className="relative z-10 flex h-full flex-col items-center justify-end pb-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-4 text-xs uppercase tracking-[0.5em] text-white/80"
        >
          {profile.role} · {profile.city}
        </motion.p>
        <h1 className="font-display text-[13vw] leading-[0.85] font-extrabold tracking-tighter text-white uppercase md:text-[11vw]">
          {profile.name.split(" ").map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
      </motion.div>

      {/* slide counter */}
      <div className="absolute bottom-8 left-6 z-10 flex items-center gap-3 font-display text-sm text-white sm:left-10">
        <span>0{index + 1}</span>
        <span className="relative h-px w-16 bg-white/30">
          <motion.span key={index} className="absolute inset-y-0 left-0 bg-white" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 5, ease: "linear" }} />
        </span>
        <span className="text-white/50">0{heroSlides.length}</span>
      </div>
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute right-6 bottom-6 z-10 grid h-14 w-14 place-items-center rounded-full border border-white/40 text-white sm:right-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        ↓
      </motion.a>
    </section>
  );
}

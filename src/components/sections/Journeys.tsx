"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { strip } from "@/lib/data";

/* ---------------- Horizontal scroll strip (pinned) ---------------- */
export default function Journeys() {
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

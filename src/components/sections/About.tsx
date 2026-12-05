"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Counter, Reveal, SplitText } from "@/components/ui/Motion";
import { site } from "@/data";

/* ---------------- About ---------------- */
export default function About() {
  const data = site.about;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const up = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const down = useTransform(scrollYProgress, [0, 1], [-40, 60]);

  return (
    <section id="about" className="px-6 py-28 sm:px-10">
      <div ref={ref} className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative h-[560px] md:h-[680px]">
          <motion.div style={{ y: down }} className="absolute top-0 left-0 h-[75%] w-[68%] overflow-hidden rounded-2xl">
            <Image src={data.mainImage.src} alt={data.mainImage.alt} fill sizes="40vw" className="object-cover" />
          </motion.div>
          <motion.div style={{ y: up }} className="absolute right-0 bottom-0 h-[55%] w-[50%] overflow-hidden rounded-2xl border-8 border-paper">
            <Image src={data.secondImage.src} alt={data.secondImage.alt} fill sizes="30vw" className="object-cover" />
          </motion.div>
          <motion.div
            className="absolute top-8 right-4 grid h-28 w-28 place-items-center rounded-full bg-accent text-center font-display text-xs font-bold uppercase leading-tight text-ink"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
          >
            ✦ {data.badge.top}<br />{data.badge.bottom} ✦
          </motion.div>
        </div>

        <div>
          <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-[0.9]">
            <SplitText text={data.titlePrefix} />
            <br />
            <span className="text-accent"><SplitText text={data.titleHighlight} delay={0.2} /></span>
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-md text-lg text-ink/60">{data.description}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8">
            {data.stats.map((s) => (
              <div key={s.id}>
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

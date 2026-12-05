"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Icon from "@/components/ui/Icon";
import { Counter, SplitText, Stagger, staggerItem } from "@/components/ui/Motion";
import { site } from "@/data";

export default function WhyUs() {
  const data = site.whyUs;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section id="why-us" ref={ref} className="px-6 py-24 sm:px-10">
      <div className="grid items-center gap-14 lg:grid-cols-[5fr_7fr]">
        {/* image + rating badge */}
        <div className="relative h-[420px] sm:h-[520px] lg:h-[620px]">
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <motion.div style={{ y: imgY }} className="absolute -inset-y-14 inset-x-0">
              <Image src={data.image.src} alt={data.image.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.3 }}
            className="absolute -bottom-6 left-4 rounded-2xl bg-white p-5 shadow-2xl sm:left-8"
          >
            <p className="font-display text-4xl font-extrabold">
              {data.rating.score} <span className="text-accent">★</span>
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ink/50">
              <Counter to={data.rating.clients} suffix={data.rating.suffix} /> {data.rating.label}
            </p>
          </motion.div>
        </div>

        {/* reasons */}
        <div>
          <h2 className="font-display text-[clamp(2.25rem,7vw,6rem)] font-extrabold uppercase leading-[0.9]">
            <SplitText text={data.titlePrefix} /> <span className="text-accent"><SplitText text={data.titleHighlight} delay={0.15} /></span>
          </h2>
          <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            {data.reasons.map((w, i) => (
              <motion.div
                key={w.id}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className="group flex items-start gap-4 rounded-2xl border border-ink/10 bg-white p-5 transition-shadow hover:shadow-xl"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition duration-500 group-hover:rotate-12 group-hover:bg-accent group-hover:text-white">
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-ink/30">0{i + 1}</p>
                  <h3 className="font-display text-lg font-bold uppercase leading-tight">{w.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{w.text}</p>
                </div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

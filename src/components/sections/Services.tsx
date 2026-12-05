"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SplitText, Stagger, staggerItem } from "@/components/ui/Motion";
import { services } from "@/lib/data";

/* ---------------- Services: image cards ---------------- */
export default function Services() {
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

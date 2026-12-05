"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";
import Icon from "@/components/ui/Icon";
import { Stagger, staggerItem } from "@/components/ui/Motion";
import { site } from "@/data";

/* ---------------- Instagram-style tile grid (opens lightbox) ---------------- */
export default function Tiles() {
  const [open, setOpen] = useState<number | null>(null);
  const data = site.tiles;
  const items = data.images.map((img) => ({ ...img, caption: data.handle }));
  return (
    <section className="py-24">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 sm:px-10">
        <h2 className="min-w-0 font-display text-[clamp(1.25rem,6vw,3rem)] font-extrabold uppercase">{data.handle}</h2>
        <a href={data.follow.href} className="shrink-0 text-xs uppercase tracking-[0.25em] text-accent hover:underline">{data.follow.label}</a>
      </div>
      <Stagger className="grid grid-cols-3 md:grid-cols-6">
        {items.map((it, i) => (
          <motion.button key={it.id} variants={staggerItem} onClick={() => setOpen(i)} aria-label={`Open ${it.alt}`} className="group relative aspect-square overflow-hidden">
            <Image src={it.src} alt={it.alt} fill sizes="(min-width:768px) 17vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 grid place-items-center bg-accent/80 text-white opacity-0 transition duration-500 group-hover:opacity-100">
              <Icon name="expand" className="h-7 w-7" />
            </div>
          </motion.button>
        ))}
      </Stagger>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}

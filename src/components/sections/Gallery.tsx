"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";
import Icon from "@/components/ui/Icon";
import { SplitText } from "@/components/ui/Motion";
import { site } from "@/data";

// Bento layout for exactly 12 tiles: fills a 4-column grid (desktop) and a 2-column grid (mobile) with no gaps
const spans = [
  "col-span-2 md:row-span-2", "", "md:row-span-2", "",
  "", "md:col-span-2", "", "md:row-span-2",
  "", "md:col-span-2", "md:col-span-2", "col-span-2 md:col-span-1",
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const data = site.gallery;
  const galleryPhotos = data.photos;

  return (
    <section id="gallery" className="px-4 py-24 sm:px-8">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 px-2">
        <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-[0.9]">
          <SplitText text={data.titlePrefix} /> <span className="text-accent"><SplitText text={data.titleHighlight} delay={0.15} /></span>
        </h2>
        <p className="text-xs uppercase tracking-[0.3em] text-ink/50">{galleryPhotos.length} {data.hint}</p>
      </div>

      <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4 lg:auto-rows-[230px]">
        {galleryPhotos.map((p, i) => (
          <motion.button
            key={p.id}
            onClick={() => setOpen(i)}
            aria-label={`Open ${p.alt}`}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden rounded-xl bg-ink/5 ${spans[i % spans.length]}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover transition duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition duration-500 group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 text-left text-[10px] font-semibold uppercase tracking-[0.25em] text-white sm:bottom-4 sm:left-4 sm:text-xs">
              {p.caption}
            </span>
            <span className="absolute top-3 right-3 grid h-9 w-9 scale-0 place-items-center rounded-full bg-white text-ink transition duration-500 group-hover:scale-100">
              <Icon name="expand" className="h-4 w-4" />
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox items={galleryPhotos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}

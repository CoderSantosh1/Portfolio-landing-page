"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "@/components/ui/Lightbox";
import { SplitText } from "@/components/ui/Motion";
import { site } from "@/data";

/* ---------------- Work: masonry + filter + lightbox ---------------- */
const data = site.work;
const gallery = data.items;
const filters = [data.allLabel, ...data.filters];

export default function Work() {
  const [filter, setFilter] = useState(data.allLabel);
  const [open, setOpen] = useState<number | null>(null);
  const items = filter === data.allLabel ? gallery : gallery.filter((g) => g.category === filter);

  return (
    <section id="work" className="px-4 py-24 sm:px-8">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6 px-2">
        <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase">
          <SplitText text={data.title} />
        </h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-5 py-2 text-xs uppercase tracking-[0.2em] transition-colors ${filter === f ? "text-white" : "text-ink/50 hover:text-ink"}`}
            >
              {filter === f && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="columns-2 gap-3 md:columns-3 xl:columns-4 [&>*]:mb-3">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setOpen(i)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-lg"
            >
              <Image
                src={g.src}
                alt={g.category}
                width={800}
                height={1000}
                sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
                className={`w-full object-cover transition duration-700 group-hover:scale-110 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[4/3]" : "aspect-square"}`}
              />
              <span className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 transition duration-500 group-hover:opacity-100">
                <span className="scale-50 rounded-full bg-white px-5 py-2 text-xs uppercase tracking-[0.2em] text-ink transition duration-500 group-hover:scale-100">{data.viewLabel}</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <Lightbox
        items={items.map((g) => ({ src: g.src, alt: g.category, caption: g.category }))}
        index={open}
        onClose={() => setOpen(null)}
        onChange={setOpen}
      />
    </section>
  );
}

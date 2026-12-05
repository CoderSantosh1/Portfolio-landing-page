"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 120 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -120 }),
};

export type LightboxItem = { src: string; alt: string; caption?: string };

/**
 * Full-screen image viewer.
 * - Previous / Next / Close buttons
 * - Keyboard: ← → to move, Esc to close
 * - Swipe left/right on touch screens
 * - Clickable thumbnail strip, image counter, page scroll locked while open
 */
export default function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const open = index !== null && items.length > 0;
  const [dir, setDir] = useState(1);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDir(step);
      onChange((index + step + items.length) % items.length);
    },
    [index, items.length, onChange]
  );

  // keyboard + scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  // keep active thumbnail in view
  useEffect(() => {
    if (index === null) return;
    const el = thumbsRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
  };

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[80] flex flex-col bg-paper/95 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* top bar */}
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <span className="font-display text-sm font-bold tracking-wider text-ink">
              {String(index! + 1).padStart(2, "0")} <span className="text-ink/40">/ {String(items.length).padStart(2, "0")}</span>
            </span>
            {item.caption && <span className="hidden text-xs uppercase tracking-[0.3em] text-ink/60 sm:block">{item.caption}</span>}
            <button
              aria-label="Close viewer"
              onClick={onClose}
              className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition hover:rotate-90 hover:bg-accent"
            >
              <Icon name="close" />
            </button>
          </div>

          {/* image stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 sm:px-20" onClick={onClose}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={item.src}
                custom={dir}
                variants={slide}
                className="relative h-full w-full cursor-grab active:cursor-grabbing"
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={item.src} alt={item.alt} fill sizes="100vw" className="pointer-events-none object-contain select-none" draggable={false} />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  aria-label="Previous image"
                  onClick={(e) => { e.stopPropagation(); go(-1); }}
                  className="absolute left-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:scale-110 hover:bg-accent hover:text-white sm:left-6 sm:h-14 sm:w-14"
                >
                  <Icon name="left" className="h-6 w-6" />
                </button>
                <button
                  aria-label="Next image"
                  onClick={(e) => { e.stopPropagation(); go(1); }}
                  className="absolute right-2 z-10 grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:scale-110 hover:bg-accent hover:text-white sm:right-6 sm:h-14 sm:w-14"
                >
                  <Icon name="right" className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          {/* caption (mobile) + thumbnails */}
          <div className="px-4 pt-3 pb-5 sm:px-8">
            {item.caption && <p className="mb-3 text-center text-xs uppercase tracking-[0.3em] text-ink/60 sm:hidden">{item.caption}</p>}
            <div ref={thumbsRef} className="mx-auto flex max-w-4xl gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {items.map((t, i) => (
                <button
                  key={t.src + i}
                  aria-label={`Show image ${i + 1}`}
                  onClick={() => { setDir(i > index! ? 1 : -1); onChange(i); }}
                  className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-md transition sm:h-16 sm:w-20 ${i === index ? "ring-2 ring-accent ring-offset-2 ring-offset-paper" : "opacity-50 hover:opacity-100"}`}
                >
                  <Image src={t.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

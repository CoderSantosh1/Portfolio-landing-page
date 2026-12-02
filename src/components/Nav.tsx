"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { navLinks, profile } from "@/lib/data";

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > prev && y > 400);
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-paper/85 shadow-sm backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 sm:px-10">
          <a href="#home" className={`font-display text-2xl font-extrabold tracking-tight transition-colors ${solid || open ? "text-ink" : "text-white"}`}>
            {profile.short}
          </a>
          <nav className="hidden gap-10 md:flex">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={`group relative text-xs uppercase tracking-[0.25em] transition-colors ${solid ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"}`}>
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden">
            <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className={`h-0.5 w-7 ${solid || open ? "bg-ink" : "bg-white"}`} />
            <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className={`h-0.5 w-7 ${solid || open ? "bg-ink" : "bg-white"}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center gap-4 bg-paper px-8 md:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((l, i) => (
              <motion.a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="font-display text-5xl font-extrabold uppercase text-ink hover:text-accent"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data";

const { logo, navItems: navLinks, cta } = site.header;

/* Highlights the menu link of the section currently on screen */
function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > prev && y > 400);
  });

  const dark = solid || open;

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-100%" : 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${dark ? "bg-paper/85 shadow-sm backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="flex items-center justify-between px-6 py-4 sm:px-10">
          <a href={logo.href} className={`font-display text-2xl font-extrabold tracking-tight transition-colors ${dark ? "text-ink" : "text-white"}`}>
            {logo.label}
          </a>

          <nav aria-label="Main menu" className="hidden items-center gap-8 lg:flex xl:gap-10">
            {navLinks.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.id}
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative py-1 text-xs uppercase tracking-[0.25em] transition-colors ${
                    isActive ? "text-accent" : solid ? "text-ink/70 hover:text-ink" : "text-white/80 hover:text-white"
                  }`}
                >
                  {l.label}
                  <span className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={cta.href}
              className={`hidden rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition sm:inline-block ${
                dark ? "bg-ink text-white hover:bg-accent" : "bg-white text-ink hover:bg-accent hover:text-white"
              }`}
            >
              {cta.label}
            </a>
            <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden">
              <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className={`h-0.5 w-7 ${dark ? "bg-ink" : "bg-white"}`} />
              <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className={`h-0.5 w-7 ${dark ? "bg-ink" : "bg-white"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center gap-3 bg-paper px-6 sm:px-8 lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map((l, i) => (
              <motion.a
                key={l.id}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className={`flex items-baseline gap-4 font-display text-[clamp(1.25rem,6.4vw,3rem)] leading-tight font-extrabold uppercase hover:text-accent ${active === l.id ? "text-accent" : "text-ink"}`}
              >
                <span className="text-xs font-semibold text-ink/30">0{i + 1}</span>
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href={cta.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + navLinks.length * 0.08 }}
              className="mt-6 self-start rounded-full bg-ink px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              {cta.label}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

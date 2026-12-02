"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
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

function NavList({ active, onClick }: { active: string; onClick?: () => void }) {
  return (
    <nav aria-label="Main navigation" className="flex flex-col gap-1">
      {navLinks.map((l, i) => {
        const isActive = active === l.id;
        return (
          <motion.a
            key={l.id}
            href={`#${l.id}`}
            onClick={onClick}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.06 }}
            className={`relative flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-colors ${
              isActive ? "text-accent" : "text-ink/70 hover:text-ink"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-lg border-l-2 border-accent bg-white shadow-sm"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative w-4 text-center text-accent">{l.icon}</span>
            <span className="relative">{l.label}</span>
          </motion.a>
        );
      })}
    </nav>
  );
}

function ProfileCard() {
  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 18 }}
        className="relative"
      >
        <div className="rounded-full p-1 ring-2 ring-accent/60">
          <Image src={profile.avatar} alt={`${profile.name} portrait`} width={96} height={96} className="h-24 w-24 rounded-full object-cover" priority />
        </div>
        <span className="absolute right-1 bottom-1 h-3.5 w-3.5 rounded-full border-2 border-cream bg-emerald-500">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400" />
        </span>
      </motion.div>
      <h2 className="mt-4 font-serif text-2xl text-ink">{profile.name}</h2>
      <span className="mt-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
        {profile.role}
      </span>
    </div>
  );
}

export default function Sidebar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] flex-col border-r border-ink/10 bg-cream px-5 py-8 lg:flex">
        <ProfileCard />
        <div className="mt-8 flex-1">
          <NavList active={active} />
        </div>
        <div className="border-t border-ink/10 pt-4 text-[10px] uppercase tracking-[0.15em] text-ink/50">
          © {new Date().getFullYear()} {profile.name}
          <br />
          {profile.location}
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-ink/10 bg-cream/90 px-5 py-3 backdrop-blur lg:hidden">
        <a href="#home" className="flex items-center gap-3">
          <Image src={profile.avatar} alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
          <span className="font-serif text-lg text-ink">{profile.name}</span>
        </a>
        <button aria-label="Open menu" onClick={() => setOpen(true)} className="flex h-10 w-10 flex-col items-center justify-center gap-1.5">
          <span className="h-0.5 w-6 bg-ink" />
          <span className="h-0.5 w-4 bg-accent" />
          <span className="h-0.5 w-6 bg-ink" />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-cream px-5 py-8 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
            >
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="absolute top-4 right-4 text-2xl text-ink/60">
                ×
              </button>
              <ProfileCard />
              <div className="mt-8">
                <NavList active={active} onClick={() => setOpen(false)} />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

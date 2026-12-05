"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import Icon from "@/components/ui/Icon";
import { site } from "@/data";

const data = site.footer;
const { email, phone } = site.brand;
const { logo, navItems } = site.header;

export default function Footer() {
  const [joined, setJoined] = useState(false);
  const onSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setJoined(true);
    e.currentTarget.reset();
  };

  return (
    <footer className="relative overflow-hidden bg-white px-6 pt-20 pb-8 sm:px-10">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        {/* brand */}
        <div>
          <a href={logo.href} className="font-display text-3xl font-extrabold">{logo.label}</a>
          <p className="mt-4 max-w-xs text-sm text-ink/60">{data.tagline}</p>
          <div className="mt-6 flex gap-3">
            {data.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white"
              >
                <Icon name={s.icon} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {/* menu */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/40">{data.menuTitle}</h3>
          <ul className="mt-5 space-y-3">
            {navItems.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="group inline-flex items-center gap-0 text-ink/80 transition-all hover:gap-2 hover:text-accent">
                  <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* services */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/40">{data.servicesTitle}</h3>
          <ul className="mt-5 space-y-3">
            {data.services.map((s) => (
              <li key={s.id}>
                <a href={s.href} className="text-ink/80 transition hover:text-accent">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* contact + newsletter */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-ink/40">{data.contactTitle}</h3>
          <ul className="mt-5 space-y-3 text-ink/80">
            <li><a href={email.href} className="flex items-center gap-3 hover:text-accent"><Icon name="mail" className="h-4 w-4 text-accent" />{email.label}</a></li>
            <li><a href={phone.href} className="flex items-center gap-3 hover:text-accent"><Icon name="phone" className="h-4 w-4 text-accent" />{phone.label}</a></li>
            <li className="flex items-center gap-3"><Icon name="pin" className="h-4 w-4 text-accent" />{data.location}</li>
          </ul>
          <form onSubmit={onSubscribe} className="mt-6 flex overflow-hidden rounded-full border border-ink/15 focus-within:border-accent">
            <input type="email" required placeholder={data.newsletter.placeholder} aria-label="Email for newsletter" className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder:text-ink/40" />
            <button aria-label="Subscribe" className="grid w-12 shrink-0 place-items-center bg-ink text-white transition hover:bg-accent">
              <Icon name="arrow" className="h-4 w-4" />
            </button>
          </form>
          {joined && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 text-xs text-accent">{data.newsletter.successMessage}</motion.p>}
        </div>
      </div>

      {/* giant outlined name */}
      <motion.p
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="text-outline mt-16 text-center font-display text-[15vw] leading-none font-extrabold uppercase select-none"
        aria-hidden="true"
      >
        {data.bigName}
      </motion.p>

      <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs uppercase tracking-[0.2em] text-ink/50 sm:flex-row">
        <span>{data.copyright}</span>
        <a href="#home" className="group flex items-center gap-3 hover:text-accent">
          {data.backToTop}
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white transition group-hover:-translate-y-1 group-hover:bg-accent">
            <Icon name="up" className="h-4 w-4" />
          </span>
        </a>
      </div>
    </footer>
  );
}

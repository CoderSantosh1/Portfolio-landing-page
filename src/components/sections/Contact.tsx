"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Reveal, SplitText } from "@/components/ui/Motion";
import { site } from "@/data";

/* ---------------- Contact banner + footer ---------------- */
export default function Contact() {
  const data = site.contact;
  const { email, phone } = site.brand;
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      <Image src={data.bgImage} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-paper/85" />
      <div className="relative grid gap-14 px-6 py-32 sm:px-10 lg:grid-cols-2 lg:items-end">
        <div>
          <h2 className="font-display text-[68px] font-extrabold uppercase leading-[0.9]">
            <SplitText text={data.titlePrefix} />
           
            <span className="text-accent"><SplitText text={data.titleHighlight} delay={0.2} /></span>
          </h2>
          <Reveal delay={0.3}>
            <a href={email.href} className="group mt-10 inline-flex items-center gap-4 text-2xl md:text-3xl">
              {email.label}
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-white transition duration-500 group-hover:rotate-[-45deg]">→</span>
            </a>
            <a href={phone.href} className="mt-4 block text-ink/50 hover:text-accent">{phone.label}</a>
          </Reveal>
        </div>

        <Reveal y={60}>
          <form onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-ink/10 bg-white/80 shadow-xl p-8 backdrop-blur-md">
            {[
              { name: "name", type: "text", placeholder: data.form.namePlaceholder },
              { name: "email", type: "email", placeholder: data.form.emailPlaceholder },
            ].map((f) => (
              <input key={f.name} name={f.name} type={f.type} required placeholder={f.placeholder} className="w-full border-b border-ink/20 bg-transparent py-3 text-ink outline-none placeholder:text-ink/40 focus:border-accent" />
            ))}
            <textarea name="message" rows={3} required placeholder={data.form.messagePlaceholder} className="w-full resize-none border-b border-ink/20 bg-transparent py-3 text-ink outline-none placeholder:text-ink/40 focus:border-accent" />
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full rounded-full bg-accent py-4 text-xs font-bold uppercase tracking-[0.25em] text-white transition-colors hover:bg-ink">
              {data.form.submitLabel}
            </motion.button>
            <AnimatePresence>
              {sent && (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center text-sm text-accent">
                  {data.form.successMessage}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>

    </section>
  );
}

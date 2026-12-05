"use client";

import { motion } from "framer-motion";
import { site } from "@/data";

const { logo } = site.header;

/**
 * Brand logo: lens-ring "A" mark + wordmark.
 * Uses currentColor, so it turns white over the hero and dark on the light header.
 * The same mark is saved as /public/images/logo.svg and logo-mark.svg (and src/app/icon.svg for the browser tab).
 */
export default function Logo({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <a href={logo.href} aria-label={logo.alt} className={`group inline-flex items-center gap-2.5 ${className}`}>
      <motion.svg
        viewBox="0 0 48 48"
        width={size}
        height={size}
        fill="none"
        aria-hidden="true"
        className="shrink-0"
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="116 16"
          strokeLinecap="round"
          className="origin-center -rotate-60 transition-transform duration-700 group-hover:rotate-[240deg]"
        />
        <path d="M14 34 24 13l10 21" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="27.5" r="3.2" className="fill-accent transition-transform duration-500 origin-[24px_27.5px] group-hover:scale-150" />
      </motion.svg>
      <span className="font-display text-2xl leading-none font-extrabold tracking-tight">
        {logo.label}
        <span className="text-accent">.</span>
      </span>
    </a>
  );
}

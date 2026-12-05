"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SplitText } from "@/components/ui/Motion";

/* ---------------- Full-width parallax banner ---------------- */
import type { BannerData } from "@/data";

export default function Banner({ data }: { data: BannerData }) {
  const { image: src, line, accent } = data;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const clip = useTransform(scrollYProgress, [0, 0.4], ["inset(12% 8% 12% 8% round 24px)", "inset(0% 0% 0% 0% round 0px)"]);

  return (
    <motion.section ref={ref} style={{ clipPath: clip }} className="relative h-[90vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/30" />
      <div className="relative flex h-full items-center justify-center px-6 text-center">
        <h2 className="font-display text-[clamp(2.25rem,7.5vw,6.5rem)] font-extrabold uppercase leading-none text-white">
          <SplitText text={line} /> <span className="text-accent"><SplitText text={accent} delay={0.3} /></span>
        </h2>
      </div>
    </motion.section>
  );
}

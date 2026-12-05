"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/* Thin accent bar at the top that fills as the page is scrolled */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />;
}

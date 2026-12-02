"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { About, Banner, Contact, Journeys, Marquee, Services, Tiles, Work } from "@/components/Sections";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Banner src="/images/banner-1.jpg" line="Chasing" accent="light" />
        <Journeys />
        <About />
        <Banner src="/images/banner-2.jpg" line="Quiet" accent="places" />
        <Services />
        <Tiles />
        <Contact />
      </main>
    </>
  );
}

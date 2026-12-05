// One-page portfolio. Each section is its own component in src/components/sections.
// Order follows the menu: Home → About Us → Services → Gallery → Testimonials (then Contact).
import ScrollProgress from "@/components/layout/ScrollProgress";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import Banner from "@/components/sections/Banner";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Work from "@/components/sections/Work";
import Journeys from "@/components/sections/Journeys";
import Testimonials from "@/components/sections/Testimonials";
import Tiles from "@/components/sections/Tiles";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        {/* 1. Home */}
        <Hero />
        <Marquee />

        {/* 2. About Us */}
        <About />
        <WhyUs />
        <Banner src="/images/banner-1.jpg" line="Chasing" accent="light" />

        {/* 3. Services */}
        <Services />

        {/* 4. Gallery */}
        <Gallery />
        <Work />
        <Journeys />
        <Banner src="/images/banner-2.jpg" line="Quiet" accent="places" />

        {/* 5. Testimonials */}
        <Testimonials />

        {/* Contact */}
        <Tiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

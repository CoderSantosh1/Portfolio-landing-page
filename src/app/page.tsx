// One-page portfolio. Each section is its own component in src/components/sections.
// Order follows the menu: Home → About Us → Services → Gallery → Testimonials (then Contact).
import ScrollProgress from "@/components/layout/ScrollProgress";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Banner from "@/components/sections/Banner";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Work from "@/components/sections/Work";
import Journeys from "@/components/sections/Journeys";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import { site } from "@/data";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        {/* <Gallery /> */}
        <Work />
        {/* <Journeys />
        <Banner data={site.banners.quietPlaces} /> */}
        <Testimonials />    
        <Contact />
      </main>
      <Footer />
    </>
  );
}

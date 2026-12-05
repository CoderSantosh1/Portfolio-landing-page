// Loads the site content from aria.json. Edit text and image paths in the JSON, not in the components.
// Every image is stored locally in /public/images.
import ariaData from "./aria.json";
import type { SiteData } from "@/types/site";

export type RawAriaData = typeof ariaData;
export type * from "@/types/site";

const sec = ariaData.AriaPhotography.sections;

// Typed as SiteData: if the JSON is missing a field, `tsc` reports it here.
export const site: SiteData = {
  brand: sec.Brand.variants.AriaBrand1,
  header: sec.Header.variants.AriaHeader1,
  hero: sec.Hero.variants.AriaHero1,
  marquee: sec.Marquee.variants.AriaMarquee1,
  about: sec.AboutSection.variants.AriaAbout1,
  whyUs: sec.WhyUs.variants.AriaWhyUs1,
  services: sec.Services.variants.AriaServices1,
  gallery: sec.Gallery.variants.AriaGallery1,
  work: sec.Work.variants.AriaWork1,
  journeys: sec.Journeys.variants.AriaJourneys1,
  banners: {
    chasingLight: sec.Banners.variants.AriaBanner1,
    quietPlaces: sec.Banners.variants.AriaBanner2,
  },
  testimonial: sec.Testimonial.variants.AriaTestimonial1,
  tiles: sec.Tiles.variants.AriaTiles1,
  contact: sec.ContactSection.variants.AriaContact1,
  footer: sec.Footer.variants.AriaFooter1,
};

export default ariaData;

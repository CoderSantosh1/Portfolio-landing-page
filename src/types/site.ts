// Types for the site content in src/data/aria.json.
// src/data/index.ts checks the JSON against these, so a missing or misspelled field fails the type check.

export interface Link {
  label: string;
  href: string;
}

export interface NavItem extends Link {
  /** Section id on the page, e.g. "about" */
  id: string;
}

export interface ImageItem {
  src: string;
  alt: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface SocialLink extends Link {
  id: string;
  /** Icon name from src/components/ui/Icon.tsx */
  icon: string;
}

export interface BrandData {
  name: string;
  short: string;
  role: string;
  city: string;
  email: Link;
  phone: Link;
  siteTitle: string;
  siteDescription: string;
}

export interface LogoData extends Link {
  /** Full logo file (mark + name) */
  src: string;
  /** Mark only, used for small spaces */
  markSrc: string;
  alt: string;
}

export interface HeaderData {
  logo: LogoData;
  navItems: NavItem[];
  cta: Link;
}

export interface HeroData {
  badge: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  primaryCta: Link;
  secondaryCta: Link;
  rating: { score: string; label: string; avatars: string[] };
  intervalMs: number;
  /** Photos that change in the large frame */
  slides: (ImageItem & { id: string; caption: string })[];
  /** Two small tilted photos around the large frame */
  floating: (ImageItem & { id: string })[];
  stat: { value: string; label: string };
  /** Text that spins around the round badge */
  circleText: string;
  scroll: Link;
}

export interface MarqueeData {
  items: string[];
}

export interface AboutData {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  paragraphs: string[];
  cta: Link;
  mainImage: ImageItem;
  secondImage: ImageItem;
  badge: { top: string; bottom: string };
  stats: Stat[];
}

export interface Reason {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface WhyUsData {
  titlePrefix: string;
  titleHighlight: string;
  image: ImageItem;
  rating: { score: string; clients: number; suffix: string; label: string };
  reasons: Reason[];
}

export interface ServiceItem {
  id: string;
  title: string;
  price: string;
  image: ImageItem;
}

export interface ServicesData {
  title: string;
  ctaHref: string;
  items: ServiceItem[];
}

export interface GalleryPhoto extends ImageItem {
  id: string;
  caption: string;
}

export interface GalleryData {
  titlePrefix: string;
  titleHighlight: string;
  hint: string;
  photos: GalleryPhoto[];
}

export interface WorkItem {
  id: string;
  src: string;
  category: string;
}

export interface WorkData {
  title: string;
  allLabel: string;
  filters: string[];
  viewLabel: string;
  items: WorkItem[];
}

export interface JourneyItem {
  id: string;
  src: string;
  title: string;
}

export interface JourneysData {
  title: string;
  items: JourneyItem[];
}

export interface BannerData {
  image: string;
  line: string;
  accent: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  name: string;
  role: string;
  photo: string;
}

export interface TestimonialData {
  titlePrefix: string;
  titleHighlight: string;
  autoplayMs: number;
  testimonials: Testimonial[];
}

export interface TilesData {
  handle: string;
  follow: Link;
  images: (ImageItem & { id: string })[];
}

export interface ContactData {
  titlePrefix: string;
  titleHighlight: string;
  bgImage: string;
  form: {
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
  };
}

export interface FooterData {
  tagline: string;
  menuTitle: string;
  servicesTitle: string;
  services: (Link & { id: string })[];
  contactTitle: string;
  location: string;
  socials: SocialLink[];
  newsletter: { placeholder: string; successMessage: string };
  bigName: string;
  copyright: string;
  backToTop: string;
}

export interface SiteData {
  brand: BrandData;
  header: HeaderData;
  hero: HeroData;
  marquee: MarqueeData;
  about: AboutData;
  whyUs: WhyUsData;
  services: ServicesData;
  gallery: GalleryData;
  work: WorkData;
  journeys: JourneysData;
  banners: { chasingLight: BannerData; quietPlaces: BannerData };
  testimonial: TestimonialData;
  tiles: TilesData;
  contact: ContactData;
  footer: FooterData;
}

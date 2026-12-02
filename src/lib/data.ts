// All site content lives here — edit text and image paths in one place.
// Every image is stored locally in /public/images.

export const profile = {
  name: "Aria Monroe",
  role: "Fine Art & Editorial",
  avatar: "/images/avatar.jpg",
  location: "Based in Zürich · Available worldwide",
  email: "hello@example.com",
  phone: "+1 000 000 0000",
};

export const navLinks = [
  { id: "home", label: "Home", icon: "◈" },
  { id: "portfolio", label: "Portfolio Gallery", icon: "▦" },
  { id: "about", label: "About Me", icon: "◉" },
  { id: "gear", label: "Gear & Lenses", icon: "✺" },
  { id: "services", label: "Services", icon: "☰" },
  { id: "pricing", label: "Pricing", icon: "◇" },
  { id: "contact", label: "Contact Us", icon: "➤" },
];

export const heroSlides = [
  { src: "/images/hero-1.jpg", alt: "Mountain range at golden hour" },
  { src: "/images/hero-2.jpg", alt: "Lake surrounded by mountains" },
  { src: "/images/hero-3.jpg", alt: "Misty hills at sunrise" },
];

export const categories = [
  { title: "Portraits", tag: "People & Emotions", src: "/images/portrait-3.jpg", filter: "Portraits" },
  { title: "Landscapes", tag: "Wander & Discover", src: "/images/landscape-1.jpg", filter: "Landscapes" },
  { title: "Architecture", tag: "Form & Perspective", src: "/images/arch-2.jpg", filter: "Architecture" },
];

export type GalleryItem = { src: string; alt: string; category: string; tall?: boolean };

export const gallery: GalleryItem[] = [
  { src: "/images/landscape-2.jpg", alt: "Valley at dusk", category: "Landscapes" },
  { src: "/images/portrait-2.jpg", alt: "Portrait in soft light", category: "Portraits", tall: true },
  { src: "/images/arch-1.jpg", alt: "Modern facade", category: "Architecture" },
  { src: "/images/nature-1.jpg", alt: "Forest light", category: "Nature", tall: true },
  { src: "/images/portrait-1.jpg", alt: "Smiling portrait", category: "Portraits" },
  { src: "/images/landscape-3.jpg", alt: "Rolling hills", category: "Landscapes" },
  { src: "/images/arch-3.jpg", alt: "Glass tower", category: "Architecture", tall: true },
  { src: "/images/nature-3.jpg", alt: "Waterfall", category: "Nature" },
  { src: "/images/portrait-4.jpg", alt: "Man portrait", category: "Portraits", tall: true },
  { src: "/images/landscape-4.jpg", alt: "Sunlit meadow", category: "Landscapes" },
  { src: "/images/nature-2.jpg", alt: "Path through the woods", category: "Nature" },
  { src: "/images/portrait-5.jpg", alt: "Editorial portrait", category: "Portraits" },
];

export const stats = [
  { value: 12, suffix: "+", label: "Years behind the lens" },
  { value: 38, suffix: "+", label: "Countries explored" },
  { value: 900, suffix: "+", label: "Moments captured" },
];

export const skills = [
  { name: "Portrait Photography", group: "Photography", level: 96 },
  { name: "Landscape Photography", group: "Photography", level: 92 },
  { name: "Photo Editing", group: "Post-production", level: 90 },
  { name: "Color Grading", group: "Post-production", level: 88 },
  { name: "Lighting Techniques", group: "Technical", level: 85 },
  { name: "Composition", group: "Technical", level: 94 },
  { name: "Visual Storytelling", group: "Creative", level: 93 },
  { name: "Creative Direction", group: "Creative", level: 86 },
];

export const gear = [
  { name: "Sony α7R V", type: "Camera Body", note: "61MP full-frame — landscapes & fine art prints", src: "/images/gear-1.jpg" },
  { name: "Fujifilm X100VI", type: "Camera Body", note: "Everyday street & travel companion", src: "/images/gear-2.jpg" },
  { name: "FE 85mm f/1.4 GM II", type: "Lens", note: "Portrait workhorse, creamy fall-off", src: "/images/gear-3.jpg" },
  { name: "FE 24-70mm f/2.8 GM II", type: "Lens", note: "Editorial & commissioned work", src: "/images/gear-4.jpg" },
];

export const bagItems = [
  { kind: "Lens", name: "FE 16-35mm f/2.8 GM" },
  { kind: "Lens", name: "FE 100-400mm GM" },
  { kind: "Support", name: "Carbon travel tripod" },
  { kind: "Filters", name: "ND & polariser kit" },
  { kind: "Lighting", name: "Portable strobe" },
  { kind: "Editing", name: "Lightroom + Capture One" },
];

export const services = [
  {
    tag: "People & Stories",
    title: "Portrait Session",
    text: "A relaxed, natural-light portrait session for individuals, couples or creatives.",
    price: "450",
    unit: "/ per session",
    features: ["2 hours on location", "1 outfit change", "25 retouched images", "Private online gallery"],
  },
  {
    tag: "Brands & Publications",
    title: "Editorial & Brand",
    text: "Story-driven imagery for magazines, brands, campaigns and websites.",
    price: "1,200",
    unit: "/ half day",
    features: ["4 hours, up to 2 locations", "Creative direction & moodboard", "60 retouched images", "Commercial usage licence"],
    featured: true,
  },
  {
    tag: "Art That Lasts",
    title: "Fine Art Prints",
    text: "Museum-grade archival prints of the landscape and nature collections.",
    price: "180",
    unit: "from",
    features: ["Cotton rag archival paper", "Signed & numbered editions", "Sizes 30×40 to 100×150 cm", "Worldwide shipping"],
  },
];

export const process = [
  { n: "01", title: "Let's talk", text: "Tell me about your idea, date and location." },
  { n: "02", title: "Plan together", text: "We shape a moodboard, timing and light." },
  { n: "03", title: "Shoot", text: "A calm, unhurried session — no stiff posing." },
  { n: "04", title: "Receive", text: "A curated, hand-edited gallery within 2 weeks." },
];

export const testimonials = [
  { quote: "Every photograph felt natural, personal, and full of emotion.", name: "Sophia Williams", role: "Portrait Client" },
  { quote: "The entire experience was effortless. Every image told our story beautifully.", name: "James Anderson", role: "Editorial Client" },
  { quote: "The landscapes bring a sense of calm into our home. Truly remarkable work.", name: "Isabella Martin", role: "Fine Art Print Collector" },
  { quote: "The little moments were captured perfectly. We will treasure these memories.", name: "Oliver Smith", role: "Wedding Client" },
  { quote: "The photos felt authentic and beautiful. The whole session was comfortable.", name: "Emma Wilson", role: "Portrait Client" },
  { quote: "Beautiful composition, thoughtful details, and a wonderful creative experience.", name: "Noah Brown", role: "Editorial Client" },
];

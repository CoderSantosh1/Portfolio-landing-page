// All site content lives here — edit text and image paths in one place.
// Every image is stored locally in /public/images.

export const profile = {
  name: "Aria Monroe",
  short: "ARIA.",
  role: "Photographer",
  email: "hello@example.com",
  phone: "+1 000 000 0000",
  city: "Zürich",
};

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const heroSlides = ["/images/hero-1.jpg", "/images/banner-2.jpg", "/images/hero-3.jpg", "/images/banner-1.jpg"];

export const categories = ["Portraits", "Landscapes", "Architecture", "Nature", "Editorial", "Travel"];

export type GalleryItem = { src: string; category: string };

export const gallery: GalleryItem[] = [
  { src: "/images/portrait-2.jpg", category: "Portraits" },
  { src: "/images/landscape-2.jpg", category: "Landscapes" },
  { src: "/images/arch-3.jpg", category: "Architecture" },
  { src: "/images/nature-1.jpg", category: "Nature" },
  { src: "/images/portrait-6.jpg", category: "Portraits" },
  { src: "/images/landscape-1.jpg", category: "Landscapes" },
  { src: "/images/arch-1.jpg", category: "Architecture" },
  { src: "/images/portrait-7.jpg", category: "Portraits" },
  { src: "/images/nature-3.jpg", category: "Nature" },
  { src: "/images/landscape-4.jpg", category: "Landscapes" },
  { src: "/images/portrait-4.jpg", category: "Portraits" },
  { src: "/images/arch-2.jpg", category: "Architecture" },
  { src: "/images/nature-4.jpg", category: "Nature" },
  { src: "/images/portrait-8.jpg", category: "Portraits" },
  { src: "/images/landscape-3.jpg", category: "Landscapes" },
  { src: "/images/nature-2.jpg", category: "Nature" },
];

export const strip = [
  { src: "/images/strip-1.jpg", title: "Iceland" },
  { src: "/images/strip-2.jpg", title: "Dolomites" },
  { src: "/images/strip-3.jpg", title: "Yosemite" },
  { src: "/images/strip-4.jpg", title: "New York" },
  { src: "/images/strip-5.jpg", title: "Chicago" },
  { src: "/images/strip-6.jpg", title: "Paris" },
];

export const stats = [
  { value: 12, suffix: "+", label: "Years" },
  { value: 38, suffix: "", label: "Countries" },
  { value: 900, suffix: "+", label: "Shoots" },
];

export const services = [
  { title: "Portraits", price: "CHF 450", src: "/images/portrait-1.jpg" },
  { title: "Editorial & Brand", price: "CHF 1,200", src: "/images/arch-2.jpg" },
  { title: "Fine Art Prints", price: "from CHF 180", src: "/images/landscape-1.jpg" },
];

export const instagram = [
  "/images/portrait-5.jpg",
  "/images/strip-2.jpg",
  "/images/arch-1.jpg",
  "/images/portrait-3.jpg",
  "/images/nature-3.jpg",
  "/images/strip-6.jpg",
];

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

// Top menu — same order as the sections on the page
export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Testimonials" },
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

export type Photo = { src: string; alt: string; caption: string };

// Gallery section (bento grid). Images live in /public/images/gallery-*.jpg
export const galleryPhotos: Photo[] = [
  { src: "/images/gallery-1.jpg", alt: "Bride holding a bouquet", caption: "Weddings" },
  { src: "/images/gallery-2.jpg", alt: "Couple celebrating with balloons", caption: "Celebrations" },
  { src: "/images/gallery-3.jpg", alt: "Couple holding hands, wedding ring", caption: "Couples" },
  { src: "/images/gallery-4.jpg", alt: "Wedding gazebo in a garden", caption: "Venues" },
  { src: "/images/gallery-5.jpg", alt: "Couple holding hands at sunset", caption: "Moments" },
  { src: "/images/gallery-6.jpg", alt: "Wedding rings on a bouquet", caption: "Details" },
  { src: "/images/gallery-7.jpg", alt: "Beach at sunset", caption: "Travel" },
  { src: "/images/gallery-8.jpg", alt: "Aerial view of ocean waves", caption: "Seascapes" },
  { src: "/images/gallery-9.jpg", alt: "Pink sunset over the sea", caption: "Sunsets" },
  { src: "/images/gallery-10.jpg", alt: "Lone tree in a field", caption: "Landscapes" },
  { src: "/images/gallery-11.jpg", alt: "Yellow flowers in bloom", caption: "Nature" },
  { src: "/images/gallery-12.jpg", alt: "Bright living room interior", caption: "Interiors" },
];

export const whyUs = [
  { icon: "spark", title: "Natural direction", text: "No stiff poses — just you." },
  { icon: "bolt", title: "7-day delivery", text: "Edited gallery in a week." },
  { icon: "brush", title: "Hand-edited", text: "Every frame retouched by me." },
  { icon: "print", title: "Print-ready", text: "Full-res files, any size." },
  { icon: "globe", title: "Travel anywhere", text: "Local or destination shoots." },
  { icon: "lock", title: "Private gallery", text: "Secure online sharing." },
];

export const footerServices = ["Portraits", "Weddings", "Editorial & Brand", "Fine Art Prints"];

export const socials = [
  { name: "Instagram", href: "#", icon: "instagram" },
  { name: "Behance", href: "#", icon: "behance" },
  { name: "Pinterest", href: "#", icon: "pinterest" },
  { name: "YouTube", href: "#", icon: "youtube" },
];

// Testimonials — placeholder reviews; replace with your real clients' words
export const testimonials = [
  { quote: "Every photo felt natural and full of emotion. We still look at them every week.", name: "Sophia Williams", role: "Portrait Session", photo: "/images/portrait-7.jpg" },
  { quote: "Calm, fun and so professional. Our wedding gallery is pure magic.", name: "James & Olivia", role: "Wedding", photo: "/images/gallery-3.jpg" },
  { quote: "The brand shoot gave our company a look we are proud of.", name: "Daniel Carter", role: "Brand & Editorial", photo: "/images/portrait-4.jpg" },
  { quote: "The landscape print in our living room stops every guest.", name: "Isabella Martin", role: "Fine Art Print", photo: "/images/gallery-10.jpg" },
  { quote: "I hate cameras — yet these are the best photos of me ever taken.", name: "Emma Wilson", role: "Portrait Session", photo: "/images/portrait-6.jpg" },
];

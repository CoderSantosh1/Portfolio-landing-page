# Changelog

All notable changes to this portfolio landing page.

## [0.8.0] — 2026-12-05

### Changed
- **New portfolio-style hero banner** (`src/components/sections/Hero.tsx`), replacing the full-screen landscape slideshow with the giant name. It is now a light, two-column layout.
  - **Left side:**
    - a pulsing "Available for bookings" badge
    - the headline "Capturing stories in **light.**", with an animated hand-drawn underline
    - a short description
    - two buttons: **View portfolio** (goes to Selected Work) and **Book a session** (goes to Contact)
    - client avatars with a 5.0 ★ rating
  - **Right side**, a photo collage:
    - a large rounded frame that cycles through Portraits, Weddings, Landscapes and Architecture, with a caption and clickable dots
    - two tilted photos that float with scroll parallax
    - a "900+ shoots in 38 countries" card
    - a spinning round coral badge that scrolls to About Us
  - Everything animates in on page load. On phones, the text comes first and the collage below it.
- The header text, logo, menu icon and "Book now" button are now always dark, since the hero is light.
- The menu's **Gallery** link now goes to the Selected Work section, because the Gallery section is commented out in `page.tsx`.
- All hero text and images are in `Hero` in `src/data/aria.json` (type `HeroData`).

## [0.7.1] — 2026-12-05

### Changed
- **About Us text is easier to read.** The heading and counters used the wide extra-bold display font, which looked squashed, and "900+" was cut off on desktop. They now use the normal font:
  - Heading: "Hi, I'm Aria." in normal case.
  - Counters: bold numbers with normal-case labels ("Years", "Countries", "Shoots") in a darker colour.

### Added
- About Us now has a short description (two paragraphs) and a "Book a session" button that goes to Contact. The text is in `paragraphs` and `cta` under `AboutSection` in `src/data/aria.json`.

## [0.7.0] — 2026-12-05

### Added
- **Logo** in place of the plain "ARIA." text in the menu and the footer (`src/components/ui/Logo.tsx`).
  - The mark is a lens ring around an "A", with a coral dot as the lens, next to the "ARIA." wordmark.
  - It is white over the hero photo and dark on the light header.
  - It spins in when the page loads. On hover, the ring turns and the dot grows.
- Logo files in `public/images/`: `logo.svg` (mark + name) and `logo-mark.svg` (mark only).
- Browser-tab icon `src/app/icon.svg` with the same mark.
- `logo` in `src/data/aria.json` now has `label`, `href`, `src`, `markSrc` and `alt` (type `LogoData`).

## [0.6.0] — 2026-12-05

### Changed
- **All site content now lives in one JSON file: `src/data/aria.json`.** It uses the same layout as the reference repo (`AriaPhotography → sections → <Section> → variants → <Variant1>`), but with this site's own content.
- It covers every section (Brand, Header, Hero, Marquee, About, Why Us, Services, Gallery, Work, Journeys, Banners, Testimonials, Tiles, Contact, Footer), including headings, button labels, form placeholders, alt text and the page title, which used to be written directly in the components.
- **`src/data/index.ts`** loads the JSON and exports `site` (for example `site.hero` or `site.testimonial`). It is typed as `SiteData`, so `tsc` fails if a field is missing or misspelled.
- **`src/types/site.ts`** has the TypeScript types for every section (`HeroData`, `GalleryData`, `TestimonialData`, …).
- All components read from `site` (imported from `@/data`). `Banner` now takes a single `data` prop.
- The testimonial star count now comes from each review's `rating`.
- The Contact phone number is now a clickable `tel:` link.

### Removed
- `src/lib/data.ts`; its content moved to the JSON.

## [0.5.0] — 2026-12-05

### Added
- **Testimonials section** (`#testimonials`, `src/components/sections/Testimonials.tsx`): large client photo and quote that change together, with ★ rating, name and session type. It autoplays every 6 s (pauses on hover), has Previous/Next buttons, clickable client avatars, a `03 / 05` counter, a progress bar, and swipe on the photo. The 5 reviews are placeholders in `src/lib/data.ts` (`testimonials`); replace them with real ones.
- **Active menu highlight:** the link of the section on screen turns coral and is underlined.
- **"Book now" button** in the header (and the mobile menu) that goes to the Contact section, since Contact is no longer a menu link.

### Changed
- **Menu is now: Home · About Us · Services · Gallery · Testimonials** (desktop, mobile menu and the footer menu).
- **Sections reordered to follow the menu:**
  1. Home: Hero, category strip
  2. About Us: About, Why Choose Me, "Chasing light" banner
  3. Services: Services
  4. Gallery: Gallery grid, Selected Work, Journeys, "Quiet places" banner
  5. Testimonials: Testimonials
  6. Then the photo tiles, Contact and Footer
- Hero "scroll down" arrow now goes to About Us.
- Mobile menu items are numbered (01 to 05) and sized so "TESTIMONIALS" fits on a 375px phone.

### Fixed
- Mobile: "@ARIA.SHOOTS" overlapped the "Follow" link; the link now wraps below.

## [0.4.1] — 2026-12-05

### Changed
- **Every section is now its own component file.** The old `Sections.tsx` (8 sections in one file) was split and removed.
- Components are grouped into folders:
  - `src/components/sections/`: `Hero`, `Marquee`, `Work`, `Banner`, `Journeys`, `About`, `Services`, `Gallery`, `WhyUs`, `Tiles`, `Contact`
  - `src/components/layout/`: `Nav`, `Footer`, `ScrollProgress` (new; the top progress bar moved out of the page)
  - `src/components/ui/`: `Lightbox`, `Icon`, `Motion` (shared building blocks)
- `src/app/page.tsx` only lists the sections in order and is now a server component (no `"use client"`). `Marquee` is also a server component.

## [0.4.0] — 2026-12-05

### Added
- **Gallery section** (`#gallery`, `src/components/Gallery.tsx`) — 12-photo bento grid (4 columns on desktop, 2 on mobile, no empty cells) with captions and hover zoom.
- **Gallery** and **Why Us** links in the top menu (desktop + mobile).
- **Shared lightbox** (`src/components/Lightbox.tsx`) used by Work, Gallery and the photo-tile grid:
  - Previous / Next arrow buttons (loops from last to first and back)
  - Close (X) button
  - Keyboard: `←` `→` to move, `Esc` to close
  - Swipe left/right on touch screens
  - Image counter (e.g. `03 / 12`), caption, clickable thumbnail strip
  - Page scroll is locked while the viewer is open
- **Why Choose Me section** (`#why-us`, `src/components/WhyUs.tsx`) — parallax photo, animated "5.0 ★ / 120+ clients" badge, six reason cards with icons.
- **Footer** (`src/components/Footer.tsx`) — brand + social icons, menu links, services, contact details, newsletter field, large outlined name, "Back to top" button.
- **Icon set** (`src/components/Icon.tsx`) — inline SVG icons, no extra package.
- 13 new photos in `public/images/` (`gallery-1.jpg` … `gallery-12.jpg`, `why-1.jpg`), from Unsplash.

### Changed
- Photo tiles (`@aria.shoots`) now open in the lightbox.
- The old one-line footer inside the Contact section was replaced by the new Footer.
- Desktop menu now appears from 1024px up (`lg`); below that the hamburger menu is used, since there are 6 links.
- Hero image uses `preload` instead of the `priority` prop, which is deprecated in Next.js 16.

### Fixed
- Work gallery: with a filter on (e.g. Portraits), the lightbox moved through all 16 photos instead of only the filtered ones.
- Mobile: the `@ARIA.SHOOTS` heading made the page 438px wide on a 375px phone, which hid the menu button and cut off the hero name. The page now fits exactly, with an `overflow-x: clip` guard on `html`.
- Mobile menu words (GALLERY, SERVICES, CONTACT) were cut off; they now scale to the screen.
- Hero name is a little smaller on phones so "MONROE" fits.
- Contact "Send" button text was dark on the coral button; it is now white.

### Checked
- `tsc --noEmit` and `eslint` pass with no errors.
- In the browser at 375px (mobile), 768px (tablet) and desktop: no sideways scrolling; Gallery, Why Choose Me and Footer layouts look right.
- Lightbox tested: open, Next, Previous, wrap-around, arrow keys, thumbnail click, swipe (both directions), X button, Esc, scroll lock released after closing.

## [0.3.0] — 2026-12-02
### Changed
- Switched the whole site to a light theme (off-white background, dark text, coral accent).

## [0.2.0] — 2026-12-02
### Changed
- Redesign: image-first layout, top navigation, much less text, bigger banners (marquee, masonry work grid, parallax banners, horizontal-scroll "Journeys", service image cards, photo tiles).

## [0.1.0] — 2026-12-02
### Added
- First one-page portfolio built with Next.js, Tailwind CSS and Framer Motion; all images stored locally in `public/images/`.

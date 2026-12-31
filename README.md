# Founder Code Website — Design System & Engineering Guide

This `README.md` is the **single source of truth** for developers and AI coding agents working on this repository.  
Follow every convention below when adding new pages, sections, buttons, cards, or API integrations so the entire website maintains one cohesive visual identity, UX, and architecture.

---

## 1. Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- **Routing:** `react-router-dom` (`src/routes/AppRoutes.jsx`)
- **Animations:** `framer-motion` (`src/constants/motionVariants.js`)
- **Data Fetching & Caching:** `@tanstack/react-query` (`src/lib/queryClient.js`, `src/hooks/`)
- **SEO:** `react-helmet-async` (`src/components/seo/SEO.jsx`, `src/constants/seoData.js`)
- **Vector Animations:** `svgaplayerweb` (`src/components/common/SvgaPlayer.jsx`)

---

## 2. Design System & Theme Tokens (`src/index.css`)

**Never invent random hex colors, font families, or button styles.** Always use the project's `@theme` tokens defined in `src/index.css`:

| Purpose | CSS Variable | Hex / Value | Tailwind Utility |
| --- | --- | --- | --- |
| Primary Brand / CTA | `--color-brand-primary`, `--color-btn-bg` | `#2563eb` | `bg-btn-bg`, `text-blue-600`, `border-btn-bg` |
| Primary Hover | `--color-brand-primary-hover` | `#1550c8` | `hover:bg-blue-700` |
| Green Accent / Highlights | `--color-brand-accent`, `--color-accent-green` | `#22c55e` | `text-accent-green`, `bg-emerald-500` |
| Headings | `--color-heading` | `#111827` | `text-heading` |
| Muted / Subtitles | `--color-brand-muted` | `#64748b` | `text-brand-muted` |
| Body Gray Text | `--color-text-gray` | `#6b7280` | `text-text-gray` |
| Page Background | `--color-page-bg` | `#fbfdff` | `bg-page-bg` |
| Surface / Section Tint | `--color-brand-surface` | `#f8fafc` | `bg-slate-50/60` |
| Badge Pill Background | `--color-brand-badge` | `#e3ebfa` | `bg-brand-badge` |
| Body Font | `--font-sans` | `"Inter", "Poppins", sans-serif` | `font-sans` |
| Heading Font (`h1`–`h4`) | `--font-display` | `"Poppins", system-ui, sans-serif` | `font-display` |

---

## 3. Standard UI Patterns (Keep Every Page Consistent)

### Layout Container
- Max width: `mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[33px]` (or `lg:px-9`).
- Alternate section backgrounds cleanly between white (`bg-white`) and subtle surface tint (`bg-gradient-to-b from-slate-50/60 to-white` or `bg-slate-50/70`).

### Buttons
Use only these established button variants (wrapped in `motion.div` with `whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}`):

- **Primary CTA Button:**
  ```jsx
  <Link
    to="/contact"
    className="inline-flex items-center justify-center gap-2 rounded-lg bg-btn-bg px-7 py-2.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-blue-700"
  >
    <span>Get Free Consultation</span>
    <Icon name="arrowRight" className="h-4 w-4" />
  </Link>
  ```
- **Secondary Outline Button:**
  ```jsx
  <Link
    to="/portfolio"
    className="inline-flex items-center justify-center rounded-lg border-2 border-gray-300 bg-white px-7 py-2 text-base font-semibold text-heading transition-colors duration-300 hover:border-btn-bg hover:bg-btn-bg hover:text-white"
  >
    <span>View Our Work</span>
  </Link>
  ```

### Section Eyebrow Badge & Header
- Use `<SectionHeader eyebrow="..." title="..." />` from `src/components/common/SectionHeader.jsx`, or the standard pill badge:
  ```jsx
  <span className="inline-block rounded-full bg-brand-badge px-[14.5px] py-[4.5px] text-xs font-bold tracking-wider text-blue-600 uppercase">
    EYEBROW TEXT
  </span>
  ```

### Cards
- Standard card shell:
  `rounded-2xl border border-slate-100 bg-white shadow-xs transition-shadow duration-300 hover:shadow-md hover:shadow-blue-100`
- Standard card hover lift:
  `whileHover={{ y: -5, transition: { duration: 0.35, ease: silkyEase } }}`
- Do **not** scale/move small icon buttons inside cards on hover (`hover:bg-slate-200` / color change only).

---

## 4. Animations (`src/constants/motionVariants.js`)

Always import shared variants from `src/constants/motionVariants.js` instead of writing custom easing or animation objects per page:
- `silkyEase`, `crispEase`
- `fadeUp`, `fadeLeft`, `fadeRight`
- `staggerContainer`, `smoothCard`
- `viewportConfig` (`{ once: false, amount: 0.2 }`)

---

## 5. Reusable Components (`src/components/common/`)

Before building new UI, check and reuse existing components in `src/components/common/`:

| Component | Purpose |
| --- | --- |
| `SectionHeader.jsx` | Standard eyebrow + heading + optional subtitle |
| `Breadcrumb.jsx` | Page breadcrumb (`Home > Page Name`) |
| `CtaBanner.jsx` | Bottom gradient/banner CTA with phone & rocket SVGA |
| `DevelopmentProcess.jsx` | Reusable development process section |
| `ProjectCard.jsx` | Portfolio/Home project card with tech stack & Web/Play Store links |
| `AnimatedStatValue.jsx` | Animated stat counter (`500+`, `300+`, etc.) |
| `Icon.jsx` | Central SVG icon registry (add new inline SVGs here instead of duplicating) |
| `ImagePlaceholder.jsx` | Avatar/photo wrapper with `decoding="sync"` |
| `SvgaPlayer.jsx` | Plays `.svga` animations from `svgaCache` |
| `TechMarquee.jsx` / `TechIcon.jsx` | Technology stack marquee & icons |
| `AskAiWidget.jsx` | Floating Ask AI assistant + WhatsApp button |

---

## 6. Data, APIs, Assets & Preloading

### Folder Structure
- `src/pages/` — Page components
- `src/constants/` — Page copy, static config, `seoData.js`, `motionVariants.js`
  - Shared company stats (`projectsDelivered`, `happyClients`, `teamMembers`, `yearsExperience`, `countriesServed`) live in `COMPANY_METRICS` inside `src/constants/homeData.js`. **Always import `COMPANY_METRICS` instead of hardcoding numbers.**
- `src/services/` — Axios API modules (`apiInstance.js`, `*Api.js`)
- `src/hooks/` — React Query hooks (`usePortfolioProjects.js`, `useGalleryPhotos.js`, `useTeams.js`, `useTestimonials.js`, `useMentors.js`, `useLegalExperts.js`, etc.)
  - **No fallback/mock arrays** for API-driven sections; render directly from API responses.
- `src/utils/imagePreloader.js` & `src/App.jsx`:
  - **Stage 1 (Initial Loader):** `initializeWebsite()` awaits `initializeHomepage()` (critical Home/About assets + all `.svga` files) and prefetches core APIs (`Portfolio`, `Teams`, `Testimonials`, `Gallery`, `Mentors`, `Legal Experts`) before revealing the site.
  - **Stage 2 (Background):** `preloadRemainingAssets()` preloads remaining local assets in the background.

### Asset Rules
- Prefer **`.webp`** for photos/illustrations and **`.svga`** for vector motion (avoid heavy `> 500 KB` `.png` files).
- Remove unused assets from `src/assets/` — `imagePreloader.js` globs `src/assets/**/*`, so unused files still get bundled and preloaded.
- Use `decoding="sync"` on preloaded hero/card `<img>` tags and avoid `loading="lazy"` on Stage 1 preloaded images so navigating between routes never causes a white flash.

---

## 7. Checklist for Adding a New Page

1. Create the page in `src/pages/<PageName>.jsx` using the tokens, buttons, cards, and `motionVariants.js` above.
2. Move static page text/data into `src/constants/<pageName>Data.js` (reuse `COMPANY_METRICS` if showing stats).
3. Add SEO entry in `src/constants/seoData.js` and render `<SEO {...SEO_DATA.<key>} />` + `<Breadcrumb current="..." />`.
4. Register the route in `src/routes/AppRoutes.jsx` **above** the catch-all `*` (`NotFound`) route.
5. Run `npm run build` and verify zero errors before finishing.

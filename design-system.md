# Digiroots Design System (`design-system.md`)

> **Reference Benchmark:** [`https://melyyn.framer.website/`](https://melyyn.framer.website/)  
> **Audited Viewports:** Desktop (`1440×900`), Tablet (`810×1024`), Mobile (`390×844`)  
> **Stack:** Next.js 15 (`^15.2.3`), React 19, `motion` (`^12.4.7`), `lucide-react`

This document defines the complete visual language, design tokens, responsive layout rules, component specifications, and motion system extracted from `melyyn.framer.website`, adapted for **Digiroots**. Specific sections and animations will be powered by custom Framer components supplied separately (see [Section 7](#7-custom-framer-component-slots)).


> **Colour authority update (2026-12-25):** Roots supplied a fixed
> 10-colour palette that supersedes the reference-site colours in
> section 2 below. Use only: `#090D08` ink, `#12260F` pine-950,
> `#103617` pine-900, `#0D451F` pine-800 (primary), `#437F24`
> leaf-600 (mid), `#78B828` lime-500 (accent; ink text on it, never
> paper text), `#AFD883` sage-300, `#E5F7DD` mint-100, `#F0FBE8`
> mint-50, `#FAFEF3` paper (page background / text on dark).
> Tokens live in `src/app/globals.css` (`@theme`). Geometry, type
> scale, layout and motion in this file remain authoritative.

---

## 1. Aesthetic Direction & Core Principles

- **Editorial Brutalism meets Swiss Precision:** Ultra-tight, oversized condensed uppercase display typography (`Bebas Neue`) paired with crisp geometric sans-serif UI copy (`Inter`).
- **Sharp Geometry:** Primary containers, buttons, service rows, and accent badges use `border-radius: 0px`. Only the sticky-stacking Growth Case Study cards soften to `border-radius: 6px`.
- **High-Contrast Color Blocking:** Pure `#ffffff` canvas punctuated by `#000000` primary CTAs/type, soft mint-tinted neutral surfaces (`#f3f7f6`, `#e6efed`), a deep Brand Emerald (`#057257`) mid-page contrast section, and vibrant pop-accent badges (`#fbcf00`, `#deaaff`, `#02e4ff`).
- **All-Caps Typographic Rhythm:** Virtually all headings, navigation items, tags, eyebrows, and body copy use `text-transform: uppercase` with tight negative letter-spacing.

---

## 2. Design Tokens (`:root` CSS Custom Properties)

### 2.1 Color Palette

| Semantic Token | Hex | RGB | Reference Token | Usage |
| :--- | :--- | :--- | :--- | :--- |
| `--color-bg-primary` | `#ffffff` | `rgb(255, 255, 255)` | `--token-6c06cfb3...` | Page background, navbar, footer, text on dark/emerald surfaces |
| `--color-surface-tint-1` | `#f3f7f6` | `rgb(243, 247, 246)` | `--token-cbdb4283...` | Service rows 1 & 3, Growth case study cards |
| `--color-surface-tint-2` | `#e6efed` | `rgb(230, 239, 237)` | `--token-1ece754d...` | Service row 2 (alternating surface) |
| `--color-text-primary` | `#000000` | `rgb(0, 0, 0)` | `--token-a8cccdd8...` | H1–H4 headings, primary copy, primary CTA bg, pointer dots |
| `--color-text-secondary` | `#2f2e31` | `rgb(47, 46, 49)` | `--token-fb24b270...` | Subtitles, dates, muted labels, footer column headers |
| `--color-brand-emerald` | `#057257` | `rgb(5, 114, 87)` | `--token-51e5de77...` | Growth/Impact section background |
| `--color-brand-emerald-active` | `#057056` | `rgb(5, 112, 86)` | — | Active navigation link state |
| `--color-accent-yellow` | `#fbcf00` | `rgb(251, 207, 0)` | `--token-368ecbd5...` | Badge: `BRAND STRATEGY`, `SEO` |
| `--color-accent-lilac` | `#deaaff` | `rgb(222, 170, 255)` | `--token-0da934c3...` | Badge: `EMAIL MARKETING`, `PPC` |
| `--color-accent-cyan` | `#02e4ff` | `rgb(2, 228, 255)` | `--token-41948c46...` | Service section icon box background |
| `--color-accent-cobalt` | `#004fe3` | `rgb(0, 79, 227)` | `--token-bb6507ee...` | Brand cobalt accent |
| `--color-accent-sky` | `#aed9e0` | — | `--token-92fbb852...` | Soft sky accent |
| `--color-accent-peach` | `#ffcbb0` | — | `--token-8324b4d7...` | Warm peach accent |

### 2.2 Suggested `globals.css` `:root` Block

```css
:root {
  /* Surfaces */
  --bg-primary: #ffffff;
  --surface-tint-1: #f3f7f6;
  --surface-tint-2: #e6efed;
  --bg-emerald: #057257;

  /* Text */
  --text-primary: #000000;
  --text-secondary: #2f2e31;
  --text-inverse: #ffffff;
  --text-active: #057056;

  /* Accents */
  --accent-yellow: #fbcf00;
  --accent-lilac: #deaaff;
  --accent-cyan: #02e4ff;
  --accent-cobalt: #004fe3;
  --accent-sky: #aed9e0;
  --accent-peach: #ffcbb0;

  /* Layout */
  --container-max: 1296px;
  --gutter-desktop: 30px;
  --gutter-mobile: 20px;
  --nav-height: 96px;

  /* Radii */
  --radius-none: 0px;
  --radius-card-sm: 6px;
  --radius-full: 100%;

  /* Motion */
  --ease-link: cubic-bezier(0.44, 0, 0.56, 1);
  --duration-link: 0.4s;
}
```

---

## 3. Typography System

### 3.1 Font Families
- **Display Font:** `Bebas Neue` (Weight `400`, normal) — used for all `h1`, `h2`, `h3`, `h4`, metrics, and dropdown menu items.
- **UI & Body Font:** `Inter` (Weights `400`, `500`, `600`, `700`) — used for eyebrows, nav links, CTAs, quotes, body copy, tags, and dates.
- **Secondary / Optional Loaded Families:** `Antonio` (`400`), `Inclusive Sans` (`500`).
- **Global Transform:** `text-transform: uppercase` across headings, nav links, tags, badges, and most copy blocks.

### 3.2 Responsive Type Scale

| Role | Font | Weight | Desktop (`≥1200px` / `1440px`) | Tablet (`810px`) | Mobile (`390px`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero `h1` (Home)** | `Bebas Neue` | `400` | `250px` / `250px` (`-2px` tracking) | `100px` / `100px` (`-2px` tracking) | `50px` / `50px` (`-2px` tracking) |
| **Subpage Hero `h1`** (`/about`, `/pricing`) | `Bebas Neue` | `400` | `194px` / `194px` (`-2px` tracking) | `100px` / `100px` | `50px` / `50px` |
| **Section `h2` & Growth Metric** | `Bebas Neue` | `400` | `92px` / `92px` (`-2px` tracking) | `48px` / `48px` (`-1px` tracking) | `40px` / `40px` (`normal` tracking) |
| **Service / Footer / Nav Dropdown `h3`** | `Bebas Neue` | `400` | `48px` / `57.6px` (`-0.5px` tracking) | `40px` / `48px` (`-0.5px` tracking) | `36px` / `43.2px` (`-0.5px` tracking) |
| **Card Title `h4`** (Work, Blog, Mobile Menu) | `Bebas Neue` | `400` | `40px` / `56px` (`normal`) | `28px` / `39.2px` (`normal`) | `26px` / `36.4px` (`normal`) |
| **Quote / Lead / Showreel `p`** | `Inter` | `500`–`600` | `20px` / `34px` (`-0.5px` tracking) | `20px` / `34px` (`-0.5px` tracking) | `20px` / `34px` (`-0.5px` tracking) |
| **Section CTA Link** (`VIEW PROJECT`, `SEE ALL WORKS`) | `Inter` | `500` | `18px` / `30.6px` | `18px` / `30.6px` | `18px` / `30.6px` |
| **Nav Link / Body / Card Subtitle / Tag** | `Inter` | `400`–`500` | `16px` / `27.2px` (`-0.5px` tracking) | `16px` / `27.2px` (`-0.5px` tracking) | `16px` / `27.2px` (`-0.5px` tracking) |
| **Eyebrow / Meta / Author** (`[ BRACKETED ]`) | `Inter` | `400`–`600` | `14px` / `23.8px` (`-0.5px` tracking) | `14px` / `23.8px` (`-0.5px` tracking) | `14px` / `23.8px` (`-0.5px` tracking) |

---

## 4. Layout, Grid & Breakpoints

- **Breakpoints:**
  - **Desktop:** `≥ 1200px` (Audited at `1440×900`, total height `13,354px`)
  - **Tablet:** `810px – 1199px` (Audited at `810×1024`, total height `8,717px`)
  - **Mobile:** `≤ 809px` (Audited at `390×844`, total height `9,876px`)
- **Container Max-Width:** `1296px` centered.
- **Horizontal Padding:**
  - Desktop: `30px`
  - Tablet: `30px` (`20px` on fixed navbar)
  - Mobile: `20px` across navbar and all sections
- **Grid & Gap Rules:**
  - Work Portfolio Grid: 2-column flex-wrap with `72px` gap on Desktop (`628×793px` cards) and 2-column on Tablet (`348×465px` cards); stacks to 1-column on Mobile (`350×465px` cards).
  - Blog Section: 3-column/row strip (`483×183px` cards) on Desktop; expands to full-width stacked rows on Tablet (`735×110px`) and Mobile (`350×128px`).

---

## 5. Section-by-Section Component Specifications

### 5.1 Fixed Navbar
- **Positioning:** `position: fixed; top: 0; left: 0; right: 0; z-index: 50;`
- **Desktop (`1440px`):**
  - Height `96px`, `padding: 24px 30px`, `gap: 20px`, `background: #ffffff`.
  - **Left:** Brand SVG wordmark/logo (`136×36px`).
  - **Center/Right:** Uppercase nav links (`ABOUT US`, `SERVICES`, `WORK`, `Inter` 500 `16px` `#000000`) + Pages Dropdown trigger (`01 HOME` through `09 404` rendered in `48px` `Bebas Neue` with `#057056` active state).
  - **Primary CTA (`HIRE US`):** `background: #000000`, `color: #ffffff`, `padding: 9px 22px 8px`, `border-radius: 0px`, `gap: 6px`, dimensions `129×44px`.
- **Tablet (`810px`) & Mobile (`390px`):**
  - Switches to compact header (`padding: 24px 20px`).
  - Text nav links collapse into a `48×48px` hamburger button (`Icon Background`) paired next to the `HIRE US` button (`129×44px`).
  - Clicking the hamburger opens the drawer (`overflow: visible`), revealing a 3-column `Menu List` (`735×229px` on Tablet, stacked on Mobile) containing all site routes.

### 5.2 Hero Section
- **Desktop:** Height `2559px`, `padding: 126px 0px 42px`, `flex-direction: column`, `gap: 20px`.
  - **Top Eyebrow:** `[ ITS CREATIVITY & CONSISTENCY ]` (`14px` `Inter` 600).
  - **Primary Display Row:** `STUDIO` (`250px` `Bebas Neue`) paired with floating/inline Yellow badge `BRAND STRATEGY` (`#fbcf00`, `129×65px`, `border-radius: 0px`).
  - **Interactive / Scrollable Visual Stack:** 9 high-resolution frames layered/scrubbed on scroll, accompanied by a repeating horizontal marquee (`A DIGITAL MARKETING STUDIO`, `16px` `Inter` `400`/`700`).
  - **Secondary Display Row:** `MELYN` (for Digiroots: `DIGIROOTS`, `250px` `Bebas Neue`) paired with Lilac badge `EMAIL MARKETING` (`#deaaff`, `134×65px`, `border-radius: 0px`) + closing eyebrow `[ MARKETING ISN’T MAGIC ]`.
- **Tablet (`810px`):** Compacts to `height: 970px`, `padding: 150px 0px 42px`, `h1` scales to `100px`.
- **Mobile (`390px`):** Compacts to `height: 601px`, `padding: 90px 0px 42px`, `h1` scales to `50px`.

### 5.3 Testimonials Strip
- **Container:** `background: #ffffff`, `padding: 120px 30px 48.5px` (Desktop), `max-width: 1296px`.
- **Header:** `❤️ “BY 50K+ CREATORS & BRANDS”`.
- **Strip Layout:** Horizontal strip of quote blocks (`SARAH T.`, `DAVID R.`).
  - Author / Role: `14px` `Inter` `400`, `#000000` / `#2f2e31`.
  - Quote: `20px` `Inter` `500`, `line-height: 34px`, `letter-spacing: -0.5px`.

### 5.4 Content Statement Block
- **Container:** `background: #ffffff`, `padding: 48px 30px 48.5px` (Desktop).
- **Content:** Centered bracketed manifesto (`[ WE BLEND CREATIVITY, STRATEGY AND TECHNOLOGY TO HELP BRANDS GROW ONLINE ]`), `20px` `Inter` `600`, `line-height: 34px`.

### 5.5 Service Section
- **Container:** `background: #ffffff`, `padding: 48px 30px 128px` (Desktop).
- **Header:** Eyebrow `TOGETHER, WE TRANSFORM` (`14px` `#2f2e31`) + `h2` `BUILDING CONNECTIONS THAT INSPIRE GROWTH` (`92px` Desktop / `48px` Tablet / `40px` Mobile).
- **Service Rows (3 Stacked Full-Width Cards, `max-width: 1296px`, `border-radius: 0px`):**
  1. **Row 1 (`SEARCH ENGINE OPTIMIZATION`):** `bg: #f3f7f6`, `height: ~346–372px`, Yellow tag `SEO` (`#fbcf00`, `67×53px`), Cyan icon container (`#02e4ff`, `117×117px`).
  2. **Row 2 (`PAY-PER-CLICK ADVERTISING`):** `bg: #e6efed`, Lilac tag `PPC` (`#deaaff`, `68×53px`).
  3. **Row 3 (`BRAND IDENTITY DESIGN`):** `bg: #f3f7f6`, Yellow tag `SEO` (`#fbcf00`, `67×53px`).
- **Card Title:** `48px` `Bebas Neue` (`40px` Tablet / `36px` Mobile).

### 5.6 Growth / Impact Section (Sticky-Stacking Case Studies)
- **Container:** `background: #057257` (Brand Emerald), `padding: 120px 30px` (Desktop), `flex-direction: column`, `gap: 20px`.
- **Header:** Eyebrow `GROWTH IMPACT SPEED` (`#ffffff`) + `h2` `THE DIFFERENCE WE MAKE THROUGH OUR WORK` (`92px` `#ffffff`).
- **Sticky-Stacking Case Study Cards (3 Cards: `Nexora`, `Fyntra`, `Trivexa`):**
  - Surface: `background: #f3f7f6`, `padding: 56px`, `border-radius: 6px`.
  - Progressive Sizing (creates depth as cards stack):
    - Card 1: `933×487px` (`116%` metric)
    - Card 2: `1050×548px` (`3X` metric)
    - Card 3: `1166×609px` (`250%` metric)
  - Card Metric: `92px` `Bebas Neue`.
  - CTA: `VIEW PROJECT` (`18px` `Inter` `500`, `line-height: 30.6px`).

### 5.7 Work Portfolio Grid
- **Container:** `background: #ffffff`, `padding: 114px 30px 75px` (Desktop).
- **Header:** `h2` `WE DO` / `GREAT WORK` (`92px`) + `[ SEE ALL WORKS ]` link (`18px` `Inter` `500`, `transition: color 0.4s cubic-bezier(0.44, 0, 0.56, 1)`).
- **Grid:** `max-width: 1296px`, `gap: 72px` (Desktop).
  - Desktop (`1440px`): 2 columns, 6 cards (`628×793px` each).
  - Tablet (`810px`): 2 columns (`348×465px` each).
  - Mobile (`390px`): 1 column (`350×465px` each).
- **Card Anatomy:** Large media preview + `h4` title (`40px` Desktop / `28px` Tablet / `26px` Mobile `Bebas Neue`) + subtitle (`#2f2e31`) + inline uppercase tags (`16px` `#000000`).

### 5.8 Blog / Latest Articles Section
- **Container:** `background: #ffffff`, `padding: 75px 30px 147px` (Desktop).
- **Header:** `h2` `LATEST ARTICLES` (`92px`).
- **Article Rows:**
  - Desktop: 3 items (`483×183px`).
  - Tablet: Full-width stacked (`735×110px`).
  - Mobile: Full-width stacked (`350×128px`).
- **Typography:** Title `40px` `Bebas Neue` (`28px` Tablet / `26px` Mobile); Date `16px` `Inter` `400` `#2f2e31`.

### 5.9 Showreel Section
- **Container:** Full-bleed visual (`height: 693px` on Desktop).
- **Trigger:** Centered `PLAY SHOWREEL` (`20px` `Inter` `500`, `#ffffff`).

### 5.10 Footer
- **Container:** `background: #ffffff`, `height: 680px` (Desktop) / `726px` (Mobile).
- **Top/Left:** Oversized brand SVG wordmark (`656×271px` Desktop).
- **Navigation Columns (3 Columns):** `COMPANY`, `FOLLOW US`, `CONTACT US` — headers in `16px` `#2f2e31`, links in `16px` `#000000`.
- **CTA Block:** `h3` `LET’S CREATE SOMETHING BEAUTIFUL` (`48px` `Bebas Neue`) + `HIRE US` button (`#000000` bg, `#ffffff` text, `border-radius: 0px`).

---

## 6. Motion, Transitions & Interactions

- **Text & Link Hover Transitions:** `transition: color 0.4s cubic-bezier(0.44, 0, 0.56, 1)` on navigation links and bracketed text CTAs (`[ SEE ALL WORKS ]`).
- **Scroll-Linked Animations (`motion/react`):**
  - Hero 9-frame image stack scrubbed/layered with scroll progress.
  - Growth Case Study cards use `position: sticky` with progressive scale/width layering.
  - Continuous infinite horizontal marquee (`A DIGITAL MARKETING STUDIO`) in Hero.
- **Custom Cursor / Pointer:** `.Pointer` dot (`10×10px`, `#000000`, `border-radius: 100%`) active on interactive hero/media surfaces (desktop pointer devices only).

---

## 7. Custom Framer Component Integration Map

All 5 user-supplied Framer components have been audited from their module sources and mapped to the exact sections of the Melyyn-inspired Digiroots architecture:

| Component | Source Module | Tech / Mechanism | Assigned Section | Digiroots Token Adaptation |
| :--- | :--- | :--- | :--- | :--- |
| **CursorDotTrail** | `framer.com/m/CursorDotTrail-ZDqFAE.js@iLyzK205nNCuHNDP5Nsc` | Full-viewport 2D Canvas spring-physics dot, fading trail, & hover-state ring/line morphing | **Global Desktop Cursor** (replaces `.Pointer` `10×10px` dot) | `color: #000000`, `colorInverted: #ffffff` (over `#057257` & dark cards), disabled on touch devices |
| **LiquidGlassCarousel** | `framer.com/m/liquid-glass-carousel-SkrkTr.js@kpCFFax8ciLkuLf0kMrs` | WebGL (`three` + `gsap`) refraction lens shader with dispersion, shimmer, & slide controls | **Hero Showcase** (elevates the 9-frame Hero visual stack) | Features Digiroots' 5 flagship web projects with sharp `0px` framing & `#000000` / `#ffffff` overlay UI |
| **TextRevealOnScroll** | `framer.com/m/Text-Reveal-on-Scroll-iAEwo4.js@r5fIqIUYTgYRry5w2nRx` | `motion/react` `useScroll` (`["start end", "end center"]`) word-by-word opacity/color reveal | **Content Statement / Manifesto Section** & section intros | `mutedColor: rgba(47, 46, 49, 0.25)`, `primaryColor: #000000`, `Inter` `600` `20px`/`34px` uppercase |
| **FeatureRibbonCards** | `framer.com/m/FeatureRibbonCards-MIh7kP.js@nd6WFOJHmaUdoWY4Kbyd` | Expanding flex-ribbon horizontal cards (`flex-basis: 0`) with hover/focus expansion & accent pills | **Services / Capabilities** or **Social & Brand Showcase** | Accents mapped to `#fbcf00` (Yellow), `#deaaff` (Lilac), `#02e4ff` (Cyan); `Bebas Neue` titles |
| **Logo3DCarousel** | `framer.com/m/Logo-3D-Carousel-FHP9Di.js@x0kivBix2bitRrdK9Hdz` | 2D Canvas cylindrical 3D magnification & edge-blur marquee (`calculateMagnification`) | **Client Trust & Brand Strip** (between Hero & Testimonials/Work) | Renders client wordmarks/monograms on `#ffffff` with smooth edge blur |

---

## 8. Digiroots Portfolio & Client Showcase Data

### 8.1 Flagship Web & Digital Projects (Work Grid + Liquid Glass Carousel)
Displayed in the **2-Column Work Grid** (`628×793px` Desktop / `348×465px` Tablet / `350×465px` Mobile) and the **Hero Liquid Glass Carousel**:

1. **APS TRANSLINES** — `https://apstranslines.com/` *(Logistics & Fleet Platform — Web Design & Development)*
2. **AMBAAI INFRA** — `https://ambaai-react.vercel.app/` *(Infrastructure & Real Estate — React Web Experience)*
3. **MAGICEYE 3D** — `https://magiceye-sepia.vercel.app/` *(3D Visualization & Studio — Interactive Web)*
4. **LUCKY FURNISHING** — `https://lucky-furniture-web.vercel.app/` *(Retail & Interior Catalog — E-Commerce / Brand Web)*
5. **KODOLI MERCHANT PATASANSTHA** — `https://kodoli-merchant.vercel.app/` *(FinTech / Cooperative Banking — Web Portal)*

### 8.2 Client Works & Social / Brand Management (Logo 3D Carousel & Client Showcase)
Deduplicated client roster for the **Logo 3D Carousel** and **Client Works / Testimonials** sections:

| Client Brand | Instagram / Link | Category |
| :--- | :--- | :--- |
| **Hotel Mai Marathi** | `https://www.instagram.com/hotel_maimarathi/` | Hospitality & Culinary Brand |
| **Adarsh Institute & Study Centre** | `https://www.instagram.com/adarshinstituteandstudycentre/` | Education & Coaching |
| **K. Mhaval Saraf** | `https://www.instagram.com/kmhaval_saraf/` | Fine Jewellery & Heritage Retail |
| **Krushnamayee Homestay Kolhapur** | `https://www.instagram.com/krushnamayee.homestaykolhapur/` | Boutique Hospitality & Tourism |
| **Homall** | `https://www.instagram.com/homall.in/` | Home & Lifestyle Commerce |
| **Bespoke Design** | `https://www.instagram.com/bespoke.design_/` | Architecture & Interior Design |

---

## 9. Site Routes & Subpage Architecture

All subpages inherit the fixed `96px` Navbar, Footer, `--token-*` color palette, `#ffffff` background, and `Bebas Neue` + `Inter` type scale (with subpage hero `h1` set to `194px` on Desktop):

- `/` — Home
- `/about` — About Us
- `/service` — Services
- `/work` & `/work/[slug]` — Portfolio Index & Project Detail
- `/case-study` & `/case-study/[slug]` — Growth Case Studies
- `/pricing` — Pricing
- `/testimonial` — Testimonials
- `/blog` & `/blog/[slug]` — Articles Index & Article Detail
- `/contact` — Contact / Hire Us
- `/404` — Not Found

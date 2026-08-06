# Heartwell Home Care

A polished, production-ready marketing website for a compassionate home health care provider. Built as a fast, single-page experience that introduces families to the agency's services, process, and care philosophy — and invites them to request a free consultation.

> Warm, trustworthy, and human. Designed to feel like reassurance, not a sales pitch.

---

## Highlights

- **Single-page experience** with smooth-scroll navigation between sections
- **Responsive across the board** — mobile-first layout with a dedicated mobile menu
- **Scroll-reveal animations** that bring content in as it enters the viewport (staggered, performance-friendly)
- **Accessible, semantic markup** with keyboard-friendly navigation and focus states
- **Custom design system** — a deep-teal brand palette (trust, health, calm) paired with warm amber accents (compassion, warmth) on a soft cream surface
- **Zero runtime UI dependencies** beyond React — icons via `lucide-react`, styling via Tailwind CSS v4
- **Type-safe end to end** — strict TypeScript across the whole project

---

## Sections

The page is composed of focused, single-responsibility sections:

| Section | Purpose |
| --- | --- |
| **Hero** | Headline value proposition, primary call-to-action, and trust signals |
| **TrustBar** | Key statistics (years serving families, clients cared for, satisfaction) |
| **Services** | Six service offerings with icons, descriptions, and feature lists |
| **HowItWorks** | A four-step onboarding journey, from free consultation to ongoing support |
| **About** | The agency's philosophy and what makes its approach different |
| **Testimonials** | Real-voice quotes from families, with star ratings |
| **FAQ** | Common questions covering timing, insurance, caregiver matching, and plan changes |
| **Contact** | A consultation request form with clear fields and validation states |

All section content (services, steps, testimonials, FAQs, nav links, stats) is centralized in [`src/data/site.ts`](src/data/site.ts) so it can be edited without touching component code.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| **Framework** | React 19 |
| **Build tool** | Vite 8 |
| **Language** | TypeScript (strict) |
| **Styling** | Tailwind CSS v4 (CSS-first config, no `tailwind.config.js`) |
| **Icons** | lucide-react |
| **Fonts** | Fraunces (display serif) + Plus Jakarta Sans (body sans) via Google Fonts |

---

## Design System

The theme is declared entirely in [`src/index.css`](src/index.css) using Tailwind v4's `@theme` block — there is no JavaScript config file.

**Color ramps**

- `brand` — deep teal (primary). Trust, health, calm.
- `accent` — warm amber. Compassion, warmth.
- `cream` — soft neutral surface for backgrounds.
- `ink` — near-black text tones for high-contrast readability.

Each ramp has multiple shades for proper hierarchical application. Body copy uses 150% line spacing; headings use 120%. Spacing follows an 8px system (with a custom `--spacing-18` token at 4.5rem).

**Custom animations**

- `.reveal` / `.reveal.is-visible` — scroll-triggered fade-and-rise, driven by an `IntersectionObserver`
- `.animate-float-slow` — gentle vertical float for hero accents
- `.pulse-ring` — expanding ring for the call-to-action pulse

---

## Project Structure

```
src/
├── App.tsx                  # Page composition — imports and orders all sections
├── main.tsx                 # React entry point
├── index.css                # Tailwind import + theme tokens + base styles + animations
├── data/
│   └── site.ts              # All editable site content (services, steps, FAQs, etc.)
├── hooks/
│   └── useScrollReveal.ts   # IntersectionObserver hook powering reveal animations
└── components/
    ├── Header.tsx           # Fixed nav bar with scroll state + mobile menu
    ├── Footer.tsx           # Footer with contact info and quick links
    ├── Logo.tsx             # Brand lockup
    └── sections/
        ├── Hero.tsx
        ├── TrustBar.tsx
        ├── Services.tsx
        ├── HowItWorks.tsx
        ├── About.tsx
        ├── Testimonials.tsx
        ├── Faq.tsx
        └── Contact.tsx
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (or a runtime that supports Vite 8)
- npm

### Install & run

```bash
npm install      # install dependencies
npm run dev      # start the dev server (Vite)
```

The dev server runs on `http://localhost:5173` by default.

### Production build

```bash
npm run build    # type-check (tsc -b) + production bundle (vite build)
npm run preview  # preview the production build locally
```

The build outputs to `dist/`.

---

## Customization

### Editing content

All copy lives in [`src/data/site.ts`](src/data/site.ts). Update the exported arrays and objects (`services`, `steps`, `testimonials`, `stats`, `faqs`, `navLinks`) to change what appears on the page — no component edits required.

### Changing the theme

Colors, fonts, and spacing tokens are defined in the `@theme` block at the top of [`src/index.css`](src/index.css). Adjust the CSS variables there to re-skin the entire site.

### Adding a section

1. Create a new component in `src/components/sections/`.
2. Import and render it inside `src/App.tsx` in the desired position within `<main>`.
3. If it should animate in on scroll, add the `reveal` class (and optionally a `data-reveal-delay` attribute in ms) to its root element — the `useScrollReveal` hook handles the rest.

---

## Path Alias

Imports use the `@/` alias, which maps to `src/`. This is resolved by Vite's built-in `resolve.tsconfigPaths: true` option (see [`vite.config.ts`](vite.config.ts)) — no extra plugin required.

```ts
import Header from '@/components/Header';
import { services } from '@/data/site';
```

---

## Accessibility

- Semantic landmarks (`header`, `main`, `nav`, `footer`)
- Keyboard-operable mobile menu with `aria-expanded` and `aria-label`
- Visible focus styles on interactive elements
- Sufficient color contrast on text against all backgrounds
- Smooth scrolling with reduced-motion-friendly transitions

---

## Browser Support

Targets modern evergreen browsers (latest Chrome, Firefox, Safari, Edge). Uses native CSS features like `color-mix()` and `backdrop-filter`, which are supported in all current browsers.

---

## License

This project is provided as-is for the Heartwell Home Care brand. Replace placeholder content, contact details, and testimonials with real information before deploying.

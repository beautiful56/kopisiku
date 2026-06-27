# Kopi Siku ☕ — Premium Coffee Shop Landing Page

A handcrafted, production-ready landing page for **Kopi Siku**, a specialty coffee
shop in Bekasi. Built to feel like the work of a senior agency — warm, bright,
elegant and minimal (Japanese × Scandinavian), not a generic AI template.

![Kopi Siku](https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80)

## ✨ Highlights

- **Next.js 15 (App Router) + React 19 + TypeScript**
- **TailwindCSS** with a custom coffee brand palette
- **shadcn/ui** primitives + the requested **Aurora Background** & **Call To Action** components
- **Framer Motion** micro-interactions (fade-up, scale, parallax, floating beans)
- **Lenis** buttery smooth scroll, wired into the **GSAP** ticker (single rAF source of truth)
- **GSAP ScrollTrigger** for subtle parallax flourishes
- **Embla** carousels (Best Seller + Reviews) with autoplay
- **react-countup** animated stats that fire on scroll-into-view
- **next/font** (Playfair Display headings + Poppins body)
- Fully responsive, accessible (semantic HTML, ARIA, alt text), SEO-ready
  (metadata, Open Graph, JSON-LD `CafeOrCoffeeShop` schema)

## 🎨 Brand

| Token        | Value     | Use                |
| ------------ | --------- | ------------------ |
| Primary      | `#8B5E3C` | Coffee Brown       |
| Secondary    | `#C89F72` | Latte              |
| Accent       | `#E8C89C` | Cream              |
| Background   | `#FFFDF9` | Page               |
| Section      | `#F8F4EF` | Alternating bands  |
| Text         | `#2D2D2D` | Body               |
| Border       | `#ECE7E2` | Dividers           |
| Hover        | `#A36D45` | Button hover       |

No dark mode. No black backgrounds. No neon. Soft shadows + generous whitespace only.

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

> Requires Node 18.18+ (developed on Node 22).

## 🧱 Project structure

```
app/
  layout.tsx          # fonts, SEO/OG metadata, JSON-LD, SmoothScroll provider
  page.tsx            # assembles every section in order
  globals.css         # Tailwind layers + brand CSS variables + utilities

components/
  ui/                 # design-system primitives (see note below)
    aurora-background.tsx
    call-to-action.tsx
    button / card / badge / avatar / separator / accordion / carousel
  layout/             # navbar (transparent→white on scroll, mobile drawer) + footer
  sections/           # one file per page section
    hero · about · menu · best-seller · why-choose-us · gallery ·
    experience · reviews · location · instagram · faq · cta
  cards/              # presentational cards (menu / best-seller / feature)
  shared/             # cross-section helpers (logo, reveal, headings, count-up, beans…)
  providers/          # SmoothScroll (mounts Lenis + GSAP once)

hooks/                # use-lenis · use-parallax · use-reveal · use-mounted
lib/                  # utils (cn, formatIDR) · data (menu) · content (reviews, faq, gallery) · site (config)
public/               # favicon.svg
```

### Why `/components/ui`?

`/components/ui` is the **design-system layer** — small, reusable, presentational
primitives with no business logic and no opinion about *where* they're used
(buttons, cards, badges, accordions, the carousel wrapper, etc.). Keeping them in
their own folder means:

1. They are imported identically everywhere (`@/components/ui/button`) via the
   `@/` alias configured in `components.json` / `tsconfig.json`.
2. They stay decoupled from sections and data — a `<Button>` never imports
   `lib/data.ts`, so it stays reusable.
3. It matches the **shadcn/ui** convention, so any future `npx shadcn add …`
   drops new primitives straight into the right place.

Section-level composites live in `/components/sections`, composed cards in
`/components/cards`, and truly global helpers (logo, motion wrappers) in
`/components/shared`.

## 🔌 Required components — integration notes

**Aurora Background** (`components/ui/aurora-background.tsx`)
Adapted from the shadcn/aceteernity aurora pattern and **re-tuned to the warm
coffee palette** (cream / latte / brown) instead of the default cool blues. It
needs:

- the `aurora` keyframe + `aurora-gradient-warm` utility → both defined in
  `tailwind.config.ts` (`keyframes.aurora`, `animation.aurora`) and
  `app/globals.css` (`.aurora-gradient-warm`).
- It wraps the `<Hero/>` content as the page's animated backdrop.

**Call To Action** (`components/ui/call-to-action.tsx`)
A self-contained, reusable CTA panel with `eyebrow / title / description` and
primary + secondary actions, plus a `tone="coffee" | "cream"` switch so the same
component can be reused with different palettes. It powers the final CTA section
with the headline *"Ready for Your Next Coffee Break?"* and a *Visit Kopi Siku*
button.

## 📝 Editing content

Everything data-driven lives in `lib/` — no need to touch components:

- **Menu + prices** → `lib/data.ts` (`MENU`, `MENU_CATEGORIES`, `BEST_SELLERS`)
- **Reviews / FAQ / gallery / Instagram** → `lib/content.ts`
- **Brand, address, hours, socials, nav, SEO** → `lib/site.ts`

The full menu with exact Hot/Ice prices is already wired in (Espresso Rp15.000 →
Cookies & Cream Rp29.000 / Chocolate Hazelnut Rp30.000).

## ⚙️ Tailwind

`tailwind.config.ts` holds the brand tokens (`coffee` scale, `latte`, `cream`,
`section`), custom soft/warm shadows, the `aurora` / `float` / `fade-up`
keyframes and the `tailwindcss-animate` plugin. Brand HSL values are mirrored to
shadcn CSS variables in `app/globals.css` (`:root`).

---

Made with ♥ in Bekasi.

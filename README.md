# De Rice — Thai & Japanese Cuisine (dericeiowa.com) Redesign

A modern editorial redesign of **De Rice** (`dericeiowa.com`, Johnston, Iowa) built with **React**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

Preserves the original site's section-by-section color sequence, navigation labels, hours, and contact facts while upgrading typography (`Cormorant Garamond` + `DM Sans`), responsive spacing, scroll-linked 3D food visuals, and reduced-motion accessibility.

## Section Color Sequence
1. **Top Navigation** — Crisp `#FFFFFF` header with `#1B75BC` Cobalt Blue brand crest, `#EAA422` active `Home` pill, and `ORDER ONLINE` CTA.
2. **Hero & 3D Food Showcase** — Deep charcoal `#121210` stage with `#92BADC` ice-blue subtitle, tactile `OUR MENU` & `CALL NOW!` CTAs, and a scroll-scrubbed 3D perspective showcase of steaming Thai red curry & salmon omakase.
3. **Quick Feature Cards & Horizontal Gallery Strip** — `#1B75BC` / `#FFFFFF` / `#1B75BC` staggered feature tiles (`Tasting Menu`, `Restaurant Hours`, `Our Location`) and a 10-photo momentum gallery strip with click-to-zoom lightbox.
4. **Our Story** — Warm paper `#F4F2EE` surface pairing a scroll-linked 3D iced Thai tea visual with the restaurant's original story copy, `#FF6614` wave divider, and `#EAA422` gold `See Menu` button.
5. **Opening Hours** — `#484D56` slate outer band → `#80440F` warm wood frame (`#1B75BC` top accent) → `#F4EEE6` warm cream sticky split layout with `#C52D27` red `Call Now!` button and full schedule blocks.
6. **Contact Us** — `#1B75BC` Cobalt Blue band with `#EAA422` gold accents, contact details, and interactive `Tell us your experience!` form with `Success! Message received.` confirmation state.
7. **Footer** — `#1B75BC` trim bars framing a `#80440F` warm sienna-brown multi-column footer with credits (`© 2020 Dericeiowa.com` · `NuchDesigns.com`).

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Motion & Accessibility
- Uses Framer Motion `MotionConfig reducedMotion="user"` and `useReducedMotion()` so all scroll-linked 3D transforms and animations simplify cleanly when `prefers-reduced-motion` is enabled.
- Smooth `cubic-bezier(0.22, 1, 0.36, 1)` easing on GPU-accelerated `transform` and `opacity` properties.
- Lazy-loaded below-the-fold imagery with fixed aspect ratios to prevent layout shift.

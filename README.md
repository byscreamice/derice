# De Rice — Interactive 3D Obsidian Experience

Studio-grade interactive 3D website for **De Rice Thai & Japanese Cuisine** (`dericeiowa.com`, Johnston, Iowa), built with **React**, **Vite**, **Tailwind CSS v4**, **Three.js**, **Lenis**, and **GSAP ScrollTrigger**.

## Architecture
- **Aesthetic & Color System:** Matte obsidian `#0B0C0E`, translucent glass surfaces (`rgba(255,255,255,0.04)`), `#F5F5F7` primary text, `#FF6B35` accent reserved strictly for primary CTAs and focal highlights.
- **Typography:** `Syne` display headings (`-0.03em` tracking, fluid `clamp()` scale), `Plus Jakarta Sans` body, `JetBrains Mono` technical labels.
- **Real-Time 3D Engine (`src/components/SceneCanvas.jsx`):** Procedural lathe-turned matte ceramic vessel with `#FF6B35` ember rim, refractive glass rings, chamfered slate bar, and 160 ambient ember particles lit with `PMREMGenerator` + `RoomEnvironment`. Includes adaptive DPR `[1, 2]`, frame-time performance monitor, damped mouse parallax, scroll-timeline keyframes, static WebGL fallback, and `prefers-reduced-motion` support.
- **Scroll Choreography (`src/lib/smoothScroll.js`):** Lenis (`lerp: 0.08`) synced directly to GSAP's ticker and `ScrollTrigger`:
  1. Masked line-by-line hero reveal + magnetic primary CTA.
  2. `250vh` pinned walkthrough rotating the 3D centerpiece through 3 synchronized glassmorphic callout stages.
  3. Asymmetric bento showcase featuring real `dericeiowa.com` photography, hover tilt, cursor-tracking border glow, and lightbox.
  4. Minimal closing CTA footer with exact hours and contact facts (`8460 Birchwood Ct, Suite #100, Johnston, Iowa 50131`, `515-635-0682`, `dericejohnston@gmail.com`).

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

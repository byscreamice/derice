# De Rice — Thai & Japanese Cuisine (dericeiowa.com)

Redesigned website for **De Rice** in Johnston, Iowa (`dericeiowa.com`), built with **React**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and an optional **Genie 4 (`models/genie-4`)** live interactive virtual walkthrough using `@google/genai` WebRTC.

## Highlights
- **Every Original Photo:** Bundles all 39 unique images, logos, textures, interior photos, storefront photos, and food photography directly from `dericeiowa.com` and `/our-gallery` under `public/images/derice/`.
- **Clean, Badge-Free Editorial Design:** Preserves the original site's section order, color sequence (`#FFFFFF` nav → dark photo hero → `#F4F2EE` Our Story → `#1B75BC` / `#FFFFFF` / `#1B75BC` feature cards → full Gallery → dark virtual tour → `#484D56` / `#80440F` / `#F4EEE6` Opening Hours → `#1B75BC` Contact Us & Map → `#80440F` Footer), navigation links, ToastTab menu/order URL, hours, and contact facts.
- **Interactive Virtual Tour (`models/genie-4`):** Uses `@google/genai` Live Interactions over WebRTC with ephemeral server-minted auth tokens (`api/genie-session.js`), `WASD`/arrow key controls, mid-session scene steering, and explicit `session.complete()` cleanup. Gracefully falls back to a smooth real-photo walkthrough when `GEMINI_API_KEY` is not set.

## Local Development
```bash
npm install
npm run dev
```

To enable live interactive Genie 4 WebRTC streaming locally (paid-tier Gemini API key):
```bash
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local
GEMINI_API_KEY=your_key npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

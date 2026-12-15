# Vonka Chez — Interactive 3D Pour-Resin Studio Portal

Official interactive landing page and visitor routing funnel for contemporary pour-resin and mixed-media artist **Vonka Chez** ([www.vonkachez.com](https://www.vonkachez.com/) · [@vonka_chez](https://www.instagram.com/vonka_chez/)).

## Highlights
- **Pitch-Black Obsidian Glass Language:** Perceptual OKLCH design tokens (`public/styles/tokens.css`), stepped dark-mode luminance elevation, 1px specular glass rims, concentric radii (`24px → 12px → 8px`), and zero `#000000`/`#FFFFFF` halation.
- **Interactive 3D Pour-Resin Monolith:** Zero-dependency custom WebGL GLSL ray-marched sculpted resin monolith (`public/js/resin3d.js`) with refractive epoxy clear-coat, domain-warped pour marbling, suspended magenta/cobalt micro-glitter crystals, pointer ripple waves, and rubber-band drag damping (plus automatic 2D Canvas fallback).
- **Minimal Pixel-Sparkle Layer:** Sparse 1px–2px crisp magenta & cobalt pixel-glitter canvas (`public/js/sparkle.js`) honoring `prefers-reduced-motion` and an in-page motion toggle.
- **4-Lane Guided Visitor Funnel:** Interactive 2-step concierge with endowed progress bar, live 3D pigment sync, URL query-param state parity, and direct routing to `vonkachez.com/shop`, `vonkachez.com/contact`, `vonkachez.com/blog`, ArtResin feature, and `@vonka_chez` Instagram.
- **3D Exhibition Plates & Collector Dossier:** Procedural pour-resin plates with cursor-reactive 3D tilt, specular gloss sheen, shortlist saving, and a 5-second Undo toast.
- **Commission Brief Drafter:** Blur-validated, input-cleared inquiry builder ready for `support@vonkachez.com` or 1-click copy into `@vonka_chez` Instagram DM.

## Local Preview
```bash
python -m http.server 8080 -d public
```

## Cloudflare Pages Deployment
```bash
wrangler pages deploy public --project-name=vonka-chez
```

# Lumen Eye Institute: cinematic landing page concept

A scroll-driven, "movie trailer" landing page for a premium eye clinic, in English and Arabic (RTL). Fictional brand, stock footage and placeholder figures; a concept project by [Yousef Ayman](https://yousefayman.com).

**Live:** https://lumen-eye.yousefayman.com ([English](https://lumen-eye.yousefayman.com/en) · [العربية](https://lumen-eye.yousefayman.com/ar))

![Lumen Eye hero](public/og-en.jpg)

## What's in it
- **Preloader:** a gold ring fills while fonts load and the shader compiles, then opens like a pupil into the hero.
- **Hero:** a procedural WebGL eye (custom GLSL shader via React Three Fiber): lids open on load and blink now and then, the iris catches light from the cursor side, and scrolling dilates the pupil and dives in through a lens warp with chromatic aberration and a warm light bloom.
- **Blur scene:** full-bleed video scrubbed by scroll, lines that come into focus.
- **Treatments:** pinned horizontal scroll with per-card parallax layers and animated counters.
- **Journey:** pinned scene where a gold line draws through three steps (scan, plan, surgery).
- **Surgeon / trust:** parallax video background, split-text reveals.
- **FAQ:** accessible accordion with animated height.
- **Booking:** Framer Motion form with animated states (demo only: nothing is sent or stored).
- **Details:** custom cursor with labels, magnetic buttons, scroll progress bar, big scroll-scaled footer wordmark.

## Arabic, done properly
Separate `/en` and `/ar` routes with `lang` and `dir`, Amiri + IBM Plex Sans Arabic, formal Arabic copy (not machine-mirrored), Arabic-Indic numerals in the counters, no letter-spacing on Arabic (it breaks the joins), the eye moves to the left and the horizontal treatments scroll the other way.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Framer Motion · Three.js / @react-three/fiber · Vercel

## Performance choices
- Videos are lazy: no request until the section is about one screen away. WebM (VP9) + MP4 (H.264) at 1080p for desktop, a 720p MP4 for phones, poster frames for everyone. All footage on the page is ~8 MB.
- Scroll-scrubbed clips are encoded with short keyframe intervals so seeking stays smooth.
- Phones get looping video instead of scrubbing, no pinned sections, and a cheaper shader (3 noise octaves, DPR ≤ 1.25).
- `prefers-reduced-motion`: no smooth scroll, no pinning, still frames.
- No WebGL: CSS gradient fallback for the iris.

## SEO
Per-language metadata with hreflang alternates, Open Graph images rendered from the real hero, `sitemap.xml`, `robots.txt`, structured data that describes the page honestly as a design concept.

## Re-skinning for another clinic
All copy and figures live in [`src/content/en.ts`](src/content/en.ts) and [`src/content/ar.ts`](src/content/ar.ts) (one shared type in `types.ts`), media paths in `types.ts`. Drop new clips in `public/video/` and edit those files.

## Run
```bash
npm install
npm run dev
```

Stock footage: Pexels and Pixabay (free licenses), colour-graded and re-encoded.

# Lumen Eye Institute: cinematic landing page concept

A scroll-driven, "movie trailer" landing page for a premium eye clinic. Fictional brand, stock footage and placeholder figures; built as a concept piece.

**Live:** https://lumen-eye.yousefayman.com

## What's in it
- **Hero:** a procedural WebGL iris (custom GLSL shader via React Three Fiber). Scrolling dilates the pupil and pushes the camera into it.
- **Blur scene:** full-bleed video scrubbed by scroll, lines that come into focus.
- **Treatments:** pinned horizontal scroll with per-card parallax layers and animated counters.
- **Surgeon / trust:** parallax video background, staggered reveals.
- **Booking:** Framer Motion form with animated states (demo only: nothing is sent or stored).

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis · Framer Motion · Three.js / @react-three/fiber · Vercel

## Performance choices
- Videos are lazy: no request until the section is about one screen away. WebM (VP9) + MP4 (H.264) at 1080p for desktop, a 720p MP4 for phones, poster frames for everyone. All footage on the page is ~8 MB.
- Scroll-scrubbed clips are encoded with short keyframe intervals so seeking stays smooth.
- Phones get looping video instead of scrubbing, no pinned sections, and a cheaper shader (3 noise octaves, DPR ≤ 1.25).
- `prefers-reduced-motion`: no smooth scroll, no pinning, still frames.
- No WebGL: CSS gradient fallback for the iris.

## Re-skinning for another clinic
All copy, figures and media paths live in [`src/content/site.ts`](src/content/site.ts). Drop new clips in `public/video/` and edit that file.

## Run
```bash
npm install
npm run dev
```

Stock footage: Pexels and Pixabay (free licenses), colour-graded and re-encoded.

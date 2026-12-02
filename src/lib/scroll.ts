"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

let lenisInstance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  lenisInstance = l;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { duration: 2.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Desktop-class device: wide screen and a precise pointer. Scroll-scrubbing and pinning run only here. */
export const DESKTOP_QUERY = "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Phones and touch tablets: no preloader, headline visible from the first paint. Matches the `lite:` CSS variant. */
export const LITE_QUERY = "(max-width: 767px), (pointer: coarse)";
export function isLite() {
  return typeof window !== "undefined" && window.matchMedia(LITE_QUERY).matches;
}

export { gsap, ScrollTrigger };

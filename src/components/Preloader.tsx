"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { gsap, isLite, prefersReducedMotion } from "@/lib/scroll";
import { appReady, irisReady } from "@/lib/ready";

const R = 46;
const C = 2 * Math.PI * R;

/**
 * Ink screen with a gold ring that fills while fonts load and the iris shader compiles.
 * When both are ready (or after 4 s at most) the ring opens out like a pupil and the hero starts.
 */
export function Preloader() {
  const c = useContent();
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const digits = new Intl.NumberFormat(c.locale === "ar" ? "ar-EG" : "en-US");
    const state = { p: 0 };
    const render = () => {
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - state.p / 100)));
      if (count.current) count.current.textContent = digits.format(Math.round(state.p));
    };

    if (prefersReducedMotion() || isLite()) {
      el.style.display = "none";
      appReady.resolve();
      return;
    }

    const ctx = gsap.context(() => {
      const crawl = gsap.to(state, { p: 88, duration: 2.2, ease: "power2.out", onUpdate: render });
      const fonts = document.fonts?.ready ?? Promise.resolve();
      const timeout = new Promise<void>((r) => setTimeout(r, 3000));
      Promise.race([Promise.all([fonts, irisReady.promise, new Promise((r) => setTimeout(r, 600))]), timeout]).then(() => {
        crawl.kill();
        gsap
          .timeline({ onComplete: () => void (el.style.display = "none") })
          .to(state, { p: 100, duration: 0.45, ease: "power2.inOut", onUpdate: render })
          .to("[data-pre-count]", { autoAlpha: 0, y: -10, duration: 0.35 }, ">-0.05")
          .add(() => {
            appReady.resolve();
            // Lets capture scripts wait for the real start instead of guessing.
            document.documentElement.dataset.ready = String(Math.round(performance.now()));
          }, ">-0.1")
          .to("[data-pre-ring]", { scale: 9, autoAlpha: 0, duration: 1.1, ease: "expo.in", transformOrigin: "50% 50%" }, "<")
          .to(el, { autoAlpha: 0, duration: 0.6, ease: "power1.out" }, "-=0.35");
      });
    }, el);
    return () => ctx.revert();
  }, [c.locale]);

  return (
    <div ref={root} className="fixed inset-0 z-[150] grid place-items-center bg-ink lite:hidden motion-reduce:hidden" aria-hidden>
      <div className="relative grid place-items-center">
        <svg data-pre-ring viewBox="0 0 100 100" className="h-28 w-28 -rotate-90 text-gold rtl:scale-x-[-1]">
          <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="0.8" />
          <circle ref={ring} cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
        </svg>
        <div data-pre-count className="absolute flex flex-col items-center gap-1">
          <span ref={count} className="font-display text-2xl text-ivory tabular-nums">
            0
          </span>
        </div>
        <p data-pre-count className="absolute top-full mt-6 text-[10px] tracking-[0.4em] text-ivory/40 uppercase">
          {c.preloader.label}
        </p>
      </div>
    </div>
  );
}

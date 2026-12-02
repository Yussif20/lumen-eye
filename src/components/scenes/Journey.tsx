"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { DESKTOP_QUERY, gsap, prefersReducedMotion } from "@/lib/scroll";
import { SplitHeading } from "../motion";

// A slow wave across the full width; each step sits on one of its three crests.
const PATH = "M 0 120 C 120 20, 260 20, 333 90 S 560 210, 666 110 S 900 10, 1000 80";

/**
 * Three-step patient journey. On desktop the scene pins and a gold line draws through the steps,
 * lighting each one as it passes. On phones the steps stack and fade in one by one.
 */
export function Journey() {
  const c = useContent();
  const j = c.journey;
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_QUERY, () => {
      const path = el.querySelector<SVGPathElement>("[data-line]");
      if (!path) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", el);
      gsap.set(steps, { autoAlpha: 0.2, y: 24 });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "+=180%", pin: "[data-j-pin]", scrub: 0.8 },
      });
      tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);
      steps.forEach((s, i) => {
        const at = 0.12 + i * 0.32;
        tl.to(s, { autoAlpha: 1, y: 0, duration: 0.16, ease: "power2.out" }, at);
        tl.fromTo(s.querySelector("[data-dot]"), { scale: 0.4 }, { scale: 1, duration: 0.12, ease: "back.out(3)" }, at);
      });
    });
    mm.add("not all and (min-width: 768px) and (pointer: fine)", () => {
      gsap.utils.toArray<HTMLElement>("[data-step]", el).forEach((s) =>
        gsap.from(s, { autoAlpha: 0, y: 40, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 85%" } }),
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-ink" aria-label={j.eyebrow}>
      <div data-j-pin className="relative mx-auto flex max-w-7xl flex-col justify-center px-6 py-28 md:px-10 cine:h-[100svh] cine:py-0">
        <p className="mb-5 text-xs tracking-[0.35em] text-gold uppercase">{j.eyebrow}</p>
        <SplitHeading
          text={j.title}
          className="max-w-3xl font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02] font-light text-ivory rtl:leading-[1.35] rtl:font-normal"
        />

        <div className="relative mt-16 cine:mt-20">
          <svg
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 hidden h-[220px] w-full rtl:-scale-x-100 cine:block"
            aria-hidden
          >
            <path d={PATH} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" className="text-ivory" vectorEffect="non-scaling-stroke" />
            <path data-line d={PATH} fill="none" stroke="url(#jg)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <defs>
              <linearGradient id="jg" x1="0" x2="1">
                <stop offset="0" stopColor="#2f7d80" />
                <stop offset="0.5" stopColor="#c9a25c" />
                <stop offset="1" stopColor="#f1ebe0" />
              </linearGradient>
            </defs>
          </svg>

          <ol className="relative grid gap-14 border-s border-ivory/10 ps-8 cine:grid-cols-3 cine:gap-10 cine:border-0 cine:ps-0">
            {j.steps.map((s, i) => (
              <li key={s.no} data-step className={"relative " + (i === 1 ? "cine:pt-[150px]" : i === 2 ? "cine:pt-[40px]" : "cine:pt-[90px]")}>
                <span data-dot className="mb-6 block h-3 w-3 rounded-full bg-gold shadow-[0_0_24px_6px_rgba(201,162,92,0.45)] max-md:absolute max-md:-start-[calc(2rem+6.5px)] max-md:mt-1" />
                <p className="text-xs tracking-[0.3em] text-ivory/40 uppercase">
                  <span className="text-gold">{s.no}</span> · {s.meta}
                </p>
                <h3 className="mt-3 font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none text-ivory rtl:leading-snug">{s.title}</h3>
                <p className="mt-4 max-w-xs leading-relaxed text-ivory/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

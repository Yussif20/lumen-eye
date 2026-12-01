"use client";

import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToId } from "@/lib/scroll";

const IrisCanvas = dynamic(() => import("../iris/IrisCanvas"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const intro = useRef(0);
  const [gl, setGl] = useState<null | { ok: boolean; reduced: boolean; lowPower: boolean }>(null);

  useEffect(() => {
    // Detected after mount: depends on the visitor's device, not known on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGl({
      ok: hasWebGL(),
      reduced: prefersReducedMotion(),
      lowPower: window.matchMedia("(max-width: 767px), (pointer: coarse)").matches,
    });
  }, []);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const introTl = gsap.timeline({ delay: 0.15 });
      introTl
        .to(intro, { current: 1, duration: 2.6, ease: "power2.inOut" }, 0)
        .from("[data-eyebrow]", { autoAlpha: 0, y: 14, duration: 1, ease: "power3.out" }, 0.6)
        .from("[data-word]", { yPercent: 115, duration: 1.4, ease: "expo.out", stagger: 0.07 }, 0.75)
        .from("[data-hero-cta]", { autoAlpha: 0, y: 16, duration: 1, ease: "power3.out" }, 1.5)
        .from("[data-hint]", { autoAlpha: 0, duration: 1 }, 2);

      if (reduced) return;

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
        },
      });

      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } })
        .to("[data-hint]", { autoAlpha: 0, duration: 0.05 }, 0)
        .to("[data-headline]", { yPercent: -30, autoAlpha: 0, filter: "blur(10px)", duration: 0.28, ease: "none" }, 0.02)
        .to("[data-hero-cta]", { autoAlpha: 0, y: -20, duration: 0.2 }, 0.04)
        .fromTo("[data-second]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.34)
        .to("[data-second]", { autoAlpha: 0, scale: 1.08, filter: "blur(8px)", duration: 0.18, ease: "power2.in" }, 0.66)
        .to({}, { duration: 0.16 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative h-[100svh] motion-safe:h-[340svh]" aria-label="Introduction">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        {gl?.ok ? (
          <IrisCanvas progress={progress} intro={intro} frozen={gl.reduced} lowPower={gl.lowPower} />
        ) : (
          <div className="iris-fallback absolute inset-0" aria-hidden />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent max-md:bg-gradient-to-t max-md:from-ink max-md:via-ink/40" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-[14svh] md:justify-center md:px-10 md:pb-0">
          <div data-headline className="max-w-2xl will-change-transform">
            <p data-eyebrow className="mb-6 text-xs uppercase tracking-[0.35em] text-gold/90">
              {site.hero.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(3rem,7.4vw,7rem)] leading-[0.95] font-light text-ivory">
              {site.hero.lines.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  {line.split(" ").map((w, i) => (
                    <span key={i} data-word className="inline-block pr-[0.22em] will-change-transform">
                      {w === "seen." ? <em className="text-gold not-italic">{w}</em> : w}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>
          <div data-hero-cta className="pointer-events-auto mt-10 flex items-center gap-6">
            <button type="button" onClick={() => scrollToId("book")} className="btn-gold">
              {site.cta.label}
            </button>
            <span className="hidden text-sm text-ivory/60 sm:inline">30 min · scan included</span>
          </div>
        </div>

        <p
          data-second
          className="invisible absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 text-center font-display text-[clamp(2rem,4.6vw,4.2rem)] leading-tight font-light text-ivory"
        >
          {site.hero.second.split(". ").map((s, i, arr) => (
            <span key={i} className="block">
              {i === arr.length - 1 ? <span className="text-gold">{s}</span> : `${s}.`}
            </span>
          ))}
        </p>

        <div data-hint className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-ivory/50 md:flex">
          {site.hero.scrollHint}
          <span className="scroll-line" />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { gsap, scrollToId } from "@/lib/scroll";

export function Header() {
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-header] > *", { autoAlpha: 0, y: -12, duration: 1, stagger: 0.1, delay: 1.2, ease: "power3.out" });
      gsap.to(bar.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink/85 via-ink/40 to-transparent">
      <div ref={bar} className="h-px origin-left scale-x-0 bg-gold/80" />
      <div data-header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#" className="flex items-baseline gap-2 text-ivory" aria-label={`${site.brand.name} ${site.brand.suffix}, top of page`}>
          <span className="font-display text-2xl tracking-[0.18em] uppercase">{site.brand.name}</span>
          <span className="hidden text-[11px] uppercase tracking-[0.3em] text-ivory/50 sm:inline">{site.brand.suffix}</span>
        </a>
        <button type="button" onClick={() => scrollToId("book")} className="rounded-full border border-ivory/20 bg-ink/40 px-5 py-2.5 text-sm text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold">
          <span className="hidden sm:inline">{site.cta.label}</span>
          <span className="sm:hidden">{site.cta.short}</span>
        </button>
      </div>
    </header>
  );
}

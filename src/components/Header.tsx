"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { gsap, ScrollTrigger, scrollToId } from "@/lib/scroll";
import { appReady } from "@/lib/ready";
import { Magnetic } from "./motion";

export function Header() {
  const c = useContent();
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.set("[data-header] > *", { autoAlpha: 0, y: -12 });
      appReady.promise.then(() =>
        gsap.to("[data-header] > *", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, delay: 1.1, ease: "power3.out" }),
      );
      gsap.to(bar.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
      });
      // Solid glass once the hero is behind us.
      ScrollTrigger.create({
        start: () => window.innerHeight * 2.4,
        end: "max",
        onToggle: (self) => el.toggleAttribute("data-solid", self.isActive),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const other = c.locale === "en" ? "ar" : "en";

  return (
    <header
      ref={root}
      className="group fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink/85 via-ink/40 to-transparent transition-[background-color,backdrop-filter] duration-500 data-solid:bg-ink/70 data-solid:backdrop-blur-xl"
    >
      <div ref={bar} className="h-px origin-left scale-x-0 bg-gold/80 rtl:origin-right" />
      <div data-header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 md:px-10">
        <a href={`/${c.locale}`} className="flex items-baseline gap-2 text-ivory" aria-label={`${c.brand.name} ${c.brand.suffix}`}>
          <span className="font-display text-2xl tracking-[0.18em] uppercase">{c.brand.name}</span>
          <span className="hidden text-[11px] tracking-[0.3em] text-ivory/50 uppercase sm:inline">{c.brand.suffix}</span>
        </a>
        <div className="flex items-center gap-3">
          <a
            href={`/${other}`}
            hrefLang={other}
            lang={other}
            aria-label={`${c.nav.switchLabel} · ${c.nav.switchAria}`}
            data-cursor={other === "ar" ? "ع" : "EN"}
            className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-sm text-ivory/80 transition-colors hover:border-gold hover:text-gold"
          >
            <span className={other === "ar" ? "font-[family-name:var(--font-amiri)] text-base" : "font-[family-name:var(--font-inter)] text-xs tracking-widest"}>
              {c.nav.switchLabel}
            </span>
          </a>
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => scrollToId("book")}
              data-cursor={c.cursor.book}
              className="rounded-full border border-ivory/20 bg-ink/40 px-5 py-2.5 text-sm text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
            >
              <span className="hidden sm:inline">{c.nav.book}</span>
              <span className="sm:hidden">{c.nav.bookShort}</span>
            </button>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { gsap, prefersReducedMotion, scrollToId } from "@/lib/scroll";
import { Magnetic } from "../motion";

export function Footer() {
  const c = useContent();
  const f = c.footer;
  const ref = useRef<HTMLElement>(null);
  const other = c.locale === "en" ? "ar" : "en";

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-wordmark]",
        { yPercent: 40, scale: 0.86, autoAlpha: 0.2 },
        { yPercent: 0, scale: 1, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-ivory/10 bg-ink-2 px-6 pt-20 pb-8 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div>
          <p className="font-display text-3xl text-ivory rtl:leading-relaxed">{f.tagline}</p>
          <div className="mt-8">
            <Magnetic>
              <button type="button" onClick={() => scrollToId("book")} className="btn-gold" data-cursor={c.cursor.book}>
                {c.nav.book}
              </button>
            </Magnetic>
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-gold uppercase">{f.visitLabel}</p>
          <p className="mt-3 text-sm text-ivory/60">{f.visit}</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] text-gold uppercase">{f.hoursLabel}</p>
          <p className="mt-3 text-sm text-ivory/60">{f.hours}</p>
        </div>
        <div className="flex items-start">
          <a href={`/${other}`} hrefLang={other} lang={other} className="text-sm text-ivory/60 underline-offset-4 hover:text-gold hover:underline">
            {other === "ar" ? "العربية" : "English"}
          </a>
        </div>
      </div>

      {/* Drawn from a data attribute via CSS so it stays purely decorative. */}
      <p
        data-wordmark
        data-text={c.brand.name}
        aria-hidden
        className="wordmark pointer-events-none mt-16 origin-bottom text-center font-display leading-[0.8] text-ivory/[0.07] select-none text-[clamp(6rem,26vw,24rem)] tracking-[0.04em] uppercase rtl:leading-[1.1]"
      />

      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/60 md:flex-row">
        <p>{f.note}</p>
        <a href={f.credit.href} className="text-ivory/60 underline-offset-4 hover:text-gold hover:underline">
          {f.credit.label}
        </a>
      </div>
    </footer>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { gsap } from "@/lib/scroll";
import { ScrollVideo } from "../ScrollVideo";

const t = site.trust;

export function Trust() {
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-trust-bg]",
        { yPercent: -12, scale: 1.15 },
        { yPercent: 12, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.utils.toArray<HTMLElement>("[data-reveal]", el).forEach((n) =>
        gsap.from(n, {
          autoAlpha: 0,
          y: 50,
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: n, start: "top 85%" },
        }),
      );
      gsap.from("[data-tech]", {
        autoAlpha: 0,
        y: 16,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-tech-row]", start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-ink py-32 md:py-48" aria-label="Your surgeon">
      <div data-trust-bg className="pointer-events-none absolute inset-0 opacity-90">
        <ScrollVideo src={t.video} mode="loop" className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink/25 to-ink" />

      <div className="relative mx-auto grid max-w-7xl gap-20 px-6 md:grid-cols-[1.1fr_1fr] md:px-10">
        <div>
          <p data-reveal className="mb-5 text-xs uppercase tracking-[0.35em] text-gold">
            {t.eyebrow}
          </p>
          <h2 data-reveal className="font-display text-[clamp(2.6rem,5.6vw,5.2rem)] leading-none font-light text-ivory">
            {t.name}
          </h2>
          <p data-reveal className="mt-3 text-ivory/60">
            {t.role}
          </p>
          <p data-reveal className="mt-10 max-w-xl text-lg leading-relaxed text-ivory/80">
            {t.bio}
          </p>
          <ul data-reveal className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/60">
            {t.creds.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-gold" />
                {c}
              </li>
            ))}
          </ul>
          <div data-tech-row className="mt-14 flex flex-wrap gap-3">
            {t.tech.map((x) => (
              <span key={x} data-tech className="rounded-full border border-ivory/15 bg-ivory/5 px-4 py-2 text-sm text-ivory/80 backdrop-blur">
                {x}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-end gap-10">
          {t.quotes.map((q) => (
            <figure key={q.who} data-reveal className="border-l border-gold/40 pl-6">
              <blockquote className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-snug text-ivory italic">
                “{q.text}”
              </blockquote>
              <figcaption className="mt-4 text-xs uppercase tracking-[0.25em] text-ivory/50">{q.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

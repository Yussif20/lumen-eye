"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { videos } from "@/content";
import { gsap, prefersReducedMotion } from "@/lib/scroll";
import { ScrollVideo } from "../ScrollVideo";
import { Reveal, SplitHeading } from "../motion";

export function Trust() {
  const c = useContent();
  const t = c.trust;
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-trust-bg]",
        { yPercent: -12, scale: 1.15 },
        { yPercent: 12, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.from("[data-tech]", {
        autoAlpha: 0,
        y: 16,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-tech-row]", start: "top 88%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-ink py-32 md:py-48" aria-label={t.eyebrow}>
      <div data-trust-bg className="pointer-events-none absolute inset-0 opacity-90 rtl:-scale-x-100">
        <ScrollVideo src={videos.rays} mode="loop" className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink/25 to-ink" />

      <div className="relative mx-auto grid max-w-7xl gap-20 px-6 md:grid-cols-[1.1fr_1fr] md:px-10">
        <div>
          <Reveal>
            <p className="mb-5 text-xs tracking-[0.35em] text-gold uppercase">{t.eyebrow}</p>
          </Reveal>
          <SplitHeading
            as="h2"
            text={t.name}
            className="font-display text-[clamp(2.6rem,5.6vw,5.2rem)] leading-none font-light text-ivory rtl:leading-[1.3] rtl:font-normal"
          />
          <Reveal delay={0.1}>
            <p className="mt-3 text-ivory/60">{t.role}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-ivory/80 rtl:leading-loose">{t.bio}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/60">
              {t.creds.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <div data-tech-row className="mt-14 flex flex-wrap gap-3">
            {t.tech.map((x) => (
              <span key={x} data-tech className="rounded-full border border-ivory/15 bg-ivory/5 px-4 py-2 text-sm text-ivory/80 backdrop-blur">
                {x}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-end gap-10">
          {t.quotes.map((q, i) => (
            <Reveal key={q.who} delay={i * 0.12}>
              <figure className="border-s border-gold/40 ps-6">
                <blockquote className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-snug text-ivory italic rtl:leading-relaxed rtl:not-italic">
                  {c.locale === "ar" ? `«${q.text}»` : `“${q.text}”`}
                </blockquote>
                <figcaption className="mt-4 text-xs tracking-[0.25em] text-ivory/50 uppercase">{q.who}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { videos } from "@/content";
import { DESKTOP_QUERY, gsap, scrollToId } from "@/lib/scroll";
import { ScrollVideo } from "../ScrollVideo";
import { SplitHeading } from "../motion";

/** Each card gets a different abstract optic so the row reads as four distinct procedures. */
function Optic({ variant }: { variant: number }) {
  return (
    <div className="optic" data-variant={variant} aria-hidden>
      <span data-depth="0.2" />
      <span data-depth="0.5" />
      <span data-depth="0.9" />
    </div>
  );
}

export function Treatments() {
  const c = useContent();
  const t = c.treatments;
  const rtl = c.dir === "rtl";
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    const tr = track.current;
    if (!el || !tr) return;
    const digits = (dec: number) =>
      new Intl.NumberFormat(rtl ? "ar-EG" : "en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-count]", el).forEach((n) => {
        const end = Number(n.dataset.count);
        const fmt = digits(Number(n.dataset.decimals ?? 0));
        n.textContent = fmt.format(0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 85%", once: true },
          onUpdate: () => {
            n.textContent = fmt.format(obj.v);
          },
        });
      });
      gsap.from("[data-tr-stat]", {
        autoAlpha: 0,
        y: 30,
        stagger: 0.12,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: "[data-tr-stats]", start: "top 85%" },
      });
    }, el);

    const mm = gsap.matchMedia();
    mm.add(DESKTOP_QUERY, () => {
      const dir = rtl ? 1 : -1;
      const distance = () => tr.scrollWidth - window.innerWidth;
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", tr);
      const layers = cards.map((card) => Array.from(card.querySelectorAll<HTMLElement>("[data-depth]")));
      // Parallax from each card's distance to the screen centre, so it works in both directions.
      const parallax = () => {
        cards.forEach((card, i) => {
          const r = card.getBoundingClientRect();
          const off = (r.left + r.width / 2) / window.innerWidth - 0.5;
          layers[i].forEach((layer) => gsap.set(layer, { xPercent: -off * 70 * Number(layer.dataset.depth) }));
        });
      };
      gsap.to(tr, {
        x: () => dir * distance(),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-tr-pin]",
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: parallax,
          onRefresh: parallax,
        },
      });
    });
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [rtl]);

  return (
    <section ref={section} id="treatments" className="relative bg-ink" aria-label={t.eyebrow}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
        <ScrollVideo src={videos.laser} mode="loop" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-16 md:px-10">
        <p className="mb-5 text-xs tracking-[0.35em] text-gold uppercase">{t.eyebrow}</p>
        <SplitHeading
          text={t.title}
          className="max-w-3xl font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02] font-light text-ivory rtl:leading-[1.35] rtl:font-normal"
        />
        <dl data-tr-stats className="mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-ivory/15 pt-8">
          {t.stats.map((s) => (
            <div key={s.label} data-tr-stat>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[clamp(1.6rem,4vw,3.4rem)] leading-none text-ivory">
                <span dir="ltr" className="inline-block">
                  <span data-count={s.value} data-decimals={s.decimals ?? 0} className="tabular-nums">
                    {s.value}
                  </span>
                  <span className="text-gold">{s.suffix}</span>
                </span>
              </dd>
              <dd className="mt-2 text-xs tracking-[0.2em] text-ivory/55 uppercase">{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[11px] text-ivory/55">{t.statsNote}</p>
      </div>

      <div data-tr-pin className="relative cine:flex cine:h-[100svh] cine:items-center cine:overflow-hidden">
        <div
          ref={track}
          className="flex flex-col gap-6 px-6 pb-24 will-change-transform cine:w-max cine:flex-row cine:gap-8 cine:pe-[20vw] cine:ps-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] cine:pb-0"
        >
          {t.items.map((it, i) => (
            <article
              key={it.no}
              data-card
              data-cursor={c.cursor.scroll}
              className="group relative flex min-h-[26rem] shrink-0 flex-col justify-end overflow-hidden rounded-[2rem] border border-ivory/10 bg-ink-2/80 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-gold/30 cine:h-[72svh] cine:w-[min(34rem,40vw)]"
            >
              <Optic variant={i} />
              <span className="absolute start-8 top-7 font-display text-7xl text-ivory/10">{it.no}</span>
              <div className="relative">
                <h3 className="font-display text-4xl text-ivory rtl:text-[2.4rem] rtl:leading-snug">{it.name}</h3>
                <p className="mt-3 max-w-sm text-ivory/70">{it.line}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {it.facts.map((f) => (
                    <li key={f} className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold/90">
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => scrollToId("book")}
                  data-cursor={c.cursor.book}
                  className="mt-8 text-sm text-ivory/80 underline-offset-8 transition-colors hover:text-gold hover:underline"
                >
                  {t.cardCta} <span className="inline-block rtl:-scale-x-100">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

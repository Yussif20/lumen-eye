"use client";

import { useLayoutEffect, useRef } from "react";
import { site } from "@/content/site";
import { DESKTOP_QUERY, gsap, scrollToId } from "@/lib/scroll";
import { ScrollVideo } from "../ScrollVideo";

const t = site.treatments;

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
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    const tr = track.current;
    if (!el || !tr) return;
    const ctx = gsap.context(() => {
      // Counters run on every device.
      gsap.utils.toArray<HTMLElement>("[data-count]", el).forEach((n) => {
        const end = Number(n.dataset.count);
        const dec = Number(n.dataset.decimals ?? 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 85%", once: true },
          onUpdate: () => {
            n.textContent = obj.v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
          },
        });
      });

      gsap.from("[data-tr-head] > *", {
        autoAlpha: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    }, el);

    const mm = gsap.matchMedia();
    mm.add(DESKTOP_QUERY, () => {
      const distance = () => tr.scrollWidth - window.innerWidth;
      const move = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: "[data-tr-pin]",
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      // Parallax inside each card, tied to the horizontal movement.
      gsap.utils.toArray<HTMLElement>("[data-card]", tr).forEach((card) => {
        card.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer) => {
          const d = Number(layer.dataset.depth);
          gsap.fromTo(
            layer,
            { xPercent: 30 * d },
            {
              xPercent: -30 * d,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true },
            },
          );
        });
      });
    });
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={section} id="treatments" className="relative bg-ink" aria-label="Treatments">
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
        <ScrollVideo src={t.video} mode="loop" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>

      <div data-tr-head className="relative mx-auto max-w-7xl px-6 pt-32 pb-16 md:px-10">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-gold">{t.eyebrow}</p>
        <h2 className="max-w-3xl font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02] font-light text-ivory">{t.title}</h2>
        <dl className="mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-ivory/15 pt-8">
          {t.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-none text-ivory">
                <span data-count={s.value} data-decimals={"decimals" in s ? s.decimals : 0}>
                  0
                </span>
                <span className="text-gold">{s.suffix}</span>
              </dd>
              <dd className="mt-2 text-xs uppercase tracking-[0.2em] text-ivory/55">{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[11px] text-ivory/35">{t.statsNote}</p>
      </div>

      <div data-tr-pin className="relative cine:flex cine:h-[100svh] cine:items-center cine:overflow-hidden">
        <div ref={track} className="flex flex-col gap-6 px-6 pb-24 will-change-transform cine:flex-row cine:gap-8 cine:pb-0 cine:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] cine:pr-[20vw]">
          {t.items.map((it, i) => (
            <article
              key={it.no}
              data-card
              className="group relative flex shrink-0 flex-col justify-end overflow-hidden rounded-[2rem] border border-ivory/10 bg-ink-2/80 p-8 backdrop-blur-sm cine:h-[72svh] cine:w-[min(34rem,40vw)] min-h-[26rem]"
            >
              <Optic variant={i} />
              <span className="absolute top-7 left-8 font-display text-7xl text-ivory/10">{it.no}</span>
              <div className="relative">
                <h3 className="font-display text-4xl text-ivory">{it.name}</h3>
                <p className="mt-3 max-w-sm text-ivory/70">{it.line}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {it.facts.map((f) => (
                    <li key={f} className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold/90">
                      {f}
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => scrollToId("book")} className="mt-8 text-sm text-ivory/80 underline-offset-8 transition hover:text-gold hover:underline">
                  Is this right for me? →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

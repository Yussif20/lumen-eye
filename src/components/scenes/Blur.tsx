"use client";

import { useLayoutEffect, useRef } from "react";
import { useContent } from "@/content/ContentProvider";
import { videos } from "@/content";
import { DESKTOP_QUERY, gsap } from "@/lib/scroll";
import { ScrollVideo } from "../ScrollVideo";

/** Scene 2: vision loss is gradual. Footage scrubs with scroll; each line comes into focus. */
export function Blur() {
  const c = useContent();
  const rtl = c.dir === "rtl";
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(DESKTOP_QUERY, () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 85%", end: "bottom bottom", scrub: 0.8 },
      });
      tl.fromTo("[data-blur-video]", { scale: 1.18, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.3, ease: "power1.out" }, 0);
      gsap.utils.toArray<HTMLElement>("[data-blur-line]", el).forEach((line, i) => {
        const at = 0.2 + i * 0.17;
        tl.fromTo(
          line,
          { autoAlpha: 0, filter: "blur(18px)", y: 30 },
          { autoAlpha: 1, filter: "blur(0px)", y: 0, duration: 0.07, ease: "power1.out" },
          at,
        ).to(line, { autoAlpha: 0, filter: "blur(10px)", y: -20, duration: 0.05 }, at + 0.13);
      });
      tl.fromTo(
        "[data-blur-payoff]",
        // Arabic must not be letter-spaced (it breaks the joins), so it scales in instead.
        rtl ? { autoAlpha: 0, scale: 1.15, filter: "blur(14px)" } : { autoAlpha: 0, letterSpacing: "0.3em", filter: "blur(14px)" },
        rtl
          ? { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.16, ease: "power2.out" }
          : { autoAlpha: 1, letterSpacing: "0em", filter: "blur(0px)", duration: 0.16, ease: "power2.out" },
        0.74,
      );
      tl.to("[data-blur-video]", { autoAlpha: 0.25, duration: 0.12 }, 0.8).to({}, { duration: 0.1 });
    });
    return () => mm.revert();
  }, [rtl]);

  return (
    <section ref={section} className="relative bg-ink cine:h-[400svh]" aria-label={c.blur.payoff}>
      <div className="relative min-h-[100svh] overflow-hidden cine:sticky cine:top-0 cine:h-[100svh]">
        <div data-blur-video className="absolute inset-0">
          <ScrollVideo src={videos.bokeh} mode="scrub" trigger={section} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--color-ink)_100%)]" />
        </div>
        <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 py-24 text-center cine:block cine:py-0">
          {c.blur.lines.map((l) => (
            <p
              key={l}
              data-blur-line
              className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-tight font-light text-ivory rtl:leading-[1.5] rtl:font-normal cine:absolute cine:inset-x-0 cine:top-1/2 cine:-translate-y-1/2 cine:opacity-0"
            >
              {l}
            </p>
          ))}
          <p
            data-blur-payoff
            className="font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-none text-gold italic rtl:leading-[1.4] rtl:not-italic cine:absolute cine:inset-x-0 cine:top-1/2 cine:-translate-y-1/2 cine:opacity-0"
          >
            {c.blur.payoff}
          </p>
        </div>
      </div>
    </section>
  );
}

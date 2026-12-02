"use client";

import dynamic from "next/dynamic";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useContent } from "@/content/ContentProvider";
import { gsap, ScrollTrigger, isLite, prefersReducedMotion, scrollToId } from "@/lib/scroll";
import { appReady, irisReady } from "@/lib/ready";
import { Magnetic } from "../motion";

const IrisCanvas = dynamic(() => import("../iris/IrisCanvas"), { ssr: false });

/** True only for hardware WebGL: software renderers (no GPU) would freeze the page on this shader. */
function hasFastWebGL() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export function Hero() {
  const c = useContent();
  const h = c.hero;
  const rtl = c.dir === "rtl";
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const intro = useRef(0);
  const open = useRef(0);
  const [gl, setGl] = useState<null | { ok: boolean; reduced: boolean; lowPower: boolean }>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const ok = hasFastWebGL();
    // Detected after mount: depends on the visitor's device, not known on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGl({ ok, reduced: prefersReducedMotion(), lowPower: window.matchMedia("(max-width: 767px), (pointer: coarse)").matches });
    if (!ok) irisReady.resolve();
    // Mount the canvas when the browser is idle, so the page is interactive first.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    idle(() => setIdle(true), { timeout: 1200 });
    // Stop drawing the shader once the hero has scrolled away.
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) {
        intro.current = 1;
        open.current = 1;
        return;
      }
      const lite = isLite();
      const introTl = gsap.timeline({ paused: true });
      introTl
        .to(intro, { current: 1, duration: 1.6, ease: "power2.out" }, 0)
        .to(open, { current: 1, duration: 1.5, ease: "expo.inOut" }, 0.35);
      if (!lite) {
        // Desktop: everything starts hidden and the preloader hands over to this timeline.
        // Phones keep the headline visible from the first paint (it is the LCP element).
        gsap.set("[data-eyebrow], [data-hero-cta], [data-hint]", { autoAlpha: 0 });
        gsap.set("[data-word]", { yPercent: 115 });
        introTl
          .to("[data-eyebrow]", { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" }, 0.7)
          .to("[data-word]", { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.07 }, 0.8)
          .fromTo("[data-hero-cta]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" }, 1.5)
          .to("[data-hint]", { autoAlpha: 1, duration: 1 }, 2);
      }
      appReady.promise.then(() => introTl.play());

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
        .to("[data-hint-wrap]", { autoAlpha: 0, duration: 0.05 }, 0)
        .to("[data-headline]", { yPercent: -30, autoAlpha: 0, filter: "blur(10px)", duration: 0.28, ease: "none" }, 0.02)
        .to("[data-cta-wrap]", { autoAlpha: 0, y: -20, duration: 0.2 }, 0.04)
        .fromTo("[data-second]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.34)
        .to("[data-second]", { autoAlpha: 0, scale: 1.08, filter: "blur(8px)", duration: 0.18, ease: "power2.in" }, 0.62)
        .to({}, { duration: 0.2 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative h-[100svh] motion-safe:h-[340svh]" aria-label={h.lines.join(" ")}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        {gl?.ok && idle ? (
          <IrisCanvas
            progress={progress}
            intro={intro}
            open={open}
            frozen={gl.reduced}
            lowPower={gl.lowPower}
            rtl={rtl}
            active={onScreen}
            onReady={irisReady.resolve}
          />
        ) : gl && !gl.ok ? (
          <div className="iris-fallback absolute inset-0" aria-hidden />
        ) : null}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent max-md:bg-gradient-to-t max-md:from-ink max-md:via-ink/40 rtl:bg-gradient-to-l rtl:max-md:bg-gradient-to-t" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-[14svh] md:justify-center md:px-10 md:pb-0">
          <div data-headline className="max-w-2xl will-change-transform">
            <p data-eyebrow className="mb-6 text-xs tracking-[0.35em] text-gold/90 uppercase">
              {h.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(3rem,7.4vw,7rem)] leading-[0.95] font-light text-ivory rtl:text-[clamp(2.8rem,6.6vw,6.2rem)] rtl:leading-[1.25] rtl:font-normal">
              {h.lines.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  {line.split(" ").map((w, i) => (
                    <span key={i} data-word className="inline-block pe-[0.22em] will-change-transform">
                      {w === h.accent ? <em className="text-gold not-italic">{w}</em> : w}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>
          {/* Outer wrapper fades on scroll, inner one on the intro, so the two never fight. */}
          <div data-cta-wrap>
          <div data-hero-cta className="pointer-events-auto mt-10 flex items-center gap-6">
            <Magnetic>
              <button type="button" onClick={() => scrollToId("book")} className="btn-gold" data-cursor={c.cursor.book}>
                {c.nav.book}
              </button>
            </Magnetic>
            <span className="hidden text-sm text-ivory/60 sm:inline">{h.ctaNote}</span>
          </div>
          </div>
        </div>

        <p
          data-second
          className="invisible absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 text-center font-display text-[clamp(2rem,4.6vw,4.2rem)] leading-tight font-light text-ivory rtl:leading-[1.5] rtl:font-normal"
        >
          <span className="block">{h.second[0]}</span>
          <span className="block text-gold">{h.second[1]}</span>
        </p>

        <div data-hint-wrap>
        <div
          data-hint
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[11px] tracking-[0.3em] text-ivory/50 uppercase md:flex"
        >
          {h.scrollHint}
          <span className="scroll-line" />
        </div>
        </div>
      </div>
    </section>
  );
}

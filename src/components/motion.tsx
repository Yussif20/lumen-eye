"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { DESKTOP_QUERY, gsap, prefersReducedMotion } from "@/lib/scroll";

/**
 * Heading split into words, each rising out of its own mask when scrolled into view.
 * Splits on spaces only, so Arabic letters keep joining.
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  accent,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  /** A word to colour gold. */
  accent?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-w]", {
        yPercent: 110,
        rotate: 2,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <span data-w className={`inline-block pe-[0.25em] will-change-transform ${w === accent ? "text-gold" : ""}`}>
              {w}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

/** Fades children up when they enter the viewport (GSAP, so it never stalls in background tabs). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(el, { autoAlpha: 0, y, duration: 1.3, delay, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    return () => ctx.revert();
  }, [delay, y]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Pulls its child a little toward the pointer on hover (desktop only). */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia(DESKTOP_QUERY).matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return (
    <span ref={ref} className="inline-block will-change-transform">
      {children}
    </span>
  );
}

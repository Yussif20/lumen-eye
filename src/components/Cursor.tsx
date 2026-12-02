"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/scroll";

/**
 * Desktop-only follower: a small gold ring that eases after the pointer and grows into a labelled
 * disc over anything with data-cursor="Label". The system cursor stays visible.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const el = dot.current;
    if (!el) return;
    setOn(true);
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    let current = "";
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const t = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      const next = t?.dataset.cursor ?? "";
      if (next !== current) {
        current = next;
        setLabel(next);
        gsap.to(el, { "--s": next ? 1 : 0, duration: 0.4, ease: "power3.out" });
      }
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { autoAlpha: 1, duration: 0.2 });
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    document.documentElement.addEventListener("pointerenter", enter);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.removeEventListener("pointerenter", enter);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className={`cursor-ring pointer-events-none fixed top-0 left-0 z-[120] ${on ? "" : "hidden"}`}
      style={{ ["--s" as string]: 0 }}
    >
      <span className="cursor-label">{label}</span>
    </div>
  );
}

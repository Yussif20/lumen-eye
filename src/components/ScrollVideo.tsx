"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoSource } from "@/content/site";
import { DESKTOP_QUERY, ScrollTrigger } from "@/lib/scroll";

type Props = {
  src: VideoSource;
  /** "scrub": playhead follows scroll on desktop. "loop": plays muted while on screen. */
  mode: "scrub" | "loop";
  /** Element whose scroll range drives the scrub (defaults to the video's parent). */
  trigger?: React.RefObject<HTMLElement | null>;
  className?: string;
};

/**
 * Lazy video: nothing is downloaded until the block is within ~1 screen of the viewport.
 * Desktop gets WebM/MP4 1080p; phones get a 720p MP4 that just loops (no scroll scrubbing),
 * and reduced-motion visitors get the poster frame only.
 */
export function ScrollVideo({ src, mode, trigger, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [variant, setVariant] = useState<"desktop" | "mobile" | "still">("desktop");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVariant(reduced ? "still" : desktop ? "desktop" : "mobile");
  }, []);

  // <source> children are added late, so the element has to be told to pick them up.
  useEffect(() => {
    if (load) ref.current?.load();
  }, [load, variant]);

  useEffect(() => {
    const v = ref.current;
    if (!v || variant === "still") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setLoad(true);
          if (load && (mode === "loop" || variant === "mobile")) {
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
          }
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [variant, mode, load]);

  // Scrub: map scroll progress to currentTime, eased toward the target each frame.
  useEffect(() => {
    const v = ref.current;
    if (!v || !load || mode !== "scrub" || variant !== "desktop") return;
    if (!window.matchMedia(DESKTOP_QUERY).matches) return;
    const el = trigger?.current ?? v.parentElement;
    if (!el) return;
    v.pause();
    let target = 0;
    let raf = 0;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        if (v.duration) target = self.progress * (v.duration - 0.05);
      },
    });
    const step = () => {
      if (v.readyState >= 2) {
        const d = target - v.currentTime;
        if (Math.abs(d) > 0.01) v.currentTime += d * 0.18;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      st.kill();
      cancelAnimationFrame(raf);
    };
  }, [load, mode, variant, trigger]);

  return (
    <video
      ref={ref}
      className={className}
      poster={src.poster}
      muted
      playsInline
      loop={mode === "loop" || variant === "mobile"}
      preload="none"
      aria-hidden
    >
      {load && variant === "desktop" && <source src={src.webm} type="video/webm" />}
      {load && variant === "desktop" && <source src={src.mp4} type="video/mp4" />}
      {load && variant === "mobile" && <source src={src.mobileMp4} type="video/mp4" />}
    </video>
  );
}

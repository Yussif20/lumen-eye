"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent } from "@/content/ContentProvider";
import { Reveal, SplitHeading } from "../motion";

const ease = [0.16, 1, 0.3, 1] as const;

export function Faq() {
  const c = useContent();
  const f = c.faq;
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section className="relative bg-ink py-32 md:py-40" aria-label={f.eyebrow}>
      <div className="mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-[0.9fr_1.1fr] md:px-10">
        <div>
          <p className="mb-5 text-xs tracking-[0.35em] text-gold uppercase">{f.eyebrow}</p>
          <SplitHeading
            text={f.title}
            className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] font-light text-ivory rtl:leading-[1.35] rtl:font-normal md:sticky md:top-32"
          />
        </div>
        <ul className="border-t border-ivory/10">
          {f.items.map((it, i) => {
            const isOpen = open === i;
            const id = `${base}-${i}`;
            return (
              <Reveal as="li" key={it.q} delay={i * 0.06} y={24} className="border-b border-ivory/10">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      data-cursor={c.cursor.open}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-start text-lg text-ivory transition-colors hover:text-gold md:text-xl"
                    >
                      {it.q}
                      <span className="relative h-4 w-4 shrink-0" aria-hidden>
                        <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
                        <motion.span
                          className="absolute top-0 left-1/2 h-4 w-px bg-current"
                          animate={{ scaleY: isOpen ? 0 : 1 }}
                          transition={{ duration: 0.4, ease }}
                        />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={id}
                        role="region"
                        key="a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-7 leading-relaxed text-ivory/65 rtl:leading-loose">{it.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

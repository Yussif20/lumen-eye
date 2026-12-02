"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useContent } from "@/content/ContentProvider";
import { Magnetic, Reveal, SplitHeading } from "../motion";

const ease = [0.16, 1, 0.3, 1] as const;

export function BookCta() {
  const c = useContent();
  const b = c.book;
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [time, setTime] = useState(0);

  // Demo only: nothing is sent or stored.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setTimeout(() => setState("done"), 1100);
  }

  return (
    <section id="book" className="relative overflow-hidden bg-ink-2 py-32 md:py-44" aria-label={c.nav.book}>
      <div className="pointer-events-none absolute -top-1/2 left-1/2 h-[120vh] w-[120vh] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,92,0.16),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:px-10">
        <div>
          <Reveal>
            <p className="mb-5 text-xs tracking-[0.35em] text-gold uppercase">{b.eyebrow}</p>
          </Reveal>
          <SplitHeading
            text={b.title}
            className="font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.02] font-light text-ivory rtl:leading-[1.35] rtl:font-normal"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ivory/70 rtl:leading-loose">{b.text}</p>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={60} className="relative rounded-[2rem] border border-ivory/10 bg-ink/70 p-8 backdrop-blur md:p-10">
          <AnimatePresence mode="wait">
            {state !== "done" ? (
              <motion.form
                key="form"
                onSubmit={submit}
                exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
                transition={{ duration: 0.5 }}
                className="grid gap-6"
              >
                <Field label={b.fields.name}>
                  <input required name="name" autoComplete="name" className="field" placeholder={b.fields.namePh} />
                </Field>
                <Field label={b.fields.phone}>
                  <input required name="phone" type="tel" dir="ltr" autoComplete="tel" className="field rtl:text-end" placeholder={b.fields.phonePh} />
                </Field>
                <Field label={b.fields.interest}>
                  <select name="treatment" className="field" defaultValue={b.treatments[0]}>
                    {b.treatments.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </Field>
                <fieldset>
                  <legend className="mb-3 text-xs tracking-[0.2em] text-ivory/50 uppercase">{b.fields.time}</legend>
                  <div className="flex gap-2">
                    {b.times.map((x, i) => (
                      <button
                        key={x}
                        type="button"
                        onClick={() => setTime(i)}
                        aria-pressed={time === i}
                        className="relative flex-1 rounded-full border border-ivory/15 px-3 py-2.5 text-sm text-ivory/80 transition-colors hover:border-gold/50"
                      >
                        {time === i && (
                          <motion.span
                            layoutId="time-pill"
                            className="absolute inset-0 rounded-full bg-gold"
                            transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className={`relative ${time === i ? "text-ink" : ""}`}>{x}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <Magnetic strength={0.12}>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    disabled={state === "sending"}
                    data-cursor={c.cursor.book}
                    className="btn-gold mt-2 w-full justify-center"
                  >
                    {state === "sending" ? (
                      <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                        {b.sending}
                      </motion.span>
                    ) : (
                      b.submit
                    )}
                  </motion.button>
                </Magnetic>
                <p className="text-center text-xs text-ivory/40">{b.note}</p>
              </motion.form>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease }}
                className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                role="status"
              >
                <svg viewBox="0 0 52 52" className="h-20 w-20 text-gold" aria-hidden>
                  <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease }} />
                  <motion.path
                    d="M15 27 l7 7 l15 -16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.6, ease }}
                  />
                </svg>
                <p className="mt-8 max-w-xs font-display text-3xl text-ivory">{b.doneTitle}</p>
                <p className="mt-3 max-w-xs text-ivory/60">{b.success}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs tracking-[0.2em] text-ivory/50 uppercase">{label}</span>
      {children}
    </label>
  );
}

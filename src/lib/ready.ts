"use client";

// One-shot signals shared by the preloader and the hero.
function deferred() {
  let resolve!: () => void;
  let done = false;
  const promise = new Promise<void>((r) => {
    resolve = () => {
      if (!done) {
        done = true;
        r();
      }
    };
  });
  return { promise, resolve };
}

/** Shader compiled and first frame drawn (or no WebGL at all). */
export const irisReady = deferred();
/** Preloader finished: intro animations may start. */
export const appReady = deferred();

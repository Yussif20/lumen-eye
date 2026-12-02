export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export type VideoSource = {
  webm: string;
  mp4: string;
  mobileMp4: string;
  poster: string;
};

// Footage is shared by both languages.
export const videos = {
  bokeh: { webm: "/video/bokeh-1080.webm", mp4: "/video/bokeh-1080.mp4", mobileMp4: "/video/bokeh-720.mp4", poster: "/video/bokeh-poster.jpg" },
  laser: { webm: "/video/laser-1080.webm", mp4: "/video/laser-1080.mp4", mobileMp4: "/video/laser-720.mp4", poster: "/video/laser-poster.jpg" },
  rays: { webm: "/video/rays-1080.webm", mp4: "/video/rays-1080.mp4", mobileMp4: "/video/rays-720.mp4", poster: "/video/rays-poster.jpg" },
} satisfies Record<string, VideoSource>;

export type SiteContent = {
  locale: Locale;
  dir: "ltr" | "rtl";
  meta: { title: string; description: string; ogLine: string };
  brand: { name: string; suffix: string };
  nav: { book: string; bookShort: string; switchLabel: string; switchAria: string; skip: string };
  preloader: { label: string };
  cursor: { book: string; scroll: string; open: string };
  hero: { eyebrow: string; lines: string[]; accent: string; second: [string, string]; scrollHint: string; ctaNote: string };
  blur: { lines: string[]; payoff: string };
  treatments: {
    eyebrow: string;
    title: string;
    items: { no: string; name: string; line: string; facts: string[] }[];
    stats: { value: number; suffix: string; label: string; decimals?: number }[];
    statsNote: string;
    cardCta: string;
  };
  journey: { eyebrow: string; title: string; steps: { no: string; title: string; text: string; meta: string }[] };
  trust: {
    eyebrow: string;
    name: string;
    role: string;
    bio: string;
    creds: string[];
    tech: string[];
    quotes: { text: string; who: string }[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  book: {
    eyebrow: string;
    title: string;
    text: string;
    fields: { name: string; namePh: string; phone: string; phonePh: string; interest: string; time: string };
    treatments: string[];
    times: string[];
    submit: string;
    sending: string;
    doneTitle: string;
    success: string;
    note: string;
  };
  footer: {
    tagline: string;
    visitLabel: string;
    visit: string;
    hoursLabel: string;
    hours: string;
    note: string;
    credit: { label: string; href: string };
  };
};

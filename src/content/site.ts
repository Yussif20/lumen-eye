// Every word, number and media path on the page lives here.
// A new clinic = a new copy of this file (and its own clips in /public/video).

export type VideoSource = {
  webm: string;
  mp4: string;
  mobileMp4: string;
  poster: string;
};

export const site = {
  brand: {
    name: "Lumen",
    suffix: "Eye Institute",
    city: "Concept clinic",
  },
  cta: {
    label: "Book a consultation",
    short: "Book a visit",
  },
  hero: {
    eyebrow: "Laser · Lens · Cataract surgery",
    lines: ["See the world", "as it was meant", "to be seen."],
    second: "Precision measured in microns. Care measured in people.",
    scrollHint: "Scroll to look closer",
  },
  blur: {
    video: {
      webm: "/video/bokeh-1080.webm",
      mp4: "/video/bokeh-1080.mp4",
      mobileMp4: "/video/bokeh-720.mp4",
      poster: "/video/bokeh-poster.jpg",
    } satisfies VideoSource,
    lines: [
      "It rarely happens overnight.",
      "Edges soften. Night lights halo.",
      "The page drifts a little further away.",
    ],
    payoff: "Until the day you notice.",
  },
  treatments: {
    eyebrow: "Treatments",
    title: "One clinic. Every layer of the eye.",
    video: {
      webm: "/video/laser-1080.webm",
      mp4: "/video/laser-1080.mp4",
      mobileMp4: "/video/laser-720.mp4",
      poster: "/video/laser-poster.jpg",
    } satisfies VideoSource,
    items: [
      {
        no: "01",
        name: "LASIK & SMILE",
        line: "Blade-free laser correction for short sight, long sight and astigmatism.",
        facts: ["15 min per eye", "Back to work in 48 h"],
      },
      {
        no: "02",
        name: "Cataract surgery",
        line: "The clouded lens is replaced with a clear one, often sharper than before.",
        facts: ["Day surgery", "Premium multifocal lenses"],
      },
      {
        no: "03",
        name: "Lens replacement",
        line: "For readers over 45 who want to put the glasses down for good.",
        facts: ["Near, mid and far", "Lifetime lens"],
      },
      {
        no: "04",
        name: "Keratoconus care",
        line: "Corneal cross-linking that stops a thinning cornea in its tracks.",
        facts: ["Halts progression", "Single session"],
      },
    ],
    stats: [
      { value: 12000, suffix: "+", label: "procedures" },
      { value: 18, suffix: "", label: "years in practice" },
      { value: 4.9, suffix: "★", label: "patient rating", decimals: 1 },
    ],
    statsNote: "Demo figures",
  },
  trust: {
    eyebrow: "Your surgeon",
    name: "Dr. Elias Marlowe",
    role: "Consultant Ophthalmic Surgeon",
    bio: "Fellowship-trained in refractive and cataract surgery. Every patient is examined, operated on and followed up by the same surgeon, from first scan to final check.",
    creds: ["FRCOphth", "Fellowship, refractive surgery", "Member, ESCRS"],
    tech: ["Femtosecond laser", "Wavefront mapping", "OCT imaging", "Topography-guided planning"],
    video: {
      webm: "/video/rays-1080.webm",
      mp4: "/video/rays-1080.mp4",
      mobileMp4: "/video/rays-720.mp4",
      poster: "/video/rays-poster.jpg",
    } satisfies VideoSource,
    quotes: [
      { text: "I read the alarm clock the next morning without reaching for anything.", who: "M. A., LASIK" },
      { text: "Colours came back. I hadn't realised how much I'd lost.", who: "R. K., cataract" },
    ],
  },
  book: {
    eyebrow: "Your first step",
    title: "A 30-minute consultation. A clear answer.",
    text: "Full scan, a candid assessment and a written plan. If surgery isn't right for you, we'll say so.",
    treatments: ["Not sure yet", "LASIK / SMILE", "Cataract", "Lens replacement", "Keratoconus"],
    times: ["Morning", "Afternoon", "Evening"],
    success: "Thank you. We'll call you within one working day to confirm your time.",
  },
  footer: {
    note: "Concept demo. Fictional clinic, stock footage and placeholder figures.",
    credit: { label: "Designed & built by Yousef Ayman", href: "https://yousefayman.com" },
  },
} as const;

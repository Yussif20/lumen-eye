import type { SiteContent } from "./types";

export const en: SiteContent = {
  locale: "en",
  dir: "ltr",
  meta: {
    title: "Lumen Eye Institute | Cinematic landing page concept",
    description:
      "A cinematic, scroll-driven landing page concept for a premium eye clinic: WebGL iris, scroll-scrubbed video, GSAP, Lenis and Framer Motion. Designed and built by Yousef Ayman.",
    ogLine: "See the world as it was meant to be seen.",
  },
  brand: { name: "Lumen", suffix: "Eye Institute" },
  nav: { book: "Book a consultation", bookShort: "Book a visit", switchLabel: "ع", switchAria: "اقرأ الصفحة بالعربية", skip: "Skip to booking" },
  preloader: { label: "Focusing" },
  cursor: { book: "Book", scroll: "Scroll", open: "Open" },
  hero: {
    eyebrow: "Laser · Lens · Cataract surgery",
    lines: ["See the world", "as it was meant", "to be seen."],
    accent: "seen.",
    second: ["Precision measured in microns.", "Care measured in people."],
    scrollHint: "Scroll to look closer",
    ctaNote: "30 min · scan included",
  },
  blur: {
    lines: ["It rarely happens overnight.", "Edges soften. Night lights halo.", "The page drifts a little further away."],
    payoff: "Until the day you notice.",
  },
  treatments: {
    eyebrow: "Treatments",
    title: "One clinic. Every layer of the eye.",
    items: [
      { no: "01", name: "LASIK & SMILE", line: "Blade-free laser correction for short sight, long sight and astigmatism.", facts: ["15 min per eye", "Back to work in 48 h"] },
      { no: "02", name: "Cataract surgery", line: "The clouded lens is replaced with a clear one, often sharper than before.", facts: ["Day surgery", "Premium multifocal lenses"] },
      { no: "03", name: "Lens replacement", line: "For readers over 45 who want to put the glasses down for good.", facts: ["Near, mid and far", "Lifetime lens"] },
      { no: "04", name: "Keratoconus care", line: "Corneal cross-linking that stops a thinning cornea in its tracks.", facts: ["Halts progression", "Single session"] },
    ],
    stats: [
      { value: 12000, suffix: "+", label: "procedures" },
      { value: 18, suffix: "", label: "years in practice" },
      { value: 4.9, suffix: "★", label: "patient rating", decimals: 1 },
    ],
    statsNote: "Demo figures",
    cardCta: "Is this right for me?",
  },
  journey: {
    eyebrow: "Your journey",
    title: "Three visits. One clear path.",
    steps: [
      { no: "01", title: "Scan", text: "Forty minutes of measurements: corneal map, eye length, pressure and retina. Painless, no drops that blur your day.", meta: "Day 1" },
      { no: "02", title: "Plan", text: "Your surgeon walks you through the results, the options that suit your eyes, and the ones that don't.", meta: "Same day" },
      { no: "03", title: "Surgery", text: "A short, calm procedure, then a check the next morning. Most people drive again within the week.", meta: "Within 2 weeks" },
    ],
  },
  trust: {
    eyebrow: "Your surgeon",
    name: "Dr. Elias Marlowe",
    role: "Consultant Ophthalmic Surgeon",
    bio: "Fellowship-trained in refractive and cataract surgery. Every patient is examined, operated on and followed up by the same surgeon, from first scan to final check.",
    creds: ["FRCOphth", "Fellowship, refractive surgery", "Member, ESCRS"],
    tech: ["Femtosecond laser", "Wavefront mapping", "OCT imaging", "Topography-guided planning"],
    quotes: [
      { text: "I read the alarm clock the next morning without reaching for anything.", who: "M. A., LASIK" },
      { text: "Colours came back. I hadn't realised how much I'd lost.", who: "R. K., cataract" },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "What people ask before they book.",
    items: [
      { q: "Am I a candidate for laser surgery?", a: "Most adults with stable glasses for a year are, but cornea thickness and shape decide it. The consultation scan answers this on the day." },
      { q: "Does it hurt?", a: "Numbing drops are used, so most people feel light pressure, not pain. Eyes can feel gritty for a few hours afterwards." },
      { q: "How long until I can go back to work?", a: "After LASIK or SMILE, usually two days. After cataract or lens surgery, about a week, depending on your job." },
      { q: "Are both eyes done on the same day?", a: "For laser correction, usually yes. For lens surgery, the second eye is normally done a week after the first." },
      { q: "What if surgery isn't right for me?", a: "We tell you plainly and explain what we'd recommend instead. There's no obligation after the consultation." },
    ],
  },
  book: {
    eyebrow: "Your first step",
    title: "A 30-minute consultation. A clear answer.",
    text: "Full scan, a candid assessment and a written plan. If surgery isn't right for you, we'll say so.",
    fields: { name: "Full name", namePh: "Your name", phone: "Phone", phonePh: "+1 555 000 0000", interest: "I'm interested in", time: "Best time to call" },
    treatments: ["Not sure yet", "LASIK / SMILE", "Cataract", "Lens replacement", "Keratoconus"],
    times: ["Morning", "Afternoon", "Evening"],
    submit: "Book a consultation",
    sending: "Reserving…",
    doneTitle: "See you soon.",
    success: "Thank you. We'll call you within one working day to confirm your time.",
    note: "Demo form. Nothing is sent or stored.",
  },
  footer: {
    tagline: "Clear sight, carefully given.",
    visitLabel: "Visit",
    visit: "Concept clinic · address on request",
    hoursLabel: "Hours",
    hours: "Sun–Thu · 9:00–20:00",
    note: "Concept project. Fictional clinic, stock footage and placeholder figures.",
    credit: { label: "Designed & built by Yousef Ayman", href: "https://yousefayman.com/en" },
  },
};

import { Header } from "@/components/Header";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { Hero } from "@/components/scenes/Hero";
import { Blur } from "@/components/scenes/Blur";
import { Treatments } from "@/components/scenes/Treatments";
import { Journey } from "@/components/scenes/Journey";
import { Trust } from "@/components/scenes/Trust";
import { Faq } from "@/components/scenes/Faq";
import { BookCta } from "@/components/scenes/BookCta";
import { Footer } from "@/components/scenes/Footer";
import { content, isLocale } from "@/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const c = content[isLocale(lang) ? lang : "en"];
  // Honest structured data: a design concept by its author, not a real clinic listing.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: c.meta.title,
    description: c.meta.description,
    inLanguage: c.locale,
    author: { "@type": "Person", name: "Yousef Ayman", url: "https://yousefayman.com" },
    about: { "@type": "CreativeWork", name: "Lumen Eye Institute landing page concept", genre: "Web design concept" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#book"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        {c.nav.skip}
      </a>
      <Preloader />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Blur />
        <Treatments />
        <Journey />
        <Trust />
        <Faq />
        <BookCta />
      </main>
      <Footer />
    </>
  );
}

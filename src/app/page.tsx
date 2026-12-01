import { Header } from "@/components/Header";
import { Hero } from "@/components/scenes/Hero";
import { Blur } from "@/components/scenes/Blur";
import { Treatments } from "@/components/scenes/Treatments";
import { Trust } from "@/components/scenes/Trust";
import { BookCta } from "@/components/scenes/BookCta";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Blur />
        <Treatments />
        <Trust />
        <BookCta />
      </main>
      <footer className="border-t border-ivory/10 bg-ink-2 px-6 py-10 text-center text-xs text-ivory/40 md:px-10">
        <p>{site.footer.note}</p>
        <p className="mt-2">
          <a href={site.footer.credit.href} className="text-ivory/60 underline-offset-4 hover:text-gold hover:underline">
            {site.footer.credit.label}
          </a>
        </p>
      </footer>
    </>
  );
}

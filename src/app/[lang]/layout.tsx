import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Amiri, Cormorant_Garamond, IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ContentProvider } from "@/content/ContentProvider";
import { content, isLocale, locales } from "@/content";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], preload: false });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"], preload: false });
const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-plex-ar", subsets: ["arabic"], weight: ["300", "400", "500"], preload: false });

const SITE = "https://lumen-eye.yousefayman.com";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const c = content[lang];
  return {
    metadataBase: new URL(SITE),
    title: c.meta.title,
    description: c.meta.description,
    authors: [{ name: "Yousef Ayman", url: "https://yousefayman.com" }],
    alternates: { canonical: `/${lang}`, languages: { en: "/en", ar: "/ar", "x-default": "/en" } },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      title: c.meta.title,
      description: c.meta.ogLine,
      siteName: "Lumen Eye Institute",
      locale: lang === "ar" ? "ar_SA" : "en_US",
      images: [{ url: `/og-${lang}.jpg`, width: 1200, height: 630, alt: c.meta.ogLine }],
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.ogLine, images: [`/og-${lang}.jpg`] },
  };
}

export const viewport: Viewport = { themeColor: "#07090a", colorScheme: "dark" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = content[lang];
  return (
    <html
      lang={lang}
      dir={c.dir}
      className={`${cormorant.variable} ${inter.variable} ${amiri.variable} ${plexArabic.variable} antialiased`}
    >
      <body>
        <ContentProvider locale={lang}>
          <SmoothScroll />
          {children}
        </ContentProvider>
      </body>
    </html>
  );
}

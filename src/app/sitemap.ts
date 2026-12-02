import type { MetadataRoute } from "next";

const SITE = "https://lumen-eye.yousefayman.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["en", "ar"].map((lang) => ({
    url: `${SITE}/${lang}`,
    changeFrequency: "monthly",
    priority: lang === "en" ? 1 : 0.9,
    alternates: { languages: { en: `${SITE}/en`, ar: `${SITE}/ar` } },
  }));
}

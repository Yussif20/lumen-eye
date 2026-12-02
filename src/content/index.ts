import { ar } from "./ar";
import { en } from "./en";
import type { Locale, SiteContent } from "./types";

export const content: Record<Locale, SiteContent> = { en, ar };
export * from "./types";

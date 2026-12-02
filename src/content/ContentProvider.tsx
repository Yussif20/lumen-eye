"use client";

import { createContext, useContext } from "react";
import { content, type Locale, type SiteContent } from "./index";

const Ctx = createContext<SiteContent>(content.en);

export function ContentProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Ctx.Provider value={content[locale]}>{children}</Ctx.Provider>;
}

export function useContent() {
  return useContext(Ctx);
}

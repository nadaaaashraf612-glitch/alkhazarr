import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "ar" | "en";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (en: string, ar: string) => string; rtl: boolean };
const LangCtx = createContext<Ctx>({ lang: "ar", setLang: () => {}, t: (en) => en, rtl: true });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("ak-lang") as Lang) || "ar");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("ak-lang", lang);
  }, [lang]);
  const t = (en: string, ar: string) => (lang === "ar" ? ar : en);
  return <LangCtx.Provider value={{ lang, setLang, t, rtl: lang === "ar" }}>{children}</LangCtx.Provider>;
}
export const useLang = () => useContext(LangCtx);

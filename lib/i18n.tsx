"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "fr" | "en";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Renvoie le texte dans la langue choisie : t({ fr: "…", en: "…" }) */
  t: (text: { fr: string; en: string }) => string;
};

const LangContext = createContext<LangContextValue | null>(null);
const STORAGE_KEY = "portfolio-lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  // Au premier chargement : langue déjà choisie, sinon langue du navigateur.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (saved === "fr" || saved === "en") {
      setLangState(saved);
    } else if (!navigator.language.toLowerCase().startsWith("fr")) {
      setLangState("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }

  const t = (text: { fr: string; en: string }) => text[lang];

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang doit être utilisé dans <LangProvider>");
  return ctx;
}

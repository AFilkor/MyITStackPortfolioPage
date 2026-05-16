"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Language } from "@/lib/types";

type AppContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("hu");

  useEffect(() => {
    const saved = window.localStorage.getItem("my-it-stack-lang") as Language | null;
    if (saved === "en" || saved === "hu") setLang(saved);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("my-it-stack-lang", lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppLanguage() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppLanguage must be used within Providers");
  return context;
}

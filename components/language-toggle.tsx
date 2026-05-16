"use client";

import { useAppLanguage } from "@/components/providers";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const { lang, setLang } = useAppLanguage();

  return (
    <div className="inline-flex rounded-2xl border border-white/10 bg-white/6 p-1">
      <Button
        variant={lang === "hu" ? "primary" : "ghost"}
        className="rounded-xl px-3 py-1.5 text-xs"
        onClick={() => setLang("hu")}
      >
        HU
      </Button>
      <Button
        variant={lang === "en" ? "primary" : "ghost"}
        className="rounded-xl px-3 py-1.5 text-xs"
        onClick={() => setLang("en")}
      >
        EN
      </Button>
    </div>
  );
}

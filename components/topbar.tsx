"use client";

import { useEffect, useState } from "react";
import { Clock3, Command, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/language-toggle";
import { useAppLanguage } from "@/components/providers";
import { t } from "@/lib/translations";
import { CommandPalette } from "@/components/command-palette";

export function Topbar() {
  const { lang } = useAppLanguage();
  const [time, setTime] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat(lang === "hu" ? "hu-HU" : "en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date()),
      );
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/55 px-4 py-4 backdrop-blur-2xl md:px-6 xl:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Button variant="secondary" className="rounded-2xl p-3">
              <Menu size={18} />
            </Button>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">{t("siteName", lang)}</p>
              <p className="text-sm text-white/70">{time}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-2xl p-3" onClick={() => setOpen(true)}>
              <Command size={18} />
            </Button>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <div className="hidden items-center justify-end gap-3 px-6 py-4 xl:flex">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/70 backdrop-blur-xl">
          <Clock3 size={16} />
          <span>{time}</span>
        </div>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          <Command size={16} />
          {t("commandPalette", lang)}
          <span className="rounded-lg border border-white/10 bg-white/6 px-2 py-0.5 text-[11px] text-white/55">Ctrl K</span>
        </Button>
        <LanguageToggle />
      </div>

      <CommandPalette open={open} onOpenChange={setOpen} />
    </>
  );
}

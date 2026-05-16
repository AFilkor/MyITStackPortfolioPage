"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppLanguage } from "@/components/providers";
import { t } from "@/lib/translations";

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const commands = [
  { label: "Open dashboard", href: "/dashboard" },
  { label: "View Docker services", href: "/docker" },
  { label: "Inspect GitHub activity", href: "/github" },
  { label: "Check skills", href: "/skills" },
  { label: "View architecture", href: "/architecture" },
  { label: "Contact", href: "/contact" },
];

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const { lang } = useAppLanguage();
  const [query, setQuery] = useState("");

  const results = useMemo(
    () =>
      commands.filter((command) =>
        command.label.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 py-20 backdrop-blur-md"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[32px] border border-white/12 bg-slate-950/95 shadow-glass"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search size={18} className="text-white/45" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={lang === "hu" ? "Keresés vagy parancs..." : "Search or command..."}
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
        </div>

        <div className="max-h-[420px] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-white/55">
              {lang === "hu" ? "Nincs találat." : "No results."}
            </div>
          ) : (
            <div className="grid gap-2">
              {results.map((command) => (
                <Link
                  key={command.href}
                  href={command.href}
                  onClick={() => onOpenChange(false)}
                  className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/80 transition hover:border-cyan-400/20 hover:bg-cyan-400/10 hover:text-white"
                >
                  {command.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-5 py-4 text-xs text-white/45">
          <span>{t("commandPalette", lang)}</span>
          <Button variant="secondary" className="rounded-xl px-3 py-1.5 text-xs" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

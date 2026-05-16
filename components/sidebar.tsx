"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Boxes, CircuitBoard, Contact, LayoutDashboard, Network, ShieldCheck, TerminalSquare, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppLanguage } from "@/components/providers";
import { copy, t } from "@/lib/translations";

const nav = [
  { href: "/", icon: TerminalSquare, labelKey: "navHome" },
  { href: "/dashboard", icon: LayoutDashboard, labelKey: "navDashboard" },
  { href: "/docker", icon: Boxes, labelKey: "navDocker" },
  { href: "/github", icon: BarChart3, labelKey: "navGitHub" },
  { href: "/skills", icon: ShieldCheck, labelKey: "navSkills" },
  { href: "/architecture", icon: Workflow, labelKey: "navArchitecture" },
  { href: "/contact", icon: Contact, labelKey: "navContact" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { lang } = useAppLanguage();

  return (
    <aside className="hidden xl:sticky xl:top-0 xl:flex xl:h-screen xl:w-80 xl:flex-col xl:gap-5 xl:border-r xl:border-white/10 xl:bg-slate-950/50 xl:px-5 xl:py-6 xl:backdrop-blur-2xl">
      <div className="rounded-[28px] border border-white/10 bg-white/6 p-5 shadow-glass">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-400 to-indigo-500 text-slate-950">
            <Network size={22} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-white/45">Portfolio</p>
            <h1 className="text-lg font-semibold text-white">{t("siteName", lang)}</h1>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-white/62">
          {lang === "hu"
            ? "Admin-szerű, élő állapotokat mutató portfólió IT support, home lab és infrastruktúra fókuszra."
            : "An admin-style portfolio that presents live states for IT support, home lab and infrastructure work."}
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        {nav.map(({ href, icon: Icon, labelKey }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "group flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all duration-300",
                active
                  ? "border-cyan-400/30 bg-cyan-400/10 text-white shadow-lg shadow-cyan-500/10"
                  : "border-white/8 bg-white/4 text-white/70 hover:border-white/14 hover:bg-white/8 hover:text-white",
              )}
            >
              <Icon size={17} className="text-white/70 transition group-hover:text-white" />
              <span>{t(labelKey as keyof typeof copy, lang)}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[28px] border border-white/10 bg-gradient-to-br from-white/8 to-white/4 p-5">
        <p className="text-xs uppercase tracking-[0.35em] text-white/40">
          {lang === "hu" ? "Állapot" : "Status"}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
          </span>
          <p className="text-sm text-white/80">
            {lang === "hu" ? "Rendszerek monitorozása aktív" : "Monitoring systems are live"}
          </p>
        </div>
      </div>
    </aside>
  );
}

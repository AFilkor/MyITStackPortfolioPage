"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Terminal({
  className,
  title = "terminal@my-it-stack",
  children,
}: {
  className?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 shadow-glass backdrop-blur-2xl", className)}>
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs text-white/55">{title}</span>
      </div>
      <div className="p-4 font-mono text-sm text-cyan-100">{children}</div>
    </div>
  );
}

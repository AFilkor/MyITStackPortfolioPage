"use client";

import { cn } from "@/lib/utils";

type PillStatus = "running" | "degraded" | "stopped" | "online" | "offline" | "demo";

export function StatusPill({
  status,
  className,
}: {
  status: PillStatus;
  className?: string;
}) {
  const styles: Record<PillStatus, string> = {
    running: "bg-emerald-400/15 text-emerald-200 border-emerald-400/25",
    degraded: "bg-amber-400/15 text-amber-200 border-amber-400/25",
    stopped: "bg-rose-400/15 text-rose-200 border-rose-400/25",
    online: "bg-cyan-400/15 text-cyan-200 border-cyan-400/25",
    offline: "bg-slate-400/15 text-slate-200 border-slate-400/25",
    demo: "bg-violet-400/15 text-violet-200 border-violet-400/25",
  };

  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium", styles[status], className)}>
      {status}
    </span>
  );
}

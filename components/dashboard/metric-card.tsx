"use client";

import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { GlassCard } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  delta,
  trend,
  icon,
}: {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  icon: ReactNode;
}) {
  const trendIcon =
    trend === "up" ? (
      <ArrowUpRight size={16} />
    ) : trend === "down" ? (
      <ArrowDownRight size={16} />
    ) : (
      <Minus size={16} />
    );

  return (
    <GlassCard className="relative overflow-hidden">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-white/55">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/7 p-3 text-cyan-200">
          {icon}
        </div>
      </div>
      <div className="mt-6 flex items-center gap-2 text-sm text-white/65">
        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/6 px-2.5 py-1 text-xs text-white/75">
          {trendIcon}
          {delta}
        </span>
        <span>last 24h</span>
      </div>
    </GlassCard>
  );
}

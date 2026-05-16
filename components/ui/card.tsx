"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/10 bg-white/6 p-5 shadow-glass backdrop-blur-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

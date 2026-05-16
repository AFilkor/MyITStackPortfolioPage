"use client";

import { cn } from "@/lib/utils";

export function ActivityGraph({ data }: { data: number[][] }) {
  return (
    <div className="grid grid-cols-7 gap-1">
      {data.flat().map((value, index) => (
        <div
          key={index}
          className={cn(
            "h-4 rounded-[5px] border border-white/5",
            value === 0 && "bg-white/5",
            value === 1 && "bg-cyan-400/20",
            value === 2 && "bg-cyan-400/35",
            value === 3 && "bg-sky-400/50",
            value === 4 && "bg-sky-400/70",
          )}
        />
      ))}
    </div>
  );
}

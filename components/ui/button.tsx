"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-white text-slate-950 hover:bg-slate-100 shadow-lg shadow-cyan-500/10",
    secondary:
      "bg-white/8 text-white border border-white/12 hover:bg-white/12",
    ghost: "bg-transparent text-white hover:bg-white/8 border border-transparent",
    danger: "bg-rose-500/15 text-rose-100 border border-rose-400/25 hover:bg-rose-500/25",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

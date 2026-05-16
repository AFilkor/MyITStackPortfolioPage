"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, ServerCog } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { useAppLanguage } from "@/components/providers";
import { t } from "@/lib/translations";

const stack = ["Next.js 15", "TypeScript", "Docker", "TailwindCSS", "Framer Motion", "Recharts"];

export function Hero() {
  const { lang } = useAppLanguage();

  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 px-6 py-12 shadow-glass backdrop-blur-2xl md:px-10 md:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(103,232,249,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_24%)]" />
      <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-cyan-400/10 text-cyan-100">{t("statusDemo", lang)}</Badge>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              {t("heroTitle", lang)}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              {t("heroSubtitle", lang)}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">
              {t("heroLead", lang)}
            </p>
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={process.env.NEXT_PUBLIC_RESUME_URL || "/resume.pdf"}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-100"
            >
              <Download size={16} />
              {t("heroResume", lang)}
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/12"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={process.env.NEXT_PUBLIC_LINKEDIN_URL || "#"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/12"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-transparent px-4 py-2 text-sm font-medium text-white transition hover:bg-white/8"
            >
              {t("heroConnect", lang)}
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {stack.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
              >
                <Badge className="bg-white/7 text-white/80">{item}</Badge>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <GlassCard className="relative overflow-hidden p-0">
            <div className="border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2 text-sm text-white/70">
                <ServerCog size={18} className="text-cyan-300" />
                {lang === "hu" ? "Rendszer állapot áttekintés" : "System status overview"}
              </div>
            </div>
            <div className="grid gap-4 p-5">
              <div className="rounded-3xl border border-white/10 bg-slate-950/45 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40">Live</p>
                <p className="mt-2 text-2xl font-semibold text-white">99.98% uptime</p>
                <p className="mt-2 text-sm text-white/60">
                  {lang === "hu"
                    ? "Éles, monitoring-központú portfólió"
                    : "A live, monitoring-first portfolio"}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                  <p className="text-xs text-white/45">Docker</p>
                  <p className="mt-1 text-xl font-semibold text-white">12 services</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/6 p-4">
                  <p className="text-xs text-white/45">GitHub</p>
                  <p className="mt-1 text-xl font-semibold text-white">48 stars</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

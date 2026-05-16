"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Gauge, Shield, ServerCog, Sparkles } from "lucide-react";
import { Hero } from "@/components/hero";
import { GlassCard } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { useAppLanguage } from "@/components/providers";

const highlights = [
  { title: "Live monitoring", desc: "Widgets powered by API routes with mock/demo fallback.", icon: Gauge },
  { title: "Docker services", desc: "Status, uptime, ports and restart simulation in one place.", icon: ServerCog },
  { title: "Recruiter-ready", desc: "Premium dashboard aesthetic with polished motion and structure.", icon: Sparkles },
  { title: "Bilingual UI", desc: "English and Hungarian copy available throughout the portfolio.", icon: CheckCircle2 },
];

export default function HomePage() {
  const { lang } = useAppLanguage();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 py-6 md:py-10">
      <Hero />

      <section id="dashboard" className="scroll-mt-24">
        <SectionHeading
          eyebrow={lang === "hu" ? "Portfólió áttekintés" : "Portfolio overview"}
          title={
            lang === "hu"
              ? "Egy dashboard, ami valódi rendszermunkának tűnik"
              : "A dashboard that behaves like the real thing"
          }
          description={
            lang === "hu"
              ? "A nyitóoldal csak a bejárat. Minden fő szakasz saját operatív nézettel rendelkezik, hitelesnek ható mock adatokkal."
              : "The landing page is just the front door. Every main section has its own operational view, with mock data designed to feel believable."
          }
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="h-full">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="rounded-2xl border border-white/10 bg-white/6 p-3 text-cyan-200">
                      <Icon size={18} />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  <Badge className="bg-white/6 text-white/55">0{index + 1}</Badge>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/62">{item.desc}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="flex flex-col justify-between gap-6">
          <div>
            <SectionHeading
              eyebrow={lang === "hu" ? "Navigáció" : "Navigation"}
              title={lang === "hu" ? "Gyors felfedezésre tervezve" : "Built for fast exploration"}
              description={
                lang === "hu"
                  ? "A webhely fókuszált oldalakra van bontva, így a néző azonnal az infrastruktúrára, GitHub aktivitásra, Docker szolgáltatásokra vagy kapcsolatfelvételre ugorhat."
                  : "The site is split into focused pages so a recruiter can jump straight to infrastructure, GitHub activity, Docker services or contact details."
              }
            />
          </div>
          <div className="flex flex-wrap gap-3">
            {["Dashboard", "Docker", "GitHub", "Skills", "Architecture", "Contact"].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase() === "dashboard" ? "dashboard" : label.toLowerCase()}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                {label}
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(103,232,249,0.18),transparent_35%)]" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">
              {lang === "hu" ? "Állapot" : "Status"}
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">
              {lang === "hu" ? "Infrastruktúra jelenlét" : "Infrastructure presence"}
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
                <p className="text-xs text-white/45">Monitoring</p>
                <p className="mt-2 text-xl font-semibold text-white">Online</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
                <p className="text-xs text-white/45">Deployment</p>
                <p className="mt-2 text-xl font-semibold text-white">Dockerized</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-white/62">
              {lang === "hu"
                ? "Minden úgy van hangolva, hogy azt sugallja: a tulajdonos valóban üzemeltet rendszereket, nem csak beszél róluk."
                : "Everything is tuned to suggest someone who owns systems, not just a portfolio who can describe them."}
            </p>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

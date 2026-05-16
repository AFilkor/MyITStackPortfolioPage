"use client";

import { useAppLanguage } from "@/components/providers";
import { SectionHeading } from "@/components/section-heading";
import { TopologyMap } from "@/components/dashboard/topology";
import { topology } from "@/lib/data";
import { GlassCard } from "@/components/ui/card";

export default function ArchitecturePage() {
  const { lang } = useAppLanguage();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-6 md:py-10">
      <SectionHeading
        eyebrow={lang === "hu" ? "Home lab architektúra" : "Home lab architecture"}
        title={lang === "hu" ? "Vizuális infrastruktúra áttekintés" : "Visual infrastructure overview"}
        description={
          lang === "hu"
            ? "Topológia-stílusú bemutató a munkaállomásról, proxy-ról, szolgáltatásokról, mentésekről, VPN-ről és monitoring stackről."
            : "A topology-style presentation showing the workstation, proxy, services, backups, VPN and monitoring stack."
        }
      />

      <GlassCard>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {topology.map((node) => (
            <div
              key={node.id}
              className="rounded-[28px] border border-white/8 bg-white/5 p-5"
            >
              <div
                className="h-2 w-24 rounded-full"
                style={{ background: `linear-gradient(90deg, ${node.accentFrom}, ${node.accentTo})` }}
              />
              <h3 className="mt-4 text-xl font-semibold text-white">{node.title}</h3>
              <p className="mt-2 text-sm text-white/60">{node.subtitle}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <TopologyMap nodes={topology} />
    </div>
  );
}

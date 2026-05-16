"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/dashboard/service-card";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { GlassCard } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";
import type { DockerService } from "@/lib/types";
import { useAppLanguage } from "@/components/providers";

type DockerResponse = {
  generatedAt: string;
  services: DockerService[];
};

export default function DockerPage() {
  const { lang } = useAppLanguage();
  const [data, setData] = useState<DockerResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastAction, setLastAction] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/docker");
      const payload = (await response.json()) as DockerResponse;
      setData(payload);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-6 md:py-10">
      <SectionHeading
        eyebrow={lang === "hu" ? "Docker szolgáltatások" : "Docker services"}
        title={lang === "hu" ? "Üzemelőnek ható szolgáltatások" : "Services that look operational"}
        description={
          lang === "hu"
            ? "Minden kártyán látszik az állapot, uptime, port, gyorslinkek és egy restart szimuláció, hogy a felület valódi szolgáltatáskonzolnak hasson."
            : "Each card has status, uptime, port, quick links and a restart simulation action so the page feels like an actual service console."
        }
      />

      <GlassCard className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-white/45">Container health</p>
          <h3 className="text-xl font-semibold text-white">Active stack summary</h3>
        </div>
        <StatusPill status="running" />
      </GlassCard>

      {lastAction ? (
        <GlassCard className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/45">Simulation</p>
            <p className="text-white">{lastAction}</p>
          </div>
          <RefreshCw size={16} className="text-cyan-300" />
        </GlassCard>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-72" />)
          : data?.services.map((service) => (
              <ServiceCard
                key={service.name}
                service={service}
                onRestart={(name) => setLastAction(`${name} restart simulated at ${new Date().toLocaleTimeString()}`)}
              />
            ))}
      </div>

      {!loading && data?.services.length === 0 ? (
        <EmptyState
          title="No services found"
          description="The demo stack is empty. Populate the API route with your own containers."
        />
      ) : null}
    </div>
  );
}

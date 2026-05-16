"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Activity, Cpu, Globe, HardDrive, Server, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import { MetricCard } from "@/components/dashboard/metric-card";
import { NetworkChart } from "@/components/charts/network-chart";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusPill } from "@/components/ui/status-pill";
import { EmptyState } from "@/components/ui/empty-state";
import { formatPercent } from "@/lib/utils";
import { useAppLanguage } from "@/components/providers";

type DashboardResponse = {
  generatedAt: string;
  metrics: Array<{ label: string; value: string; delta: string; trend: "up" | "down" | "flat"; icon: string }>;
  server: {
    name: string;
    uptime: string;
    cpu: number;
    ram: number;
    disk: number;
    latency: number;
    internet: string;
    vpn: string;
    backup: string;
    servicesRunning: number;
    containerCount: number;
  };
  services: string[];
  network: Array<{ hour: string; inbound: number; outbound: number }>;
};

const iconMap: Record<string, ReactNode> = {
  server: <Server size={18} />,
  container: <Activity size={18} />,
  cpu: <Cpu size={18} />,
  memory: <HardDrive size={18} />,
  disk: <ShieldCheck size={18} />,
  globe: <Globe size={18} />,
};

export default function DashboardPage() {
  const { lang } = useAppLanguage();
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/metrics");
      const payload = (await response.json()) as DashboardResponse;
      setData(payload);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-6 md:py-10">
      <SectionHeading
        eyebrow={lang === "hu" ? "Élő dashboard" : "Live dashboard"}
        title={lang === "hu" ? "Home szerver áttekintés" : "Home server overview"}
        description={
          lang === "hu"
            ? "Élőnek ható widgetek az uptime-hoz, hardverhasználathoz, szolgáltatásokhoz és kapcsolódáshoz. Minden érték API route-okon keresztül érkezik."
            : "Live-style widgets for uptime, hardware usage, services and connectivity. All values are backed by API routes, so the dashboard can swap from mock mode to real metrics later."
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-36" />)
          : data?.metrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} icon={iconMap[metric.icon] ?? <Server size={18} />} />
            ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <GlassCard>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-white/45">Network traffic</p>
              <h3 className="text-xl font-semibold text-white">24 hour activity</h3>
            </div>
            <StatusPill status="online" />
          </div>
          <div className="mt-5">
            {loading || !data ? <Skeleton className="h-72" /> : <NetworkChart data={data.network} />}
          </div>
        </GlassCard>

        <div className="grid gap-4">
          <GlassCard>
            <p className="text-sm text-white/45">Server state</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{data?.server.name || "proxmox-node-01"}</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/8 bg-white/5 p-3">
                <p className="text-white/45">Uptime</p>
                <p className="mt-1 text-white">{data?.server.uptime ?? "—"}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/5 p-3">
                <p className="text-white/45">Containers</p>
                <p className="mt-1 text-white">{data?.server.containerCount ?? "—"}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/5 p-3">
                <p className="text-white/45">VPN</p>
                <p className="mt-1 text-white">{data?.server.vpn ?? "Connected"}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-white/5 p-3">
                <p className="text-white/45">Backup</p>
                <p className="mt-1 text-white">{data?.server.backup ?? "Today 02:15"}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <p className="text-sm text-white/45">System usage</p>
            <div className="mt-4 space-y-4">
              {[
                { label: "CPU", value: data?.server.cpu ?? 28 },
                { label: "RAM", value: data?.server.ram ?? 61 },
                { label: "Disk", value: data?.server.disk ?? 44 },
                { label: "Latency", value: data?.server.latency ?? 18 },
              ].map((entry) => (
                <div key={entry.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-white/65">{entry.label}</span>
                    <span className="text-white">{entry.label === "Latency" ? `${entry.value} ms` : formatPercent(entry.value)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400" style={{ width: `${entry.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-white/45">Running services</p>
            <h3 className="text-xl font-semibold text-white">Service inventory</h3>
          </div>
          <p className="text-sm text-white/55">{data?.services.join(" · ") ?? "Loading..."}</p>
        </div>
        <div className="mt-4">
          {loading ? (
            <EmptyState title="Loading telemetry" description="Preparing dashboard values..." />
          ) : (
            <div className="flex flex-wrap gap-2">
              {data?.services.map((service) => (
                <StatusPill key={service} status="running" className="capitalize" />
              ))}
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

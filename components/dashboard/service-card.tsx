"use client";

import { ExternalLink, Power } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/status-pill";
import type { DockerService } from "@/lib/types";

export function ServiceCard({
  service,
  onRestart,
}: {
  service: DockerService;
  onRestart?: (name: string) => void;
}) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
      <GlassCard className="h-full">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-white">{service.name}</h3>
              <StatusPill status={service.status} />
            </div>
            <p className="mt-2 text-sm leading-6 text-white/65">{service.description}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 px-3 py-2 text-right">
            <p className="text-xs text-white/45">Port</p>
            <p className="text-sm font-medium text-white">{service.port}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl border border-white/8 bg-white/5 p-3">
            <p className="text-xs text-white/45">Uptime</p>
            <p className="mt-1 text-white">{service.uptime}</p>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/5 p-3">
            <p className="text-xs text-white/45">Stack</p>
            <p className="mt-1 text-white">{service.stack.join(" • ")}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {service.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
              <ExternalLink size={12} />
            </a>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => onRestart?.(service.name)}
          >
            <Power size={15} />
            Restart simulation
          </Button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

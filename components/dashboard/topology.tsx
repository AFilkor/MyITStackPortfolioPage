"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/card";
import type { TopologyNode } from "@/lib/types";

export function TopologyMap({ nodes }: { nodes: TopologyNode[] }) {
  return (
    <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_60%)]" />
      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: index * 0.05 }}
        >
          <GlassCard className="relative overflow-hidden">
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                background: `linear-gradient(90deg, ${node.accentFrom}, ${node.accentTo})`,
              }}
            />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/45">{node.subtitle}</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{node.title}</h3>
              </div>
              <div
                className="h-14 w-14 rounded-2xl opacity-90"
                style={{
                  background: `linear-gradient(135deg, ${node.accentFrom}, ${node.accentTo})`,
                }}
              />
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}

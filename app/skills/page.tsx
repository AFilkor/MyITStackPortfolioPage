"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { certifications, skills, timeline } from "@/lib/data";
import { useAppLanguage } from "@/components/providers";

export default function SkillsPage() {
  const { lang } = useAppLanguage();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-6 md:py-10">
      <SectionHeading
        eyebrow={lang === "hu" ? "Készségek és tanúsítványok" : "Skills and certifications"}
        title={lang === "hu" ? "Operatívnak ható kompetencia profil" : "A capability profile that feels operational"}
        description={
          lang === "hu"
            ? "A hangsúly az infrastruktúra mélységén, support workflow tudáson és a gyakorlati home lab tapasztalaton van."
            : "The focus is on infrastructure depth, support workflow knowledge and practical home lab ownership."
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard>
          <p className="text-sm text-white/45">Skill levels</p>
          <div className="mt-5 grid gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="rounded-3xl border border-white/8 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">{skill.name}</h3>
                    <p className="text-sm text-white/55">{skill.summary}</p>
                  </div>
                  <span className="text-sm text-white/75">{skill.level}%</span>
                </div>
                <div className="mt-3">
                  <Progress value={skill.level} />
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <div className="grid gap-4">
          <GlassCard>
            <p className="text-sm text-white/45">Certifications</p>
            <div className="mt-4 grid gap-3">
              {certifications.map((cert) => (
                <div key={cert.title} className="rounded-3xl border border-white/8 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-semibold text-white">{cert.title}</h3>
                      <p className="text-sm text-white/55">{cert.issuer}</p>
                    </div>
                    <div className="text-right text-sm text-white/65">
                      <p>{cert.date}</p>
                      <p>{cert.status}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <p className="text-sm text-white/45">Timeline</p>
            <div className="mt-4 space-y-4">
              {timeline.map((entry) => (
                <div key={entry.year} className="grid grid-cols-[72px_1fr] gap-4">
                  <div className="text-lg font-semibold text-cyan-200">{entry.year}</div>
                  <div className="rounded-3xl border border-white/8 bg-white/5 p-4">
                    <h3 className="font-semibold text-white">{entry.title}</h3>
                    <p className="mt-1 text-sm text-white/60">{entry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ActivityGraph } from "@/components/charts/activity-graph";
import { LanguageChart } from "@/components/charts/language-chart";
import { Badge } from "@/components/ui/badge";
import { useAppLanguage } from "@/components/providers";

type GitHubResponse = {
  generatedAt: string;
  contributionGraph: number[][];
  latestRepos: Array<{ name: string; stars: number; forks: number; language: string; description: string; updatedAt: string }>;
  commitActivity: Array<{ week: string; commits: number }>;
  languageUsage: Array<{ name: string; value: number }>;
  pinnedProjects: string[];
};

export default function GitHubPage() {
  const { lang } = useAppLanguage();
  const [data, setData] = useState<GitHubResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/github");
      const payload = (await response.json()) as GitHubResponse;
      setData(payload);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-6 md:py-10">
      <SectionHeading
        eyebrow={lang === "hu" ? "GitHub aktivitás" : "GitHub activity"}
        title={lang === "hu" ? "Kód jelenlét és aktivitás ritmus" : "Code presence and contribution rhythm"}
        description={
          lang === "hu"
            ? "A hozzájárulási grafikon, commit aktivitás, kitűzött projektek és nyelvhasználat infrastruktúra-dashboard stílusban jelenik meg."
            : "Contribution graph, commit activity, pinned projects and language usage are displayed in an infrastructure-dashboard format."
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <GlassCard>
          <p className="text-sm text-white/45">Contribution graph</p>
          <h3 className="text-xl font-semibold text-white">Weekly activity</h3>
          <div className="mt-5">{loading ? <Skeleton className="h-44" /> : <ActivityGraph data={data?.contributionGraph ?? []} />}</div>
        </GlassCard>

        <GlassCard>
          <p className="text-sm text-white/45">Language usage</p>
          <h3 className="text-xl font-semibold text-white">Repository distribution</h3>
          <div className="mt-3">{loading ? <Skeleton className="h-72" /> : <LanguageChart data={data?.languageUsage ?? []} />}</div>
        </GlassCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <GlassCard>
          <p className="text-sm text-white/45">Latest repositories</p>
          <div className="mt-4 grid gap-3">
            {loading
              ? Array.from({ length: 3 }).map((_, index) => <Skeleton key={index} className="h-24" />)
              : data?.latestRepos.map((repo) => (
                  <div key={repo.name} className="rounded-3xl border border-white/8 bg-white/5 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{repo.name}</h4>
                        <p className="mt-1 text-sm text-white/62">{repo.description}</p>
                      </div>
                      <Badge>{repo.language}</Badge>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/55">
                      <span>{repo.stars} stars</span>
                      <span>{repo.forks} forks</span>
                      <span>Updated {repo.updatedAt}</span>
                    </div>
                  </div>
                ))}
          </div>
        </GlassCard>

        <GlassCard>
          <p className="text-sm text-white/45">Commit activity</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Weekly rhythm</h3>
          <div className="mt-5 grid gap-3">
            {loading
              ? Array.from({ length: 7 }).map((_, index) => <Skeleton key={index} className="h-8" />)
              : data?.commitActivity.map((item) => (
                  <div key={item.week} className="flex items-center gap-3">
                    <div className="w-10 text-sm text-white/60">{item.week}</div>
                    <div className="flex-1 rounded-full bg-white/8">
                      <div className="h-3 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400" style={{ width: `${item.commits * 6}%` }} />
                    </div>
                    <div className="w-12 text-right text-sm text-white">{item.commits}</div>
                  </div>
                ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {loading
              ? null
              : data?.pinnedProjects.map((project) => <Badge key={project}>{project}</Badge>)}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

import { dashboardMetrics, dockerServices, githubRepos, languageUsage } from "@/lib/data";
import type { DockerService } from "@/lib/types";

export function getDashboardMock() {
  const network = Array.from({ length: 24 }, (_, index) => ({
    hour: `${String(index).padStart(2, "0")}:00`,
    inbound: 120 + Math.round(Math.sin(index / 3) * 24) + index * 2,
    outbound: 90 + Math.round(Math.cos(index / 4) * 16) + index,
  }));

  return {
    generatedAt: new Date().toISOString(),
    metrics: dashboardMetrics,
    server: {
      name: "proxmox-node-01",
      uptime: "73 days",
      cpu: 28,
      ram: 61,
      disk: 44,
      latency: 18,
      internet: "Healthy",
      vpn: "Connected",
      backup: "Today 02:15",
      servicesRunning: 12,
      containerCount: dockerServices.length,
    },
    services: ["Grafana", "Vaultwarden", "Nextcloud", "Plex", "Pi-hole"],
    network,
  };
}

export function getDockerMock(): DockerService[] {
  return dockerServices;
}

export function getGitHubMock() {
  return {
    generatedAt: new Date().toISOString(),
    contributionGraph: Array.from({ length: 12 }, (_, month) =>
      Array.from({ length: 7 }, (_, day) => (month * 3 + day) % 5),
    ),
    latestRepos: githubRepos,
    commitActivity: [
      { week: "Mon", commits: 8 },
      { week: "Tue", commits: 12 },
      { week: "Wed", commits: 9 },
      { week: "Thu", commits: 15 },
      { week: "Fri", commits: 11 },
      { week: "Sat", commits: 5 },
      { week: "Sun", commits: 3 },
    ],
    languageUsage,
    pinnedProjects: [
      "home-lab-orchestrator",
      "monitoring-dashboard",
      "it-ops-notes",
    ],
  };
}

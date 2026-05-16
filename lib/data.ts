import type {
  Certification,
  DockerService,
  GitHubRepo,
  MetricCard,
  SkillItem,
  TimelineItem,
  TopologyNode,
} from "@/lib/types";

export const dashboardMetrics: MetricCard[] = [
  { label: "Home server uptime", value: "99.98%", delta: "+0.02%", trend: "up", icon: "server" },
  { label: "Docker containers", value: "12", delta: "+2", trend: "up", icon: "container" },
  { label: "CPU usage", value: "28%", delta: "-4%", trend: "down", icon: "cpu" },
  { label: "RAM usage", value: "61%", delta: "+3%", trend: "up", icon: "memory" },
  { label: "Disk usage", value: "44%", delta: "+1%", trend: "flat", icon: "disk" },
  { label: "Internet latency", value: "18 ms", delta: "-6 ms", trend: "down", icon: "globe" },
];

export const dockerServices: DockerService[] = [
  {
    name: "Nextcloud",
    status: "running",
    uptime: "42 days",
    port: "443",
    description: "Private cloud, file sync and collaboration hub.",
    links: [
      { label: "Open", href: "#" },
      { label: "Logs", href: "#" },
    ],
    stack: ["PHP", "Redis", "MariaDB"],
  },
  {
    name: "Pi-hole",
    status: "running",
    uptime: "58 days",
    port: "53",
    description: "Network-wide DNS filtering and ad blocking.",
    links: [
      { label: "Admin", href: "#" },
      { label: "Stats", href: "#" },
    ],
    stack: ["DNS", "Filtering"],
  },
  {
    name: "Plex",
    status: "degraded",
    uptime: "13 days",
    port: "32400",
    description: "Media streaming with hardware transcoding.",
    links: [
      { label: "Library", href: "#" },
      { label: "Activity", href: "#" },
    ],
    stack: ["Media", "Transcode"],
  },
  {
    name: "Nginx Proxy Manager",
    status: "running",
    uptime: "61 days",
    port: "81",
    description: "Reverse proxy and SSL certificate management.",
    links: [
      { label: "Dashboard", href: "#" },
      { label: "Certificates", href: "#" },
    ],
    stack: ["TLS", "Proxy"],
  },
  {
    name: "Grafana",
    status: "running",
    uptime: "27 days",
    port: "3000",
    description: "Observability dashboards and alerting.",
    links: [
      { label: "Explore", href: "#" },
      { label: "Alerts", href: "#" },
    ],
    stack: ["Metrics", "Dashboards"],
  },
  {
    name: "Vaultwarden",
    status: "running",
    uptime: "49 days",
    port: "8080",
    description: "Self-hosted password management with hardened storage.",
    links: [
      { label: "Vault", href: "#" },
      { label: "Users", href: "#" },
    ],
    stack: ["Security", "Secrets"],
  },
];

export const githubRepos: GitHubRepo[] = [
  {
    name: "home-lab-orchestrator",
    stars: 48,
    forks: 9,
    language: "TypeScript",
    description: "Infrastructure bootstrap tooling for repeatable home lab setups.",
    updatedAt: "2 hours ago",
  },
  {
    name: "it-ops-notes",
    stars: 21,
    forks: 3,
    language: "Markdown",
    description: "Operational runbooks, troubleshooting recipes and checklists.",
    updatedAt: "Yesterday",
  },
  {
    name: "monitoring-dashboard",
    stars: 37,
    forks: 7,
    language: "Next.js",
    description: "Admin-style telemetry portal for servers, services and backups.",
    updatedAt: "4 days ago",
  },
];

export const languageUsage = [
  { name: "TypeScript", value: 48 },
  { name: "Shell", value: 18 },
  { name: "YAML", value: 12 },
  { name: "PowerShell", value: 10 },
  { name: "Python", value: 12 },
];

export const contributionWeeks = Array.from({ length: 52 }, (_, index) =>
  Array.from({ length: 7 }, (_, day) => ((index * 7 + day) % 9) + (day % 3)),
);

export const skills: SkillItem[] = [
  { name: "Windows administration", level: 92, category: "Core", summary: "Endpoint management, GPOs and support workflows." },
  { name: "Linux", level: 88, category: "Core", summary: "Service tuning, permissions, SSH, logs and package management." },
  { name: "Docker", level: 94, category: "Platform", summary: "Compose stacks, networking and container lifecycle operations." },
  { name: "Networking", level: 84, category: "Platform", summary: "Routing, VLANs, DNS, reverse proxy and firewall basics." },
  { name: "Active Directory", level: 90, category: "Identity", summary: "Users, groups, policies and on-prem identity hygiene." },
  { name: "Azure AD", level: 81, category: "Identity", summary: "Cloud identity and access workflows." },
  { name: "PowerShell", level: 87, category: "Automation", summary: "Automation, reporting and Windows scripting." },
  { name: "M365", level: 79, category: "Automation", summary: "Mailbox, licensing and collaboration support." },
  { name: "Virtualization", level: 91, category: "Infrastructure", summary: "Proxmox, VMs and host resource planning." },
];

export const certifications: Certification[] = [
  { title: "CompTIA Network+", issuer: "CompTIA", date: "2023", status: "Active" },
  { title: "Microsoft 365 Fundamentals", issuer: "Microsoft", date: "2024", status: "Verified" },
  { title: "Linux Server Essentials", issuer: "Self-study", date: "2024", status: "Applied" },
];

export const timeline: TimelineItem[] = [
  { year: "2019", title: "Helpdesk foundation", description: "Built the habit of reliable incident handling and user support." },
  { year: "2021", title: "Home lab expansion", description: "Moved from single-server experiments to multi-service infrastructure." },
  { year: "2023", title: "Automation focus", description: "Standardized backups, deployments and routine admin tasks." },
  { year: "2025", title: "Dashboard-first portfolio", description: "Created a portfolio that presents live operations as a product." },
];

export const topology: TopologyNode[] = [
  { id: "macbook", title: "MacBook Pro", subtitle: "Admin workstation", accentFrom: "#22d3ee", accentTo: "#3b82f6" },
  { id: "router", title: "Reverse Proxy", subtitle: "Nginx Proxy Manager", accentFrom: "#e879f9", accentTo: "#ec4899" },
  { id: "server", title: "Home Server", subtitle: "Proxmox + Docker", accentFrom: "#34d399", accentTo: "#14b8a6" },
  { id: "backup", title: "Backup Storage", subtitle: "Snapshots + offsite sync", accentFrom: "#fbbf24", accentTo: "#f97316" },
  { id: "vpn", title: "VPN Gateway", subtitle: "Secure remote access", accentFrom: "#c084fc", accentTo: "#6366f1" },
  { id: "monitor", title: "Monitoring Stack", subtitle: "Grafana + alerts", accentFrom: "#fb7185", accentTo: "#ef4444" },
];

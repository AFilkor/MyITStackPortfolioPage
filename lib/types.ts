export type Language = "en" | "hu";

export type MetricCard = {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  icon: string;
};

export type ServiceStatus = "running" | "degraded" | "stopped";

export type DockerService = {
  name: string;
  status: ServiceStatus;
  uptime: string;
  port: string;
  description: string;
  links: { label: string; href: string }[];
  stack: string[];
};

export type GitHubRepo = {
  name: string;
  stars: number;
  forks: number;
  language: string;
  description: string;
  updatedAt: string;
};

export type SkillItem = {
  name: string;
  level: number;
  category: string;
  summary: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  status: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type TopologyNode = {
  id: string;
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
};

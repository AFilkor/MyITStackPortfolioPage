import type { Language } from "@/lib/types";

type Dict = Record<string, Record<Language, string>>;

export const copy: Dict = {
  siteName: { en: "My IT Stack", hu: "Az Én IT Stack-em" },
  navHome: { en: "Home", hu: "Főoldal" },
  navDashboard: { en: "Dashboard", hu: "Irányítópult" },
  navDocker: { en: "Docker", hu: "Docker" },
  navGitHub: { en: "GitHub", hu: "GitHub" },
  navSkills: { en: "Skills", hu: "Készségek" },
  navArchitecture: { en: "Architecture", hu: "Architektúra" },
  navContact: { en: "Contact", hu: "Kapcsolat" },
  heroTitle: { en: "Infrastructure that feels alive.", hu: "Élőnek ható infrastruktúra." },
  heroSubtitle: {
    en: "IT Support Specialist | Home Lab Builder | Infrastructure Enthusiast",
    hu: "IT Támogatási Specialista | Home Lab Építő | Infrastruktúra Rajongó",
  },
  heroLead: {
    en: "A premium portfolio for the people who actually build, automate, monitor, and maintain systems.",
    hu: "Prémium portfólió azoknak, akik valóban építik, automatizálják, monitorozzák és üzemeltetik a rendszereket.",
  },
  heroResume: { en: "Resume", hu: "Önéletrajz" },
  heroConnect: { en: "Connect", hu: "Kapcsolódás" },
  liveInfra: { en: "Live Infrastructure", hu: "Élő Infrastruktúra" },
  dockerServices: { en: "Docker Services", hu: "Docker Szolgáltatások" },
  githubActivity: { en: "GitHub Activity", hu: "GitHub Aktivitás" },
  skillsCerts: { en: "Skills & Certifications", hu: "Készségek és Tanúsítványok" },
  architecture: { en: "Home Lab Architecture", hu: "Home Lab Architektúra" },
  contact: { en: "Contact", hu: "Kapcsolat" },
  statusOnline: { en: "Online", hu: "Elérhető" },
  statusDemo: { en: "Demo mode", hu: "Demó mód" },
  commandPalette: { en: "Command palette", hu: "Parancs paletta" },
  lastBackup: { en: "Last backup", hu: "Utolsó mentés" },
  internetLatency: { en: "Internet latency", hu: "Internet késleltetés" },
  availability: { en: "Availability", hu: "Elérhetőség" },
  sendMessage: { en: "Send message", hu: "Üzenet küldése" },
  workingOn: { en: "Currently maintaining", hu: "Jelenleg karbantartva" },
  fullyResponsive: { en: "Fully responsive", hu: "Teljesen reszponzív" },
};

export function t(key: keyof typeof copy, lang: Language) {
  return copy[key][lang];
}

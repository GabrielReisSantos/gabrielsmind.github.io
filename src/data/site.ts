export const profile = {
  name: "Gabriel Reis Santos",
  role: "Junior cybersecurity analyst",
  linkedin: "https://www.linkedin.com/in/gabrielreis1712",
  github: "https://github.com/GabrielReisSantos",
  medium: "https://medium.com/@gabrielreissantos",
  hackthebox: "https://profile.hackthebox.com/profile/019cbeff-c958-7184-b047-f0d25cc9dec8",
  scheduling: "https://calendly.com/agendagabrielreis/45min",
};

// Titles, dates, and summaries reflect the documents themselves.
export const reports = [
  {
    title: "APT34 threat intelligence",
    summary: "An OSINT report on APT34, its tactics and techniques, and defensive recommendations.",
    type: "Threat intelligence",
    year: "2025",
    details: "3 pages · 203 KB",
    pdf: "/reports/apt34-report.pdf",
    cover: "/reports/covers/apt34.png",
  },
  {
    title: "ANZ packet capture analysis",
    summary: "A Wireshark investigation of HTTP traffic, extracted files, and suspicious artifacts in a provided capture.",
    type: "Investigation",
    year: "2025",
    details: "5 pages · 1 MB",
    pdf: "/reports/report-anz.pdf",
    cover: "/reports/covers/report-anz.png",
  },
  {
    title: "Information risk management",
    summary: "A Boldi AG case study covering due care, due diligence, and options for managing information risk.",
    type: "Presentation",
    year: "2025",
    details: "7 slides · 300 KB",
    pdf: "/reports/pitch.pdf",
    cover: "/reports/covers/pitch.png",
  },
  {
    title: "Information risk assessment",
    summary: "Security concerns, confidentiality, integrity, and availability, with a comparison of risk assessment methods.",
    type: "Presentation",
    year: "2025",
    details: "8 slides · 245 KB",
    pdf: "/reports/presentation3.pdf",
    cover: "/reports/covers/presentation3.png",
  },
  {
    title: "Information security baselines",
    summary: "A presentation on maintaining an up-to-date security baseline, with recommendations for the Boldi AG case study.",
    type: "Presentation",
    year: "2025",
    details: "8 slides · 202 KB",
    pdf: "/reports/presentation4.pdf",
    cover: "/reports/covers/presentation4.png",
  },
];

export const projects = [
  {
    title: "CyberLab — Proxmox Cyber Range",
    text: "A segmented homelab with OPNsense, Cisco switching, WireGuard access, and an interactive network topology.",
    tags: ["Proxmox", "OPNsense", "WireGuard"],
    href: "/cyberlab/",
    linkLabel: "Explore the lab",
    label: "Infrastructure",
  },
  {
    title: "Cyber Academy",
    text: "Browser-based learning paths and simulations covering networking, investigation, and offensive and defensive security.",
    tags: ["Learning", "Simulation", "Investigation"],
    href: "/training/",
    linkLabel: "Open Academy",
    label: "Interactive training",
  },
  {
    title: "Proxmox cluster security lab",
    text: "A segmented lab with OPNsense firewalling, WireGuard administration, and an isolated malware research zone. Includes architecture and access-control notes.",
    tags: ["Proxmox", "OPNsense", "WireGuard"],
    href: "/projects/proxmox-cluster-security-lab/",
    linkLabel: "Read lab notes",
    label: "Infrastructure",
  },
  {
    title: "Enterprise defense",
    text: "A public repository exploring enterprise security architecture and defensive workflows.",
    tags: ["Security architecture", "Blue team"],
    href: "https://github.com/GabrielReisSantos/gabrielsmind_enterprise_defense",
    linkLabel: "View on GitHub",
    label: "Repository",
  },
  {
    title: "Home SOC lab",
    text: "A lab repository for working with logging, monitoring, detection, and investigation workflows.",
    tags: ["Monitoring", "Detection", "Investigation"],
    href: "https://github.com/GabrielReisSantos/MyhomeSOClab",
    linkLabel: "View on GitHub",
    label: "Repository",
  },
];

export const certifications = [
  { title: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco", detail: "2026", href: "https://www.credly.com/badges/fabf850f-cc6f-4eb7-b2bd-101328e81314", linkLabel: "View credential" },
  { title: "CompTIA Security+", issuer: "CompTIA", href: "https://www.credly.com/badges/dd60fec9-86c5-4de2-b068-2cffd888d92a", linkLabel: "View credential" },
  { title: "Security Operations Professional", issuer: "Palo Alto Networks", href: "https://www.credly.com/badges/ec43a042-4822-4e93-82c6-6c4ec3919f97", linkLabel: "View credential" },
  { title: "Microsoft Certified: Security Operations Analyst Associate", issuer: "Microsoft", detail: "SC-200", href: "https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/", linkLabel: "About certification" },
  { title: "Fortinet Certified Associate in Cybersecurity", issuer: "Fortinet", detail: "2025 · ID 54213480186S" },
  { title: "Penetration Testing, Threat Hunting, and Cryptography", issuer: "IBM", href: "https://www.credly.com/badges/dc3f0610-689b-4715-b0bf-4469ce63ef29", linkLabel: "View credential" },
];
export const achievements = [
  { title: "Zephyr", type: "Pro Lab", platform: "HTB Labs", date: "Mar 2026", status: "Verified" },
  { title: "Dante", type: "Pro Lab", platform: "HTB Labs", date: "Mar 2026", status: "Verified" },
];
export const htbProfile = "https://profile.hackthebox.com/profile/019cbeff-c958-7184-b047-f0d25cc9dec8";
export const development = [
  { title: "OSCP", issuer: "OffSec", status: "In progress" },
  { title: "GIAC GRID", issuer: "GIAC", status: "Planned" },
];

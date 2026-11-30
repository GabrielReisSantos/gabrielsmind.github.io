export const profile = {
  name: "Gabriel Reis Santos",
  role: "Junior cybersecurity analyst",
  email: "contact@gabrielsmind.io",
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
  {
    title: "CCNA",
    issuer: "Cisco",
    status: "Completed",
    year: "2025",
    summary: "Routing, switching, IP services, security fundamentals, and network troubleshooting.",
    href: "https://www.credly.com/badges/fabf850f-cc6f-4eb7-b2bd-101328e81314",
  },
  {
    title: "Fortinet Certified Associate in Cybersecurity",
    issuer: "Fortinet",
    status: "Completed",
    year: "2025",
    summary: "Cybersecurity fundamentals, threat awareness, and security operations concepts.",
    credentialId: "54213480186S",
  },
  {
    title: "HTB Pro Labs — Dante",
    issuer: "Hack The Box",
    status: "Completed",
    year: "March 2026",
    summary: "A practical lab covering enumeration, privilege escalation, internal networks, and Active Directory.",
    credentialId: "HTBCERT-1B9BEB9C29",
  },
];

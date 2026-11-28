import type { CoverageRow, Stage, TitledItem } from "./types";

export const ffpHero = {
  eyebrow: "How it works",
  title: "Find. Fix. Prove.",
  subtitle:
    "Three steps that take you from not knowing your cyber risks to being able to prove they are under control.",
};

export const stages: Stage[] = [
  {
    id: "find",
    label: "Find",
    accent: "find",
    summary: "Understand what could hurt your business, ranked by impact.",
    activities: [
      "Outside-in Cyber Risk Snapshot of what an attacker can see",
      "Vulnerability and process gap review",
      "Risks ranked by business impact, not just technical severity",
      "A fix plan with clear owners for every item",
    ],
    deliverableTitle: "The Cyber Risk Report",
    deliverables: [
      "Executive summary written for owners",
      "Top risks, ranked",
      "Findings with evidence and fix steps",
      "Compliance and DPDP gaps",
      "Prioritised fix plan",
    ],
  },
  {
    id: "fix",
    label: "Fix",
    accent: "fix",
    summary: "Close the gaps with your team, and keep them closed.",
    activities: [
      "Remediation sprints with your team",
      "Security tools deployed and run for you",
      "24x7 monitoring through our SOC partner on the Managed and Complete plans",
      "Retest of every fix",
      "Monthly review of progress and new risks",
    ],
    deliverableTitle: "Fix tracking",
    deliverables: ["Closure tracker", "Retest results", "Monthly progress report"],
  },
  {
    id: "prove",
    label: "Prove",
    accent: "prove",
    summary: "Show customers, auditors and your board that the work is done.",
    activities: [
      "Evidence collected as the work happens, not in a rush before an audit",
      "Evidence mapped to DPDP, ISO 27001 and SOC 2",
      "Board-ready summary",
      "Answers to customer security questionnaires",
    ],
    deliverableTitle: "The evidence pack",
    deliverables: [
      "Approved policies",
      "Test and retest results",
      "Configuration and monitoring evidence",
      "Training records",
      "Risk register",
      "Board report",
    ],
  },
];

export const timeline: TitledItem[] = [
  { title: "Snapshot", body: "A free outside-in look at your exposure and the top risks." },
  { title: "Scope", body: "Agree systems, people and priorities, with signed authorisation." },
  { title: "Baseline", body: "Process audit and technical testing to set your starting point." },
  { title: "Report", body: "Your Cyber Risk Report with ranked risks and a fix plan." },
  {
    title: "Fix and retest",
    body: "Remediation sprints, tools and monitoring, every fix retested.",
  },
  { title: "Evidence pack", body: "Proof mapped to DPDP, ISO 27001 and SOC 2, ready to share." },
];

export const coverage: CoverageRow[] = [
  {
    area: "Endpoint",
    find: "Device and patch review",
    fix: "EDR deployed and managed",
    prove: "Coverage and patch reports",
  },
  {
    area: "Network",
    find: "Infrastructure testing",
    fix: "Hardening and network detection",
    prove: "Retest results",
  },
  {
    area: "Identity and access",
    find: "Access and privilege review",
    fix: "MFA, SSO and access clean-up",
    prove: "Access review records",
  },
  {
    area: "Email and people",
    find: "Spoofing check and phishing test",
    fix: "SPF, DKIM, DMARC and training",
    prove: "Training and simulation records",
  },
  {
    area: "Data protection",
    find: "Data mapping and DLP review",
    fix: "Data controls and DLP",
    prove: "Data inventory and policies",
  },
  {
    area: "Cloud and SaaS",
    find: "Configuration review",
    fix: "Posture fixes and monitoring",
    prove: "Configuration evidence",
  },
  {
    area: "Application security",
    find: "Web, API and mobile testing",
    fix: "Fix guidance with your developers",
    prove: "Test and retest reports",
  },
  {
    area: "Detection and response",
    find: "Logging and alerting review",
    fix: "24x7 SOC and MDR through our partner",
    prove: "Monitoring and incident reports",
  },
  {
    area: "Exposure management",
    find: "Attack surface discovery",
    fix: "Vulnerability management",
    prove: "Exposure trend reports",
  },
  {
    area: "Governance and compliance",
    find: "Policy and risk gap review",
    fix: "Policies and risk register",
    prove: "ISO 27001 and SOC 2 evidence",
  },
  {
    area: "DPDP and privacy",
    find: "DPDP gap assessment",
    fix: "Consent management and notices",
    prove: "DPDP evidence and VDPO records",
  },
  {
    area: "Resilience",
    find: "Backup and continuity review",
    fix: "Backup, recovery and tabletop exercises",
    prove: "Recovery test results",
  },
];

export const planMapping = [
  {
    plan: "Foundation",
    stages: "Find",
    body: "Snapshot, process audit, technical audit and a quarterly risk report.",
    href: "/plans#foundation",
  },
  {
    plan: "Managed",
    stages: "Find + Fix",
    body: "Everything in Foundation, plus tools, 24x7 monitoring and hands-on fixes.",
    href: "/plans#managed",
  },
  {
    plan: "Complete",
    stages: "Find + Fix + Prove",
    body: "Everything in Managed, plus vCISO, VDPO, consent management and the evidence pack.",
    href: "/plans#complete",
  },
];

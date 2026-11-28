import type { ComparisonRow, FaqItem, Plan } from "./types";

export const plansHero = {
  eyebrow: "Plans",
  title: "Security as a Service, in three plans",
  subtitle:
    "Start with Find, add Fix, and finish with Prove. Every plan is a monthly subscription with one contract and one invoice.",
};

export const plans: Plan[] = [
  {
    id: "foundation",
    name: "Foundation",
    stage: "FIND",
    accent: "find",
    tagline: "Know your risks and what to fix first.",
    features: ["Cyber Risk Snapshot", "Process audit", "Technical audit", "Quarterly risk report"],
  },
  {
    id: "managed",
    name: "Managed",
    stage: "FIND + FIX",
    accent: "fix",
    badge: "Most popular",
    tagline: "Close the gaps and stay protected around the clock.",
    includesFrom: "Everything in Foundation, plus:",
    features: [
      "Security tools deployed and run",
      "24x7 monitoring through our SOC partner",
      "Manpower support for fixes and retests",
    ],
  },
  {
    id: "complete",
    name: "Complete",
    stage: "FIND + FIX + PROVE",
    accent: "prove",
    tagline: "Leadership, privacy and proof for customers and auditors.",
    includesFrom: "Everything in Managed, plus:",
    features: ["vCISO", "VDPO", "Consent management", "Audit-ready evidence pack"],
  },
];

export const comparison: ComparisonRow[] = [
  { feature: "Cyber Risk Snapshot", values: [true, true, true] },
  { feature: "Process audit", values: [true, true, true] },
  { feature: "Technical audit", values: [true, true, true] },
  { feature: "Quarterly risk report", values: [true, true, true] },
  { feature: "Security tools deployed and run", values: [false, true, true] },
  { feature: "24x7 monitoring through our SOC partner", values: [false, true, true] },
  { feature: "Manpower support for fixes and retests", values: [false, true, true] },
  { feature: "vCISO", values: [false, false, true] },
  { feature: "VDPO (outsourced data protection officer)", values: [false, false, true] },
  { feature: "Consent management", values: [false, false, true] },
  { feature: "Audit-ready evidence pack", values: [false, false, true] },
];

export const addOns = [
  "DLP",
  "Privileged access management",
  "Cloud security posture",
  "Network detection",
  "Web application firewall",
  "SAST and DAST",
  "Red teaming",
  "Mobile and API testing",
  "Executive protection",
  "Insurance readiness",
  "Customer questionnaire support",
  "Industry packs",
];

export const plansFaq: FaqItem[] = [
  {
    q: "Is the Cyber Risk Snapshot really free?",
    a: "Yes. The Snapshot is free and carries no obligation. It shows you the top risks we can see from outside your business and what to do next.",
  },
  {
    q: "Can we change plans later?",
    a: "Yes. You can move up or down between plans as your needs change. We will agree the change and the timing with you.",
  },
  {
    q: "Are security tools included?",
    a: "Core security tools are included on the Managed and Complete plans. Add-ons, such as DLP or red teaming, are quoted separately.",
  },
  {
    q: "How long is the contract?",
    a: "Terms are agreed after your first Cyber Risk Report, once we both understand the scope of work.",
  },
  {
    q: "Do prices include GST?",
    a: "No. Prices are quoted before GST, which is added at the applicable rate.",
  },
];

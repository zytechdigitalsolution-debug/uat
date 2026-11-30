import type { CardItem, ExplorerCategory, ExplorerService, FaqItem } from "./types";

export const homeHero = {
  title: "Find. Fix. Prove.",
  eyebrow: "Cyber security services in India, as a monthly subscription",
  subtitle:
    "Cyber security that ends with evidence, not just a report. We show you what could hurt your business, close the gaps with your team, and give you proof that it worked.",
  primary: { label: "Get a free Cyber Risk Snapshot", href: "/contact?service=snapshot" },
  secondary: { label: "See how it works", href: "/find-fix-prove" },
};

/** Illustrative only: shows the layout of a report, not real findings. */
export const exampleReport = {
  title: "Cyber Risk Report: example layout",
  caption: "Illustration of how findings are ranked. Your report reflects your own business.",
  risks: [
    { label: "Ransomware exposure", level: "High" },
    { label: "Customer data without controls", level: "High" },
    { label: "Spoofable company email", level: "Medium" },
    { label: "Staff phishing awareness", level: "Medium" },
  ] as { label: string; level: "High" | "Medium" }[],
};

export const facts = [
  { value: "3", label: "steps: Find, Fix, Prove" },
  { value: "7", label: "core services" },
  { value: "12", label: "areas of security covered" },
  { value: "24x7", label: "AI-driven SOC monitoring" },
];

export const about = {
  heading: "One partner, from first finding to final proof",
  problemTitle: "The problem",
  problem: [
    "Most growing businesses buy security in pieces. An audit from one firm. Tools from another. Monitoring from a third. Each delivers its part, and nobody owns the outcome.",
    "Then a customer sends a security questionnaire, an investor asks about controls, or a regulator asks for evidence, and there is no single, current proof that the risks were actually closed.",
  ],
  solutionTitle: "How we solve it",
  solution: [
    "Zytech owns the relationship and the result. We find your risks, work with your team to fix them, and collect evidence as the work happens.",
    "Specialist capabilities such as security tools and certification audits come from vetted partners, managed by us under one contract and one monthly invoice.",
  ],
};

export const focusAreas: CardItem[] = [
  {
    title: "Cyber risk assessment",
    body: "See what could hurt your business, ranked by impact, with a clear fix plan.",
    href: "/find-fix-prove#find",
    icon: "radar",
    accent: "find",
  },
  {
    title: "Process audit",
    body: "Review policies, access, vendors and incident readiness against good practice.",
    href: "/services#audit",
    icon: "clipboard",
    accent: "find",
  },
  {
    title: "Technical testing",
    body: "Penetration testing of web apps, networks, APIs, mobile apps and cloud.",
    href: "/services#testing",
    icon: "bug",
    accent: "find",
  },
  {
    title: "Managed monitoring",
    body: "AI-driven SOC and MDR around the clock, with us accountable.",
    href: "/services#managed",
    icon: "activity",
    accent: "fix",
  },
  {
    title: "Security tools",
    body: "EDR, email security, MFA, backup and more, deployed and run on subscription.",
    href: "/services#tools",
    icon: "wrench",
    accent: "fix",
  },
  {
    title: "vCISO and vDPO",
    body: "Part-time security leadership and an outsourced data protection officer.",
    href: "/services#people",
    icon: "userCheck",
    accent: "prove",
  },
  {
    title: "DPDP and privacy",
    body: "DPDP compliance: data mapping, consent management and breach readiness.",
    href: "/services#people",
    icon: "fileLock",
    accent: "prove",
  },
  {
    title: "Cloud and SaaS security",
    body: "Configuration review and posture monitoring for your cloud and SaaS apps.",
    href: "/services#testing",
    icon: "cloud",
    accent: "find",
  },
  {
    title: "AI security",
    body: "Use AI safely, test your AI apps, and use AI to defend faster.",
    href: "/ai-services",
    icon: "sparkles",
    accent: "fix",
  },
];

export const explorerTabs: { id: "all" | ExplorerCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "audit", label: "Audit and compliance" },
  { id: "technical", label: "Technical audit" },
  { id: "managed", label: "Managed security" },
  { id: "tools", label: "Tools" },
  { id: "leadership", label: "Leadership and privacy" },
  { id: "ai", label: "AI services" },
];

export const explorerServices: ExplorerService[] = [
  {
    title: "Process audit",
    body: "Policies, access, vendors and incident readiness reviewed against good practice.",
    category: "audit",
    href: "/services#audit",
    icon: "clipboard",
  },
  {
    title: "ISO 27001 and SOC 2 readiness",
    body: "Get ready for certification, with audit partners for the certification itself.",
    category: "audit",
    href: "/services#audit",
    icon: "badgeCheck",
  },
  {
    title: "Customer questionnaire support",
    body: "Accurate, evidence-backed answers to customer security questionnaires.",
    category: "audit",
    href: "/services#audit",
    icon: "fileText",
  },
  {
    title: "Web application testing",
    body: "Penetration testing of your web apps for real, exploitable weaknesses.",
    category: "technical",
    href: "/services#testing",
    icon: "globe",
  },
  {
    title: "Network and cloud testing",
    body: "Infrastructure testing and cloud configuration review.",
    category: "technical",
    href: "/services#testing",
    icon: "network",
  },
  {
    title: "Red teaming and phishing tests",
    body: "Realistic attack simulations, always with signed authorisation.",
    category: "technical",
    href: "/services#testing",
    icon: "target",
  },
  {
    title: "24x7 AI-driven SOC and MDR",
    body: "AI-driven SOC monitoring and response, around the clock.",
    category: "managed",
    href: "/services#managed",
    icon: "activity",
  },
  {
    title: "Vulnerability management",
    body: "Continuous scanning, prioritised fixes and retests.",
    category: "managed",
    href: "/services#managed",
    icon: "scan",
  },
  {
    title: "Incident response retainer",
    body: "Expert help on call when something goes wrong.",
    category: "managed",
    href: "/services#managed",
    icon: "siren",
  },
  {
    title: "EDR and email security",
    body: "Endpoint protection and anti-phishing, deployed and managed.",
    category: "tools",
    href: "/services#tools",
    icon: "shield",
  },
  {
    title: "MFA, SSO and password manager",
    body: "Stronger identity controls for every user.",
    category: "tools",
    href: "/services#tools",
    icon: "key",
  },
  {
    title: "Backup and recovery",
    body: "Tested backups so you can recover from ransomware.",
    category: "tools",
    href: "/services#tools",
    icon: "database",
  },
  {
    title: "vCISO",
    body: "Part-time security leadership for your board and team.",
    category: "leadership",
    href: "/services#people",
    icon: "userCheck",
  },
  {
    title: "vDPO and DPDP compliance",
    body: "Outsourced data protection officer and DPDP readiness.",
    category: "leadership",
    href: "/services#people",
    icon: "fileLock",
  },
  {
    title: "Security awareness training",
    body: "Practical training that changes how staff respond to threats.",
    category: "leadership",
    href: "/services#people",
    icon: "graduationCap",
  },
  {
    title: "AI use policy and shadow AI",
    body: "Guidance for staff and controls on data sent to AI tools.",
    category: "ai",
    href: "/ai-services",
    icon: "sparkles",
  },
  {
    title: "AI app and chatbot testing",
    body: "Testing for prompt injection and data exposure.",
    category: "ai",
    href: "/ai-services",
    icon: "bot",
  },
  {
    title: "AI-driven phishing simulation",
    body: "Simulations across email, QR codes and SMS.",
    category: "ai",
    href: "/ai-services",
    icon: "mail",
  },
];

export const audiences = [
  {
    title: "Owners and founders",
    body: "A clear view of cyber risk in business terms, and proof you can show customers and investors.",
    icon: "briefcase",
  },
  {
    title: "IT and security teams",
    body: "Extra hands, specialist skills and 24x7 cover, without hiring a full security team.",
    icon: "server",
  },
  {
    title: "Compliance and legal",
    body: "DPDP, ISO 27001 and SOC 2 readiness with evidence mapped to each requirement.",
    icon: "scale",
  },
  {
    title: "Finance and operations",
    body: "One contract and one monthly invoice, plus protection against payment fraud.",
    icon: "wallet",
  },
] as const;

export const industries = [
  { label: "Finance and fintech", icon: "landmark" },
  { label: "Healthcare", icon: "heartPulse" },
  { label: "Software and SaaS", icon: "code" },
  { label: "Education", icon: "graduationCap" },
  { label: "Retail", icon: "shoppingBag" },
  { label: "Manufacturing", icon: "factory" },
] as const;

export const partnerTypes: CardItem[] = [
  {
    title: "Cloud and hosting providers",
    body: "Secure infrastructure for your applications and data.",
    icon: "cloud",
  },
  {
    title: "Security tool vendors and distributors",
    body: "Endpoint, email, identity, backup and more.",
    icon: "wrench",
  },
  {
    title: "Consent management platforms",
    body: "Consent collection and records for DPDP.",
    icon: "checkSquare",
  },
  {
    title: "Audit and certification firms",
    body: "Independent certification for ISO 27001, SOC 2 and ISO 42001.",
    icon: "badgeCheck",
  },
  {
    title: "Incident response specialists",
    body: "Forensics and recovery when an incident happens.",
    icon: "siren",
  },
  {
    title: "Threat intelligence providers",
    body: "Early warning of threats that target your business.",
    icon: "radar",
  },
];

export const homeFaq: FaqItem[] = [
  {
    q: "What is Security as a Service?",
    a: "Instead of buying audits, tools and monitoring separately, you pay one monthly subscription. We find your risks, fix them with your team, run the tools and monitoring, and give you evidence that it all works.",
  },
  {
    q: "What is the free Cyber Risk Snapshot?",
    a: "A short, outside-in review of what an attacker could see about your business, such as exposed systems and email spoofing risks. You get a summary of the top risks and what to do next. There is no charge and no obligation.",
  },
  {
    q: "Do you replace our IT team?",
    a: "No. We work alongside your IT team or provider. We bring security expertise, tools and 24x7 monitoring, and we help your team close the gaps.",
  },
  {
    q: "Who actually does the work?",
    a: "Zytech owns the relationship and the outcome. Our team leads assessments, fixes and reporting. Our AI-driven SOC monitors you around the clock, and vetted partners deliver specialist capabilities such as security tools and certification audits, all managed by us under one contract.",
  },
  {
    q: "Can you help us with DPDP compliance?",
    a: "Yes. We run DPDP gap assessments and data mapping, set up consent management and breach notification readiness, and can act as your outsourced data protection officer (vDPO).",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on your size and the plan you choose. Contact us for pricing. The Cyber Risk Snapshot is free.",
  },
];

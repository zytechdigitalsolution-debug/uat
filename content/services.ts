import type { ServiceGroup } from "./types";

export const servicesHero = {
  eyebrow: "Services",
  title: "Cyber security services for growing businesses in India",
  subtitle:
    "Audits, penetration testing, managed SOC, security tools, vCISO and DPDP compliance, delivered as one service with one owner.",
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "audit",
    title: "Audit and compliance",
    icon: "clipboard",
    accent: "find",
    intro: "Know where you stand, and be ready when customers, investors or regulators ask.",
    items: [
      {
        title: "Process audit",
        body: "Policies, access, vendors, change and incident handling reviewed against good practice.",
      },
      {
        title: "Risk assessment and register",
        body: "Risks identified, scored by business impact and tracked in a living register.",
      },
      {
        title: "ISO 27001 and SOC 2 readiness",
        body: "Gap analysis, policies and evidence, with audit partners for certification.",
      },
      {
        title: "Sector readiness for finance",
        body: "Controls mapped to RBI and SEBI expectations for regulated entities.",
      },
      {
        title: "Third-party risk review",
        body: "Assess the vendors and suppliers who handle your data or systems.",
      },
      {
        title: "Customer security questionnaire support",
        body: "Accurate answers backed by evidence, so deals are not held up.",
      },
      {
        title: "Cyber insurance readiness",
        body: "Put the controls insurers ask about in place, and document them.",
      },
      {
        title: "Board and investor reporting",
        body: "Clear, regular reporting on cyber risk in business terms.",
      },
    ],
  },
  {
    id: "testing",
    title: "Technical audit and testing",
    icon: "bug",
    accent: "find",
    intro: "Cyber resilience testing that finds real, exploitable weaknesses before attackers do.",
    items: [
      {
        title: "Web application testing",
        body: "Penetration testing of your web applications and portals.",
      },
      {
        title: "Network and infrastructure testing",
        body: "Internal and external testing of servers, firewalls and networks.",
      },
      {
        title: "API and mobile app testing",
        body: "Testing of APIs and Android and iOS apps for data exposure and abuse.",
      },
      {
        title: "Cloud configuration review",
        body: "Review of AWS, Azure, Google Cloud and SaaS settings against best practice.",
      },
      {
        title: "Red teaming",
        body: "Goal-based attack simulation that tests people, process and technology together.",
      },
      {
        title: "Phishing and social engineering tests",
        body: "Realistic simulations that measure and improve how staff respond.",
      },
      {
        title: "Continuous testing",
        body: "Ongoing testing as your systems change, not once a year.",
      },
      {
        title: "Business continuity, disaster recovery and tabletop exercises",
        body: "Test your plans and your team before a real incident does.",
      },
    ],
    note: "Every test starts with a signed authorisation from you.",
  },
  {
    id: "managed",
    title: "Managed security and monitoring",
    icon: "activity",
    accent: "fix",
    intro: "Round-the-clock protection, run for you, with Zytech accountable for the outcome.",
    items: [
      {
        title: "24x7 AI-driven SOC and MDR",
        body: "AI-driven SOC monitoring, detection and response, around the clock.",
      },
      {
        title: "Endpoint protection (EDR)",
        body: "Modern endpoint detection and response on every device.",
      },
      {
        title: "Email security",
        body: "Anti-phishing plus SPF, DKIM and DMARC so your domain cannot be spoofed.",
      },
      {
        title: "Vulnerability management",
        body: "Regular scanning, prioritised fixes and verified closure.",
      },
      {
        title: "Attack surface and dark-web monitoring",
        body: "Watch for exposed systems and leaked credentials.",
      },
      {
        title: "Incident response retainer",
        body: "Specialist help on call when something goes wrong.",
      },
      {
        title: "Patching and hardening",
        body: "Keep systems updated and configured securely.",
      },
      {
        title: "Backup and recovery",
        body: "Backups that are protected, monitored and tested.",
      },
    ],
  },
  {
    id: "people",
    title: "Leadership, privacy and people",
    icon: "userCheck",
    accent: "prove",
    intro: "Senior security and privacy leadership without a full-time hire.",
    items: [
      {
        title: "vCISO",
        body: "A virtual chief information security officer for strategy, reporting and decisions.",
      },
      {
        title: "VDPO",
        body: "An outsourced data protection officer to meet DPDP obligations.",
      },
      {
        title: "DPDP gap assessment and data mapping",
        body: "Find what personal data you hold, where it goes, and what needs to change.",
      },
      {
        title: "Consent management",
        body: "Collect, record and honour consent, with our consent platform partners.",
      },
      {
        title: "Breach notification readiness",
        body: "Know who to tell, what to say and how fast, before you need to.",
      },
      {
        title: "Security awareness training",
        body: "Short, practical training that staff actually remember.",
      },
      {
        title: "Manpower support",
        body: "Skilled people to help your team carry out fixes and retests.",
      },
      {
        title: "Executive and payment fraud protection",
        body: "Protect leaders and finance teams from impersonation and payment fraud.",
      },
    ],
  },
];

export const toolsGroup = {
  id: "tools",
  title: "Security tools on subscription",
  intro:
    "Proven tools from our vendor partners, deployed, configured and run for you. Included on the Managed and Complete plans; specialist tools are available as add-ons.",
  tools: [
    "EDR and XDR",
    "Antivirus",
    "SIEM and log management",
    "SOAR",
    "DLP",
    "Email security",
    "MFA and SSO",
    "Privileged access management",
    "Password manager",
    "Backup and recovery",
    "Vulnerability scanner",
    "Web application firewall",
    "Cloud security posture",
    "CASB",
    "Mobile device management",
    "DNS and web filtering",
    "Network detection",
    "Attack surface monitoring",
    "GRC and evidence workspace",
    "Consent management platform",
  ],
};

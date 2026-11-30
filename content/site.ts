import type { LinkItem } from "./types";

/**
 * ALL placeholders that need real data live here.
 * Search the codebase for "[" + "CITY" etc. should only ever find this file.
 * Replace each bracketed value before launch.
 */
export const placeholders = {
  city: "[CITY]",
  email: "contact@zytechdigitalsolutions.com",
  /** Leave phone or address empty ("") to hide it everywhere on the site. */
  phone: "" as string,
  address: "" as string,
  legalCompanyName: "Zytech Digital Solution Private Limited",
  cin: "[CIN]",
  founderName: "[FOUNDER NAME]",
  leaderName: "[LEADER NAME]",
  leaderRole: "[LEADER ROLE]",
} as const;

/** True while a value is still a bracketed placeholder. Used to avoid broken mailto/tel links. */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

export const site = {
  name: "Zytech",
  tagline: "Find. Fix. Prove.",
  description:
    "Cyber security services in India for growing businesses: find your cyber risks, fix them, and prove the fixes worked, on a monthly Security as a Service subscription.",
  /** Set NEXT_PUBLIC_SITE_URL in the environment. Used for canonical URLs, sitemap and OG tags. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_IN",
  contact: {
    email: placeholders.email,
    phone: placeholders.phone,
    address: placeholders.address,
    city: placeholders.city,
    responseTime: "We reply within one working day.",
  },
  legal: {
    companyName: placeholders.legalCompanyName,
    cin: placeholders.cin,
  },
  people: {
    founder: { name: placeholders.founderName, role: "Founder" },
    leader: { name: placeholders.leaderName, role: placeholders.leaderRole },
  },
  pricingNote: "Contact us for pricing",
} as const;

/**
 * DPDP Act key dates and penalty, kept in ONE place.
 * TODO(before launch): verify the commencement date and maximum penalty against the
 * current official DPDP Rules notified by MeitY (https://www.meity.gov.in) and update here.
 */
export const DPDP = {
  obligationsDate: "13\u00a0May 2027",
  maxPenalty: "Rs 250 crore",
  get statement() {
    return `The main obligations of the Digital Personal Data Protection Act take effect on ${this.obligationsDate}, and penalties can reach ${this.maxPenalty}.`;
  },
} as const;

export const primaryCta = {
  label: "Get a free Cyber Risk Snapshot",
  href: "/contact?service=snapshot",
} as const;

export const servicesMenu: (LinkItem & { description: string })[] = [
  {
    label: "Audit and compliance",
    href: "/services#audit",
    description: "Process audit, risk register, ISO 27001 and SOC 2 readiness",
  },
  {
    label: "Technical audit and testing",
    href: "/services#testing",
    description: "Penetration testing, red teaming, cloud review",
  },
  {
    label: "Managed security",
    href: "/services#managed",
    description: "24x7 SOC and MDR, EDR, email security",
  },
  {
    label: "Security tools",
    href: "/services#tools",
    description: "Tools on subscription, deployed and run for you",
  },
  {
    label: "Leadership, privacy and people",
    href: "/services#people",
    description: "vCISO, VDPO, DPDP compliance, training",
  },
  { label: "AI services", href: "/ai-services", description: "Use AI safely and defend faster" },
];

export const mainNav: LinkItem[] = [
  { label: "Find. Fix. Prove.", href: "/find-fix-prove" },
  { label: "Services", href: "/services" },
  { label: "AI services", href: "/ai-services" },
  { label: "Plans", href: "/plans" },
  { label: "About", href: "/about" },
];

export const footerNav: { heading: string; links: LinkItem[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "How it works", href: "/find-fix-prove" },
      { label: "Plans", href: "/plans" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Audit and compliance", href: "/services#audit" },
      { label: "Technical testing", href: "/services#testing" },
      { label: "Managed security", href: "/services#managed" },
      { label: "Security tools", href: "/services#tools" },
      { label: "vCISO, VDPO and DPDP", href: "/services#people" },
      { label: "AI services", href: "/ai-services" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
];

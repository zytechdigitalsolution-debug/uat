import type { FaqItem, TitledItem } from "./types";

export const contactHero = {
  eyebrow: "Contact",
  title: "Start with a free Cyber Risk Snapshot",
  subtitle:
    "Tell us a little about your business. We will reply within one working day to arrange your Snapshot or answer your questions.",
};

export const companySizes = ["1-10", "11-50", "51-200", "201-1000", "1000+"] as const;

export const industryOptions = [
  "Finance and fintech",
  "Healthcare",
  "Software and SaaS",
  "Education",
  "Retail and e-commerce",
  "Manufacturing",
  "Other",
] as const;

/** `value` is used in the query string, e.g. /contact?service=managed */
export const serviceOptions = [
  { value: "snapshot", label: "Free Cyber Risk Snapshot" },
  { value: "foundation", label: "Foundation plan" },
  { value: "managed", label: "Managed plan" },
  { value: "complete", label: "Complete plan" },
  { value: "audit", label: "Process or technical audit" },
  { value: "vciso", label: "vCISO or VDPO" },
  { value: "dpdp", label: "DPDP readiness" },
  { value: "ai", label: "AI services" },
  { value: "other", label: "Something else" },
] as const;

export const formMessages = {
  success: "Thank you. We will reply within one working day.",
  error: "Sorry, we could not send your message just now.",
  errorFallback: "Please try again, or email us directly at",
  rateLimited: "Too many requests. Please wait a few minutes and try again.",
};

export const nextSteps: TitledItem[] = [
  { title: "We reply", body: "Within one working day, to understand your business and goals." },
  {
    title: "Your Snapshot",
    body: "We review what an attacker can see from outside, with your permission.",
  },
  {
    title: "Your plan",
    body: "We walk you through the top risks and recommend a plan. No obligation.",
  },
];

export const contactFaq: FaqItem[] = [
  {
    q: "What do you need from us for the Snapshot?",
    a: "Your company name, website and main email domain, plus your written permission. The Snapshot looks only at what is visible from outside.",
  },
  {
    q: "Is there any cost or commitment?",
    a: "No. The Snapshot is free and there is no obligation to buy a plan.",
  },
  {
    q: "What happens to the details I send?",
    a: "We use them only to respond to your enquiry. See our privacy policy for how long we keep them and how to ask us to delete them.",
  },
];

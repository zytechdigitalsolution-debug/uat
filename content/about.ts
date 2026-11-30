import type { CardItem } from "./types";
import { site } from "./site";

export const aboutHero = {
  eyebrow: "About Zytech",
  title: "Cyber security you can prove",
  subtitle:
    "We help growing businesses in India find their cyber risks, fix them, and prove the fixes worked.",
};

export const mission = {
  title: "Our mission",
  body: "Make professional cyber security simple, affordable and provable for every growing business in India.",
};

export const vision = {
  title: "Our vision",
  body: "A country where businesses of every size can show, not just claim, that they protect their customers' data.",
};

export const values: CardItem[] = [
  {
    title: "Evidence over opinion",
    body: "We back every finding and every fix with evidence you can show others.",
    icon: "fileCheck",
    accent: "prove",
  },
  {
    title: "Risk before tools",
    body: "We start with what could hurt your business, then choose the tools that reduce it.",
    icon: "radar",
    accent: "find",
  },
  {
    title: "Own the outcome",
    body: "One team accountable for the result, even when partners deliver part of the work.",
    icon: "target",
    accent: "fix",
  },
  {
    title: "Plain language",
    body: "No jargon. You will always know what the risk is and what we are doing about it.",
    icon: "messageSquare",
    accent: "ink",
  },
];

export const model = {
  title: "Our model",
  body: [
    "Our team leads every engagement: assessments, fix plans, reporting and your relationship with us.",
    "Vetted partners deliver specialist capabilities such as 24x7 SOC and MDR, security tools, consent platforms and certification audits. We select them, manage them and stay accountable for their work.",
  ],
  points: [
    "One team accountable",
    "Vetted specialist partners",
    "One contract",
    "One monthly invoice",
  ],
};

/** People with an empty name are left out; the section is hidden when nobody is listed. */
export const leadership = [
  { name: site.people.founder.name, role: site.people.founder.role },
  { name: site.people.leader.name, role: site.people.leader.role },
].filter((p) => p.name !== "");

export const registeredDetails = [
  { label: "Legal name", value: site.legal.companyName },
  { label: "CIN", value: site.legal.cin },
  { label: "Registered address", value: site.contact.address },
].filter((d) => d.value !== "");

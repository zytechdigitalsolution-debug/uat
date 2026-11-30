import type { TitledItem } from "./types";

export const aiHero = {
  eyebrow: "AI services",
  title: "Use AI safely and defend faster with it.",
  subtitle:
    "Your teams already use AI. We help you set the rules, test your AI apps, and use AI to strengthen your defences, with people making the decisions.",
};

export const securityForAi: { title: string; intro: string; items: TitledItem[] } = {
  title: "Security for your AI",
  intro: "Adopt AI without leaking data or creating new ways in.",
  items: [
    {
      title: "AI use policy and staff guidance",
      body: "Clear rules on which AI tools staff can use, and for what.",
    },
    {
      title: "Shadow AI discovery and data leakage controls",
      body: "Find the AI tools in use and control what data goes into them.",
    },
    {
      title: "Testing AI apps and chatbots",
      body: "Test for prompt injection and data exposure before customers find the gaps.",
    },
    {
      title: "AI vendor and model risk review",
      body: "Assess AI vendors and models for security, privacy and contract risk.",
    },
    {
      title: "ISO 42001 readiness",
      body: "Prepare your AI management system, with audit partners for certification.",
    },
  ],
};

export const aiForSecurity: { title: string; intro: string; items: TitledItem[] } = {
  title: "AI for your security",
  intro: "Use AI to spot threats sooner and train people better.",
  items: [
    {
      title: "AI-assisted alert triage",
      body: "Our AI-driven SOC sorts and prioritises alerts, so analysts act on real threats faster.",
    },
    {
      title: "AI-driven phishing simulation",
      body: "Realistic simulations across email, QR codes and SMS.",
    },
    {
      title: "Deepfake and payment fraud awareness",
      body: "Prepare leaders and finance teams for voice and video impersonation.",
    },
  ],
};

export const aiPrinciple = {
  title: "People decide. AI assists.",
  body: "AI speeds up analysis and simulation. Decisions about your business, your systems and your people are always made by people.",
};

export const aiEntryOffer = {
  title: "Start with an AI risk snapshot",
  body: "A short review of how AI is used in your business today, where data could leak, and the first steps to take.",
  cta: { label: "Ask for an AI risk snapshot", href: "/contact?service=ai" },
};

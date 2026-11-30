import Link from "next/link";
import { Bot, Check, ShieldCheck, Users } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import {
  aiEntryOffer,
  aiForSecurity,
  aiHero,
  aiPrinciple,
  securityForAi,
} from "@/content/ai-services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI security services: use AI safely and defend faster",
  description:
    "AI security services for businesses in India: AI use policy, shadow AI controls, prompt injection testing for chatbots, ISO 42001 readiness, and AI-assisted SOC triage and phishing simulation.",
  path: "/ai-services",
});

const columns = [
  {
    data: securityForAi,
    icon: ShieldCheck,
    accent: "border-t-find",
    iconClass: "bg-find/10 text-find",
  },
  { data: aiForSecurity, icon: Bot, accent: "border-t-fix", iconClass: "bg-fix/10 text-fix" },
];

export default function AiServicesPage() {
  return (
    <>
      <Hero
        eyebrow={aiHero.eyebrow}
        title={aiHero.title}
        subtitle={aiHero.subtitle}
        actions={[aiEntryOffer.cta]}
      />

      <Section labelledBy="ai-cols-title">
        <h2 id="ai-cols-title" className="sr-only">
          Our AI services
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {columns.map(({ data, icon: IconCmp, accent, iconClass }) => (
            <section
              key={data.title}
              aria-labelledby={`${data.title}-h`.replace(/\s+/g, "-")}
              className={`rounded-2xl border border-t-4 border-rule bg-white p-7 shadow-sm md:p-8 ${accent}`}
            >
              <span
                className={`inline-flex size-12 items-center justify-center rounded-xl ${iconClass}`}
              >
                <IconCmp className="size-6" aria-hidden="true" />
              </span>
              <h3 id={`${data.title}-h`.replace(/\s+/g, "-")} className="mt-4 text-2xl font-bold">
                {data.title}
              </h3>
              <p className="mt-2 text-muted">{data.intro}</p>
              <ul className="mt-6 space-y-4">
                {data.items.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-prove" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>

      <Section tone="dark" labelledBy="principle-title">
        <div className="mx-auto max-w-3xl text-center">
          <Users className="mx-auto size-10 text-prove-bright" aria-hidden="true" />
          <p className="mt-4 text-sm font-semibold tracking-wide text-fix-bright uppercase">
            Our principle
          </p>
          <h2 id="principle-title" className="mt-2 text-4xl font-bold md:text-5xl">
            {aiPrinciple.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-soft">{aiPrinciple.body}</p>
        </div>
      </Section>

      <Section tone="grey" labelledBy="ai-offer-title">
        <div className="flex flex-col gap-6 rounded-2xl border border-t-4 border-rule border-t-prove bg-white p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-prove uppercase">Entry offer</p>
            <h2 id="ai-offer-title" className="mt-1 text-3xl font-bold">
              {aiEntryOffer.title}
            </h2>
            <p className="mt-3 text-lg text-muted">{aiEntryOffer.body}</p>
          </div>
          <Link href={aiEntryOffer.cta.href} className="btn shrink-0 btn-primary">
            {aiEntryOffer.cta.label}
          </Link>
        </div>
      </Section>

      <CTABand />
    </>
  );
}

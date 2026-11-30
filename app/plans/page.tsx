import { Plus } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { CTABand } from "@/components/CTABand";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Hero } from "@/components/Hero";
import { PlanCard } from "@/components/PlanCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { addOns, comparison, plans, plansFaq, plansHero } from "@/content/plans";
import { primaryCta, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Plans: Security as a Service subscriptions",
  description:
    "Compare Zytech's Foundation, Managed and Complete cyber security plans: risk assessment, managed SOC monitoring, security tools, vCISO, vDPO and DPDP evidence. Contact us for pricing.",
  path: "/plans",
});

export default function PlansPage() {
  return (
    <>
      <Hero
        eyebrow={plansHero.eyebrow}
        title={plansHero.title}
        subtitle={plansHero.subtitle}
        actions={[primaryCta]}
      />

      <Section tone="grey" labelledBy="plans-list-title">
        <h2 id="plans-list-title" className="sr-only">
          Our plans
        </h2>
        <ul className="grid gap-6 pt-2 lg:grid-cols-3">
          {plans.map((p) => (
            <li key={p.id} className="scroll-mt-32">
              <PlanCard plan={p} />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">{site.pricingNote}. Prices are quoted before GST.</p>
      </Section>

      <Section labelledBy="compare-title">
        <SectionHeading id="compare-title" eyebrow="Compare" title="What each plan includes" />
        <ComparisonTable
          caption="Plan comparison: features included in Foundation, Managed and Complete"
          columns={plans.map((p) => p.name)}
          rows={comparison.map((r) => ({ label: r.feature, values: r.values }))}
        />
      </Section>

      <Section tone="grey" labelledBy="addons-title">
        <SectionHeading
          id="addons-title"
          eyebrow="Add-ons"
          title="Add what your business needs"
          intro="Available on any plan and quoted separately."
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((a) => (
            <li
              key={a}
              className="flex items-center gap-2 rounded-lg border border-rule bg-white px-4 py-3 font-medium"
            >
              <Plus className="size-4 shrink-0 text-fix" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="plans-faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading id="plans-faq-title" eyebrow="FAQ" title="Questions about plans" />
          <Accordion items={plansFaq} />
        </div>
      </Section>

      <CTABand />
    </>
  );
}

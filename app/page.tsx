import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { Card } from "@/components/Card";
import { CTABand } from "@/components/CTABand";
import { FindFixProveTitle, Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { PlanCard } from "@/components/PlanCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { stages } from "@/content/find-fix-prove";
import {
  about,
  audiences,
  exampleReport,
  facts,
  focusAreas,
  homeFaq,
  homeHero,
  industries,
  partnerTypes,
} from "@/content/home";
import { plans } from "@/content/plans";
import { accentSolidBg } from "@/lib/accent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Zytech: Cyber security services in India | Find. Fix. Prove.",
  description:
    "Cyber security services in India for growing businesses. Find your cyber risks, fix them with managed SOC, vCISO and DPDP compliance support, and prove it with evidence.",
  path: "/",
  absoluteTitle: true,
});

function ExampleReportCard() {
  return (
    <figure className="rounded-2xl border border-white/15 bg-white p-6 text-ink shadow-2xl sm:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-rule pb-4">
        <p className="font-heading text-lg font-semibold">{exampleReport.title}</p>
        <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
          Example
        </span>
      </div>
      <p className="mt-4 text-xs font-semibold tracking-wide text-muted uppercase">
        Top risks, ranked by business impact
      </p>
      <ol className="mt-3 space-y-2.5">
        {exampleReport.risks.map((r) => (
          <li
            key={r.label}
            className="flex items-center justify-between gap-3 rounded-lg border border-rule px-4 py-3"
          >
            <span className="font-medium">{r.label}</span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                r.level === "High" ? "bg-fix/10 text-fix-hover" : "bg-find/10 text-find"
              }`}
            >
              {r.level}
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs text-muted">{exampleReport.caption}</figcaption>
    </figure>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero
        size="lg"
        eyebrow={homeHero.eyebrow}
        title={<FindFixProveTitle />}
        subtitle={homeHero.subtitle}
        actions={[homeHero.primary, { ...homeHero.secondary, variant: "outline" }]}
        aside={<ExampleReportCard />}
      />

      {/* Facts strip */}
      <section aria-label="Zytech at a glance" className="relative z-10 bg-surface pt-px">
        <div className="container-content">
          <dl className="-mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-rule bg-rule shadow-[0_24px_50px_-28px_rgb(23_24_27/0.45)] md:grid-cols-4">
            {facts.map((f) => (
              <div
                key={f.label}
                className="flex flex-col-reverse justify-end bg-white px-6 py-7 md:px-8"
              >
                <dt className="mt-1 text-sm text-muted md:text-base">{f.label}</dt>
                <dd className="font-heading text-3xl font-bold text-fix md:text-4xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About */}
      <Section tone="grey" labelledBy="about-title">
        <SectionHeading id="about-title" eyebrow="Why Zytech" title={about.heading} />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-rule bg-white p-8 md:p-10">
            <h3 className="text-2xl font-semibold">{about.problemTitle}</h3>
            {about.problem.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="on-dark rounded-2xl hero-bg p-8 text-white md:p-10">
            <h3 className="text-2xl font-semibold">{about.solutionTitle}</h3>
            {about.solution.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-soft">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Focus areas */}
      <Section labelledBy="focus-title">
        <SectionHeading
          id="focus-title"
          eyebrow="What we do"
          title="Nine areas we focus on"
          intro="From the first risk assessment to managed SOC monitoring and DPDP compliance, every service connects to the same goal: less risk, with proof."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((c) => (
            <li key={c.title}>
              <Card {...c} />
            </li>
          ))}
        </ul>
      </Section>

      {/* Find. Fix. Prove. */}
      <Section tone="dark" labelledBy="ffp-title">
        <SectionHeading
          id="ffp-title"
          dark
          eyebrow="How it works"
          title={<FindFixProveTitle />}
          intro="Three steps, one partner, and evidence at the end."
        />
        <ol className="grid gap-5 md:grid-cols-3">
          {stages.map((s, i) => (
            <li key={s.id} className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <span
                className={`inline-flex size-10 items-center justify-center rounded-full font-heading font-bold text-white ${accentSolidBg[s.accent]}`}
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-2xl font-bold">{s.label}</h3>
              <p className="mt-2 text-soft">{s.summary}</p>
              <p className="mt-4 text-sm text-soft">
                <span className="font-semibold text-white">You get: </span>
                {s.deliverableTitle}
              </p>
            </li>
          ))}
        </ol>
        <Link href="/find-fix-prove" className="mt-10 btn btn-outline-light">
          See how it works <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Section>

      {/* Services explorer */}
      <Section labelledBy="explorer-title">
        <SectionHeading
          id="explorer-title"
          eyebrow="Services"
          title="Explore our services"
          intro="Penetration testing, managed SOC, security tools, vCISO, DPDP compliance and AI security. Choose a category to filter."
        />
        <ServicesExplorer />
      </Section>

      {/* Who we serve */}
      <Section tone="grey" labelledBy="serve-title">
        <SectionHeading
          id="serve-title"
          eyebrow="Who we serve"
          title="Built for growing businesses and the people who run them"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <li key={a.title} className="lift rounded-2xl border border-rule bg-white p-6">
              <Icon name={a.icon} className="size-6 text-find" />
              <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{a.body}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 text-xl font-semibold">Industries</h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {industries.map((ind) => (
            <li
              key={ind.label}
              className="flex lift flex-col items-center gap-2 rounded-2xl border border-rule bg-white px-3 py-5 text-center text-sm font-medium"
            >
              <Icon name={ind.icon} className="size-6 text-prove" />
              {ind.label}
            </li>
          ))}
        </ul>
      </Section>

      {/* Partners */}
      <Section labelledBy="partners-title">
        <SectionHeading
          id="partners-title"
          eyebrow="Partners and ecosystem"
          title="Specialist partners, one accountable team"
          intro="We work with vetted partners for specialist capabilities. You get one contract and one point of contact: us."
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partnerTypes.map((p) => (
            <li key={p.title}>
              <Card {...p} accent="ink" />
            </li>
          ))}
        </ul>
      </Section>

      {/* Plans teaser */}
      <Section tone="grey" labelledBy="plans-title">
        <SectionHeading
          id="plans-title"
          eyebrow="Plans"
          title="Three plans. One monthly subscription."
          intro="Start with Find, add Fix, and finish with Prove."
        />
        <ul className="grid gap-6 pt-2 md:grid-cols-3">
          {plans.map((p) => (
            <li key={p.id}>
              <PlanCard plan={p} compact />
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link
            href="/plans"
            className="inline-flex items-center gap-1 font-semibold text-find hover:underline"
          >
            Compare plans in detail <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            id="faq-title"
            eyebrow="FAQ"
            title="Common questions"
            intro="Anything else? Ask us. We reply within one working day."
          />
          <Accordion items={homeFaq} />
        </div>
      </Section>

      <CTABand />
    </>
  );
}

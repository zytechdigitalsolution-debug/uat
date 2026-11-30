import Link from "next/link";
import { ArrowRight, Check, FileCheck } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FindFixProveTitle, Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { coverage, ffpHero, planMapping, stages, timeline } from "@/content/find-fix-prove";
import { primaryCta } from "@/content/site";
import { accentBorder, accentSolidBg, accentText } from "@/lib/accent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How it works: Find. Fix. Prove.",
  description:
    "How Zytech's cyber security service works: find risks with assessments and penetration testing, fix them with managed SOC and tools, and prove it with DPDP, ISO 27001 and SOC 2 evidence.",
  path: "/find-fix-prove",
});

export default function FindFixProvePage() {
  return (
    <>
      <Hero
        eyebrow={ffpHero.eyebrow}
        title={<FindFixProveTitle />}
        subtitle={ffpHero.subtitle}
        actions={[primaryCta]}
      />

      {stages.map((s, i) => (
        <Section
          key={s.id}
          id={s.id}
          tone={i % 2 === 0 ? "white" : "grey"}
          labelledBy={`${s.id}-title`}
        >
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div>
              <p className={`text-sm font-bold tracking-widest uppercase ${accentText[s.accent]}`}>
                Step {i + 1}
              </p>
              <h2
                id={`${s.id}-title`}
                className={`mt-2 text-4xl font-bold ${accentText[s.accent]}`}
              >
                {s.label}.
              </h2>
              <p className="mt-4 text-xl leading-relaxed">{s.summary}</p>
              <ul className="mt-6 space-y-3">
                {s.activities.map((a) => (
                  <li key={a} className="flex gap-3">
                    <Check
                      className={`mt-0.5 size-5 shrink-0 ${accentText[s.accent]}`}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside
              aria-labelledby={`${s.id}-deliverable`}
              className={`rounded-2xl border border-t-4 border-rule bg-white p-7 shadow-sm ${accentBorder[s.accent]}`}
            >
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                Deliverable
              </p>
              <h3
                id={`${s.id}-deliverable`}
                className="mt-1 flex items-center gap-2 text-xl font-semibold"
              >
                <FileCheck className={`size-5 ${accentText[s.accent]}`} aria-hidden="true" />
                {s.deliverableTitle}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5 text-muted">
                    <span
                      className={`mt-2 size-1.5 shrink-0 rounded-full ${accentSolidBg[s.accent]}`}
                      aria-hidden="true"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Section>
      ))}

      <Section tone="dark" labelledBy="timeline-title">
        <SectionHeading
          id="timeline-title"
          dark
          eyebrow="Engagement timeline"
          title="From Snapshot to evidence pack in six steps"
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {timeline.map((t, i) => (
            <li key={t.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <span className="font-heading text-sm font-bold text-fix-bright">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-soft">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="coverage-title">
        <SectionHeading
          id="coverage-title"
          eyebrow="Coverage"
          title="Twelve areas of security, covered end to end"
          intro="For each area, what we look for, how we fix it, and the evidence you get."
        />
        <ComparisonTable
          caption="Coverage across 12 areas of security for Find, Fix and Prove"
          rowHeader="Area"
          columns={[
            <span key="f" className="text-find-bright">
              Find
            </span>,
            <span key="x" className="text-fix-bright">
              Fix
            </span>,
            <span key="p" className="text-prove-bright">
              Prove
            </span>,
          ]}
          rows={coverage.map((c) => ({ label: c.area, values: [c.find, c.fix, c.prove] }))}
        />
      </Section>

      <Section tone="grey" labelledBy="mapping-title">
        <SectionHeading id="mapping-title" eyebrow="Plans" title="How the steps map to our plans" />
        <ul className="grid gap-5 md:grid-cols-3">
          {planMapping.map((p) => (
            <li
              key={p.plan}
              className="flex lift flex-col rounded-2xl border border-rule bg-white p-6"
            >
              <p className="text-xs font-bold tracking-widest text-muted uppercase">{p.stages}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.plan}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{p.body}</p>
              <Link
                href={p.href}
                className="mt-4 inline-flex items-center gap-1 font-semibold text-find hover:underline"
              >
                View {p.plan} plan <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand />
    </>
  );
}

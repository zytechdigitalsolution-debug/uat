import { Check, Compass, Flag, UserRound } from "lucide-react";
import { Card } from "@/components/Card";
import { CTABand } from "@/components/CTABand";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import {
  aboutHero,
  leadership,
  mission,
  model,
  registeredDetails,
  values,
  vision,
} from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Zytech",
  description:
    "Zytech makes professional cyber security simple, affordable and provable for growing businesses in India. Our mission, values, team and partner model.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Hero eyebrow={aboutHero.eyebrow} title={aboutHero.title} subtitle={aboutHero.subtitle} />

      <Section labelledBy="mission-title">
        <h2 id="mission-title" className="sr-only">
          Mission and vision
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { ...mission, icon: Flag, border: "border-t-fix", color: "text-fix" },
            { ...vision, icon: Compass, border: "border-t-find", color: "text-find" },
          ].map(({ title, body, icon: I, border, color }) => (
            <div
              key={title}
              className={`rounded-2xl border border-t-4 border-rule bg-white p-8 shadow-sm ${border}`}
            >
              <I className={`size-7 ${color}`} aria-hidden="true" />
              <h3 className="mt-3 text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="grey" labelledBy="values-title">
        <SectionHeading id="values-title" eyebrow="Values" title="What we stand for" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title}>
              <Card {...v} />
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="model-title">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading id="model-title" eyebrow="How we work" title={model.title} />
            {model.body.map((p) => (
              <p key={p} className="mt-4 text-lg leading-relaxed text-muted first:mt-0">
                {p}
              </p>
            ))}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {model.points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 rounded-2xl border border-rule bg-surface p-5 font-semibold"
              >
                <Check className="size-5 shrink-0 text-prove" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {leadership.length > 0 && (
        <Section tone="grey" labelledBy="leadership-title">
          <SectionHeading
            id="leadership-title"
            eyebrow="Leadership"
            title="The people accountable for your outcome"
          />
          <ul className="grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            {leadership.map((p, i) => (
              <li
                key={i}
                className="flex items-center gap-4 rounded-2xl border border-rule bg-white p-6"
              >
                <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <UserRound className="size-8" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-muted">{p.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section labelledBy="registered-title">
        <h2 id="registered-title" className="text-2xl font-bold">
          Registered details
        </h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {registeredDetails.map((d) => (
            <div key={d.label} className="rounded-2xl border border-rule p-5">
              <dt className="text-sm font-semibold text-muted">{d.label}</dt>
              <dd className="mt-1 font-medium">{d.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CTABand />
    </>
  );
}

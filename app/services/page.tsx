import Link from "next/link";
import { Check, FileSignature, Info } from "lucide-react";
import { CTABand } from "@/components/CTABand";
import { Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { Section } from "@/components/Section";
import { serviceGroups, servicesHero, toolsGroup } from "@/content/services";
import { DPDP, primaryCta } from "@/content/site";
import type { ServiceGroup } from "@/content/types";
import { accentBorder, accentSoftBg, accentText } from "@/lib/accent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cyber security services: audits, penetration testing, managed SOC, vCISO",
  description:
    "Cyber security services in India: process audits, ISO 27001 and SOC 2 readiness, penetration testing, managed SOC and MDR, security tools, vCISO, vDPO and DPDP compliance.",
  path: "/services",
});

const jumpLinks = [
  { href: "#audit", label: "Audit and compliance" },
  { href: "#testing", label: "Technical testing" },
  { href: "#managed", label: "Managed security" },
  { href: "#tools", label: "Security tools" },
  { href: "#people", label: "Leadership, privacy and people" },
];

function GroupSection({ group, tone }: { group: ServiceGroup; tone: "white" | "grey" }) {
  return (
    <Section id={group.id} tone={tone} labelledBy={`${group.id}-title`}>
      <div className="mb-10 flex max-w-3xl items-start gap-4">
        <span
          className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl ${accentSoftBg[group.accent]}`}
        >
          <Icon name={group.icon} className="size-6" />
        </span>
        <div>
          <h2 id={`${group.id}-title`} className="text-3xl font-bold md:text-4xl">
            {group.title}
          </h2>
          <p className="mt-3 text-lg text-muted">{group.intro}</p>
        </div>
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {group.items.map((item) => (
          <li
            key={item.title}
            className={`rounded-2xl border border-t-4 border-rule bg-white p-5 ${accentBorder[group.accent]}`}
          >
            <h3 className="leading-snug font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
      {group.note && (
        <p className="mt-6 inline-flex items-center gap-2 rounded-lg bg-find/10 px-4 py-3 font-medium text-find">
          <FileSignature className="size-5 shrink-0" aria-hidden="true" />
          {group.note}
        </p>
      )}
    </Section>
  );
}

export default function ServicesPage() {
  const [audit, testing, managed, people] = serviceGroups;
  return (
    <>
      <Hero
        eyebrow={servicesHero.eyebrow}
        title={servicesHero.title}
        subtitle={servicesHero.subtitle}
        actions={[primaryCta, { label: "Compare plans", href: "/plans", variant: "outline" }]}
      />

      <nav aria-label="Service categories" className="border-b border-rule bg-white">
        <ul className="container-content flex gap-2 overflow-x-auto py-4">
          {jumpLinks.map((l) => (
            <li key={l.href} className="shrink-0">
              <a
                href={l.href}
                className="inline-block rounded-full border border-rule px-4 py-2 text-sm font-semibold whitespace-nowrap hover:border-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {audit && <GroupSection group={audit} tone="white" />}
      {testing && <GroupSection group={testing} tone="grey" />}
      {managed && <GroupSection group={managed} tone="white" />}

      <Section id="tools" tone="grey" labelledBy="tools-title">
        <div className="mb-10 flex max-w-3xl items-start gap-4">
          <span
            className={`inline-flex size-12 shrink-0 items-center justify-center rounded-xl ${accentSoftBg.fix}`}
          >
            <Icon name="wrench" className="size-6" />
          </span>
          <div>
            <h2 id="tools-title" className="text-3xl font-bold md:text-4xl">
              {toolsGroup.title}
            </h2>
            <p className="mt-3 text-lg text-muted">{toolsGroup.intro}</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2.5" aria-label="Security tools available">
          {toolsGroup.tools.map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-white px-4 py-2 text-sm font-medium"
            >
              <Check className={`size-4 ${accentText.fix}`} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </Section>

      {people && <GroupSection group={people} tone="white" />}

      <section aria-labelledby="dpdp-title" className="bg-white pb-16 md:pb-24">
        <div className="container-content">
          <div className="on-dark flex flex-col gap-6 rounded-2xl hero-bg p-8 text-white md:flex-row md:items-center md:p-10">
            <Info className="size-10 shrink-0 text-prove-bright" aria-hidden="true" />
            <div className="flex-1">
              <h2 id="dpdp-title" className="text-2xl font-bold">
                Get ready for the DPDP Act
              </h2>
              <p className="mt-2 text-lg text-soft">{DPDP.statement}</p>
            </div>
            <Link href="/contact?service=dpdp" className="btn shrink-0 btn-primary">
              Ask about DPDP readiness
            </Link>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

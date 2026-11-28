import { AlertTriangle } from "lucide-react";
import { draftNotice, legalLastUpdated, type LegalSection } from "@/content/legal";
import { CTABand } from "./CTABand";
import { Hero } from "./Hero";

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Hero title={title} subtitle={intro} />
      <section className="bg-white py-14 md:py-20" aria-label={`${title} content`}>
        <div className="container-content max-w-3xl">
          <p
            role="note"
            className="flex items-start gap-3 rounded-lg border border-fix/40 bg-fix/5 p-4 font-semibold text-fix"
          >
            <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            {draftNotice}
          </p>
          <p className="mt-6 text-sm text-muted">Last updated: {legalLastUpdated}</p>
          <div className="prose-legal">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  );
}

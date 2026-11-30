import Link from "next/link";
import { Check } from "lucide-react";
import type { Plan } from "@/content/types";
import { site } from "@/content/site";
import { accentBorder, accentText } from "@/lib/accent";

export function PlanCard({ plan, compact = false }: { plan: Plan; compact?: boolean }) {
  const featured = Boolean(plan.badge);
  return (
    <article
      id={compact ? undefined : plan.id}
      aria-labelledby={`plan-${plan.id}${compact ? "-teaser" : ""}`}
      className={`relative flex h-full lift flex-col rounded-2xl border border-t-4 bg-white p-7 ${accentBorder[plan.accent]} ${
        featured ? "border-fix shadow-lg ring-1 ring-fix" : "border-rule shadow-sm"
      }`}
    >
      {plan.badge && (
        <p className="absolute -top-3.5 right-6 rounded-full bg-fix px-3 py-1 text-xs font-semibold text-white">
          {plan.badge}
        </p>
      )}
      <p className={`text-xs font-bold tracking-widest ${accentText[plan.accent]}`}>{plan.stage}</p>
      <h3 id={`plan-${plan.id}${compact ? "-teaser" : ""}`} className="mt-2 text-2xl font-bold">
        {plan.name}
      </h3>
      <p className="mt-2 text-muted">{plan.tagline}</p>
      <p className="mt-5 font-heading text-lg font-semibold">{site.pricingNote}</p>
      {!compact && (
        <>
          {plan.includesFrom && <p className="mt-5 text-sm font-semibold">{plan.includesFrom}</p>}
          <ul className={`space-y-2.5 ${plan.includesFrom ? "mt-3" : "mt-5"}`}>
            {plan.features.map((f) => (
              <li key={f} className="flex gap-2.5">
                <Check
                  className={`mt-0.5 size-5 shrink-0 ${accentText[plan.accent]}`}
                  aria-hidden="true"
                />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="mt-auto pt-7">
        <Link
          href={`/contact?service=${plan.id}`}
          className={`btn w-full ${featured ? "btn-primary" : "btn-outline"}`}
        >
          Talk to us about {plan.name}
        </Link>
      </div>
    </article>
  );
}

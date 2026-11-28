import Link from "next/link";
import { primaryCta } from "@/content/site";

export function CTABand({
  title = "Start with a free Cyber Risk Snapshot.",
  body = "See what an attacker could see about your business, and what to fix first. No cost, no obligation.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-band-title" className="on-dark hero-bg text-white">
      <div className="container-content flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div className="max-w-2xl">
          <h2 id="cta-band-title" className="text-3xl font-bold md:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-lg text-soft">{body}</p>
        </div>
        <Link href={primaryCta.href} className="btn shrink-0 btn-primary">
          {primaryCta.label}
        </Link>
      </div>
    </section>
  );
}

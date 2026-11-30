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
    <section aria-labelledby="cta-band-title" className="bg-white py-16 md:py-20">
      <div className="container-content">
        <div className="on-dark flex flex-col items-start gap-8 overflow-hidden rounded-3xl red-panel px-7 py-12 text-white shadow-[0_30px_60px_-30px_rgb(200_22_29/0.6)] md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
          <div className="max-w-2xl">
            <h2 id="cta-band-title" className="text-3xl font-bold md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-lg text-white/90">{body}</p>
          </div>
          <Link href={primaryCta.href} className="btn shrink-0 btn-light">
            {primaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}

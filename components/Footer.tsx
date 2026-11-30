import Link from "next/link";
import { footerNav, isPlaceholder, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const { email, phone, address } = site.contact;

  return (
    <footer className="on-dark bg-ink text-soft">
      <div className="container-content grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo */}
          <img
            src="/zytech-logo-white.svg"
            alt="Zytech"
            width={150}
            height={36}
            className="h-9 w-auto"
          />
          <p className="mt-4 max-w-xs font-heading text-lg font-semibold text-white">
            <span className="text-find-bright">Find.</span>{" "}
            <span className="text-fix-bright">Fix.</span>{" "}
            <span className="text-prove-bright">Prove.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Security as a Service for growing businesses in India. We find your cyber risks, fix
            them, and prove the fixes worked.
          </p>
          <address className="mt-6 space-y-1.5 text-sm not-italic">
            <p>
              {isPlaceholder(email) ? (
                email
              ) : (
                <a className="hover:text-white" href={`mailto:${email}`}>
                  {email}
                </a>
              )}
            </p>
            {phone && (
              <p>
                {isPlaceholder(phone) ? (
                  phone
                ) : (
                  <a className="hover:text-white" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                    {phone}
                  </a>
                )}
              </p>
            )}
            {address && <p>{address}</p>}
          </address>
        </div>

        {footerNav.map((group) => (
          <nav key={group.heading} aria-label={`Footer: ${group.heading}`}>
            <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
              {group.heading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {group.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-content flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legal.companyName}. All rights reserved.
          </p>
          {site.legal.cin && <p>CIN: {site.legal.cin}</p>}
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/plans", label: "Plans" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <>
      <section className="on-dark hero-bg text-white">
        <div className="container-content py-20 md:py-28">
          <p className="font-heading text-sm font-bold tracking-widest text-fix-bright uppercase">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">We could not find that page.</h1>
          <p className="mt-5 max-w-xl text-lg text-soft">
            The link may be out of date, or the page may have moved. Try one of these instead.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="btn btn-outline-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CTABand />
    </>
  );
}

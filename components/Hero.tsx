import Link from "next/link";
import type { ReactNode } from "react";

interface HeroProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle: string;
  actions?: { label: string; href: string; variant?: "primary" | "outline" }[];
  /** Optional content shown beside the text on large screens */
  aside?: ReactNode;
  size?: "lg" | "md";
}

export function Hero({ eyebrow, title, subtitle, actions, aside, size = "md" }: HeroProps) {
  return (
    <section className="on-dark hero-bg text-white">
      <div
        className={`container-content grid items-center gap-12 ${
          size === "lg" ? "py-16 md:py-24" : "py-14 md:py-20"
        } ${aside ? "lg:grid-cols-[1.15fr_1fr]" : ""}`}
      >
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold tracking-wide text-soft uppercase">
              {eyebrow}
            </p>
          )}
          <h1
            className={`font-bold ${
              size === "lg"
                ? "text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
                : "text-4xl leading-tight sm:text-5xl"
            }`}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft md:text-xl">{subtitle}</p>
          {actions && actions.length > 0 && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {actions.map((a) => (
                <Link
                  key={a.href}
                  href={a.href}
                  className={`btn ${a.variant === "outline" ? "btn-outline-light" : "btn-primary"}`}
                >
                  {a.label}
                </Link>
              ))}
            </div>
          )}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </section>
  );
}

/** Colour-coded "Find. Fix. Prove." heading used across the site. */
export function FindFixProveTitle() {
  return (
    <>
      <span className="text-find-bright">Find.</span> <span className="text-fix-bright">Fix.</span>{" "}
      <span className="text-prove-bright">Prove.</span>
    </>
  );
}

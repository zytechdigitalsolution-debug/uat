import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  tone?: "white" | "grey" | "dark";
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}

const tones = {
  white: "bg-white",
  grey: "bg-surface",
  dark: "on-dark hero-bg text-white",
};

export function Section({
  id,
  tone = "white",
  children,
  className = "",
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} py-16 md:py-24 ${className}`}
    >
      <div className="container-content">{children}</div>
    </section>
  );
}

import type { ReactNode } from "react";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h2" | "h3";
  dark?: boolean;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 max-w-3xl md:mb-12 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`mb-4 inline-flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase ${
            dark ? "text-fix-bright" : "text-fix"
          }`}
        >
          <span className="h-0.5 w-8 rounded-full bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className="text-3xl leading-tight font-bold md:text-[2.75rem] md:leading-[1.12]">
        {title}
      </Tag>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-soft" : "text-muted"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

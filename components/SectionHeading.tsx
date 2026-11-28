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
          className={`mb-3 text-sm font-semibold tracking-wide uppercase ${
            dark ? "text-fix-bright" : "text-fix"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Tag id={id} className="text-3xl leading-tight font-bold md:text-4xl">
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

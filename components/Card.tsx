import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Accent } from "@/content/types";
import { accentBorder, accentSoftBg } from "@/lib/accent";
import { Icon, type IconName } from "./Icon";

interface CardProps {
  title: string;
  body?: ReactNode;
  href?: string;
  linkLabel?: string;
  icon?: IconName;
  accent?: Accent;
  headingLevel?: "h3" | "h4";
  children?: ReactNode;
  className?: string;
}

/** White card with a 4px coloured top border. If `href` is set the whole card is clickable. */
export function Card({
  title,
  body,
  href,
  linkLabel = "Learn more",
  icon,
  accent = "find",
  headingLevel: H = "h3",
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`group relative flex h-full flex-col rounded-xl border border-t-4 border-rule bg-white p-6 shadow-sm transition-shadow ${accentBorder[accent]} ${
        href ? "focus-within:shadow-md hover:shadow-md" : ""
      } ${className}`}
    >
      {icon && (
        <span
          className={`mb-4 inline-flex size-11 items-center justify-center rounded-lg ${accentSoftBg[accent]}`}
        >
          <Icon name={icon} className="size-5" />
        </span>
      )}
      <H className="text-lg leading-snug font-semibold">
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:rounded-xl">
            {title}
          </Link>
        ) : (
          title
        )}
      </H>
      {body && <p className="mt-2 leading-relaxed text-muted">{body}</p>}
      {children}
      {href && (
        <span
          className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-find"
          aria-hidden="true"
        >
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </div>
  );
}

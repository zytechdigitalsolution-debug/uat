import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Accent } from "@/content/types";
import { accentSoftBg } from "@/lib/accent";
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

/** White card that lifts on hover. If `href` is set the whole card is clickable. */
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
      className={`group relative flex h-full lift flex-col rounded-2xl border border-rule bg-white p-6 shadow-[0_1px_2px_rgb(23_24_27/0.06)] md:p-7 ${className}`}
    >
      {icon && (
        <span
          className={`mb-5 inline-flex size-12 items-center justify-center rounded-xl ring-1 ring-current/15 ${accentSoftBg[accent]}`}
        >
          <Icon name={icon} className="size-5" />
        </span>
      )}
      <H className="text-lg leading-snug font-semibold">
        {href ? (
          <Link href={href} className="after:absolute after:inset-0 after:rounded-2xl">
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
          className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-fix"
          aria-hidden="true"
        >
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      )}
    </div>
  );
}

import type { Accent } from "@/content/types";

/** Tailwind class lookups per accent. Kept as full strings so Tailwind can see them. */
export const accentBorder: Record<Accent, string> = {
  find: "border-t-find",
  fix: "border-t-fix",
  prove: "border-t-prove",
  ink: "border-t-ink",
};

export const accentText: Record<Accent, string> = {
  find: "text-find",
  fix: "text-fix",
  prove: "text-prove",
  ink: "text-ink",
};

export const accentBrightText: Record<Accent, string> = {
  find: "text-find-bright",
  fix: "text-fix-bright",
  prove: "text-prove-bright",
  ink: "text-white",
};

export const accentSoftBg: Record<Accent, string> = {
  find: "bg-find/10 text-find",
  fix: "bg-fix/10 text-fix",
  prove: "bg-prove/10 text-prove",
  ink: "bg-ink/10 text-ink",
};

export const accentSolidBg: Record<Accent, string> = {
  find: "bg-find",
  fix: "bg-fix",
  prove: "bg-prove",
  ink: "bg-ink",
};

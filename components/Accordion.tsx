"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/types";

/** FAQ accordion: each question is a button (aria-expanded) controlling a labelled region. */
export function Accordion({
  items,
  headingLevel: H = "h3",
}: {
  items: readonly FaqItem[];
  headingLevel?: "h3" | "h4";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="divide-y divide-rule rounded-2xl border border-rule bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div key={item.q}>
            <H className="text-base font-semibold">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left font-sans text-[1.02rem] font-semibold hover:bg-surface md:px-6"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`size-5 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </H>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-5 pb-5 leading-relaxed text-muted md:px-6"
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

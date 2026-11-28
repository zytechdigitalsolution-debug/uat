"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface TabDef {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: readonly TabDef[];
  label: string;
  renderPanel: (tabId: string) => ReactNode;
  initial?: string;
}

/** WAI-ARIA tabs with automatic activation and arrow / Home / End keyboard support. */
export function Tabs({ tabs, label, renderPanel, initial }: TabsProps) {
  const [active, setActive] = useState(initial ?? tabs[0]?.id ?? "");
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    const t = tabs[next];
    if (!t) return;
    setActive(t.id);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="-mx-1 flex [scrollbar-width:thin] gap-2 overflow-x-auto px-1 pb-2"
      >
        {tabs.map((t, i) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={tabId(t.id)}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-rule bg-white text-ink hover:border-ink"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        tabIndex={0}
        className="mt-6 rounded-xl"
      >
        {renderPanel(active)}
      </div>
    </div>
  );
}

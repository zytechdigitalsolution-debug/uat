"use client";

import { explorerServices, explorerTabs } from "@/content/home";
import type { ExplorerCategory } from "@/content/types";
import type { Accent } from "@/content/types";
import { Card } from "./Card";
import { Tabs } from "./Tabs";

const categoryAccent: Record<ExplorerCategory, Accent> = {
  audit: "find",
  technical: "find",
  managed: "fix",
  tools: "fix",
  leadership: "prove",
  ai: "ink",
};

export function ServicesExplorer() {
  return (
    <Tabs
      label="Filter services by category"
      tabs={explorerTabs}
      renderPanel={(id) => {
        const items =
          id === "all" ? explorerServices : explorerServices.filter((s) => s.category === id);
        return (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => (
              <li key={s.title}>
                <Card
                  title={s.title}
                  body={s.body}
                  href={s.href}
                  icon={s.icon}
                  accent={categoryAccent[s.category]}
                />
              </li>
            ))}
          </ul>
        );
      }}
    />
  );
}

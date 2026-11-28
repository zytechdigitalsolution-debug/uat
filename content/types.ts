import type { IconName } from "@/components/Icon";

export type Accent = "find" | "fix" | "prove" | "ink";

export interface LinkItem {
  label: string;
  href: string;
}

export interface CardItem {
  title: string;
  body: string;
  href?: string;
  icon?: IconName;
  accent?: Accent;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TitledItem {
  title: string;
  body: string;
}

export interface ServiceGroup {
  /** Anchor id on /services */
  id: string;
  title: string;
  icon: IconName;
  accent: Accent;
  intro: string;
  items: TitledItem[];
  note?: string;
}

export type ExplorerCategory = "audit" | "technical" | "managed" | "tools" | "leadership" | "ai";

export interface ExplorerService {
  title: string;
  body: string;
  category: ExplorerCategory;
  href: string;
  icon: IconName;
}

export interface Stage {
  id: "find" | "fix" | "prove";
  label: string;
  accent: Accent;
  summary: string;
  activities: string[];
  deliverableTitle: string;
  deliverables: string[];
}

export interface CoverageRow {
  area: string;
  find: string;
  fix: string;
  prove: string;
}

export interface Plan {
  id: "foundation" | "managed" | "complete";
  name: string;
  stage: string;
  accent: Accent;
  tagline: string;
  badge?: string;
  includesFrom?: string;
  features: string[];
}

export interface ComparisonRow {
  feature: string;
  /** One value per plan, in plan order: true = included, false = not included, string = note */
  values: (boolean | string)[];
}

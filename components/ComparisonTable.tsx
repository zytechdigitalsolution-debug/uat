import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";

interface ComparisonTableProps {
  caption: string;
  columns: readonly ReactNode[];
  rows: readonly { label: string; values: readonly (boolean | string)[] }[];
  rowHeader?: string;
  captionVisible?: boolean;
}

function Value({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <>
        <Check className="mx-auto size-5 text-prove" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  if (v === false)
    return (
      <>
        <Minus className="mx-auto size-5 text-rule" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span className="text-sm text-muted">{v}</span>;
}

export function ComparisonTable({
  caption,
  columns,
  rows,
  rowHeader = "Feature",
  captionVisible = false,
}: ComparisonTableProps) {
  const textual = rows.some((r) => r.values.some((v) => typeof v === "string"));
  return (
    <div
      className="relative overflow-x-auto rounded-2xl border border-rule bg-white"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table
        className={`w-full border-collapse text-left ${textual ? "min-w-[44rem]" : "min-w-[30rem]"}`}
      >
        <caption className={captionVisible ? "p-4 text-left font-semibold" : "sr-only"}>
          {caption}
        </caption>
        <thead>
          <tr className="bg-ink text-white">
            <th scope="col" className="px-4 py-3.5 text-sm font-semibold">
              {rowHeader}
            </th>
            {columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                className={`px-4 py-3.5 text-sm font-semibold ${textual ? "" : "text-center"}`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-rule even:bg-surface/60">
              <th scope="row" className="px-4 py-3 font-medium">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td key={i} className={`px-4 py-3 ${textual ? "" : "text-center"}`}>
                  <Value v={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

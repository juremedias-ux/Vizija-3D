import type { ReactNode } from "react";
import { DemoBadge } from "@/components/DemoBadge";

/** Figure wrapper: title, demo label, chart, legend, and an optional data table for screen readers. */
export function ChartFrame({
  title,
  description,
  children,
  legend,
  table,
  note,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  legend?: ReactNode;
  table?: ReactNode;
  note?: ReactNode;
}) {
  return (
    <figure className="rounded-card-lg bg-surface p-5 shadow-card sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <figcaption className="text-lg font-semibold tracking-tight">{title}</figcaption>
          {description && <p className="mt-1 text-sm text-fg-muted">{description}</p>}
        </div>
        <DemoBadge />
      </div>
      {legend && <div className="mt-5">{legend}</div>}
      <div className="mt-5">{children}</div>
      {note && <p className="mt-4 text-xs text-fg-muted">{note}</p>}
      {table && (
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-medium text-accent-deep-blue">Prikaži podatke v tabeli</summary>
          <div className="mt-3 max-h-72 overflow-auto">{table}</div>
        </details>
      )}
    </figure>
  );
}

export function LegendItem({ color, label, dashed = false }: { color: string; label: string; dashed?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-fg">
      <span
        aria-hidden="true"
        className="inline-block w-5"
        style={{ borderTop: `${dashed ? "2px dashed" : "3px solid"} var(${color})` }}
      />
      {label}
    </span>
  );
}

export function DataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: (string | number)[][];
}) {
  return (
    <table className="w-full border-collapse text-left text-sm tabular-nums">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-line text-fg-muted">
          {headers.map((h) => (
            <th key={h} scope="col" className="py-2 pr-4 font-medium">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-line-soft">
            {row.map((cell, j) =>
              j === 0 ? (
                <th key={j} scope="row" className="py-1.5 pr-4 font-normal">
                  {cell}
                </th>
              ) : (
                <td key={j} className="py-1.5 pr-4">
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

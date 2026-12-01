"use client";

interface TooltipEntry {
  dataKey?: unknown;
  name?: unknown;
  value?: unknown;
  color?: string;
}

/** Tooltip styled with tokens; values formatted by the caller. */
export function ChartTooltip({
  active,
  payload,
  label,
  formatLabel,
  formatValue,
}: {
  active?: boolean;
  label?: unknown;
  payload?: ReadonlyArray<TooltipEntry>;
  formatLabel: (label: string) => string;
  formatValue: (value: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl bg-surface px-4 py-3 text-sm shadow-card-hover ring-1 ring-line-soft">
      <p className="mb-1.5 font-semibold">{formatLabel(String(label))}</p>
      <ul className="space-y-1">
        {payload.map((p) => (
          <li key={String(p.dataKey)} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: p.color }} />
            <span className="text-fg-muted">{String(p.name)}:</span>
            <span className="font-semibold tabular-nums">{formatValue(Number(p.value))}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

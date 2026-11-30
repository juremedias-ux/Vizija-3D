"use client";

import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";
import { formatMonthLong, formatMonthShort, formatPercent, formatScore } from "@/lib/format";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { ChartTooltip } from "./ChartTooltip";

export interface LineSeries {
  key: string;
  name: string;
  /** CSS custom property name of a token, e.g. "--color-series-1". */
  colorVar: string;
  dashed?: boolean;
  step?: boolean;
}

export type ValueFormat = "score" | "percent";

const formatters: Record<ValueFormat, (v: number) => string> = {
  score: (v) => formatScore(v, 1),
  percent: (v) => formatPercent(v, true),
};

/**
 * Single-axis monthly line chart (never dual-axis). Hover crosshair + tooltip.
 * Series identity is carried by the legend in ChartFrame and dash style.
 */
export function LineTrendChart({
  data,
  series,
  format,
  domain,
  ariaLabel,
  height = 280,
}: {
  data: Array<{ month: string } & Record<string, number | string>>;
  series: LineSeries[];
  format: ValueFormat;
  domain: [number, number];
  ariaLabel: string;
  height?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const fmt = formatters[format];
  return (
    <div role="img" aria-label={ariaLabel} className="w-full" style={{ height }}>
      <LineChart
        responsive
        data={data}
        style={{ width: "100%", height: "100%" }}
        margin={{ top: 8, right: 12, bottom: 0, left: -12 }}
        accessibilityLayer={false}
      >
        <CartesianGrid vertical={false} stroke="var(--color-chart-grid)" />
        <XAxis
          dataKey="month"
          tickFormatter={formatMonthShort}
          tick={{ fill: "var(--color-fg-muted)", fontSize: 12 }}
          tickLine={false}
          axisLine={{ stroke: "var(--color-line)" }}
          interval="preserveStartEnd"
          minTickGap={24}
        />
        <YAxis
          domain={domain}
          tickFormatter={(v: number) => (format === "percent" ? `${v} %` : String(v))}
          tick={{ fill: "var(--color-fg-muted)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          width={48}
        />
        <Tooltip
          cursor={{ stroke: "var(--color-line)", strokeWidth: 1 }}
          content={(props) => (
            <ChartTooltip {...props} formatLabel={formatMonthLong} formatValue={fmt} />
          )}
        />
        {series.map((s) => (
          <Line
            key={s.key}
            dataKey={s.key}
            name={s.name}
            type={s.step ? "stepAfter" : "monotone"}
            stroke={`var(${s.colorVar})`}
            strokeWidth={2}
            strokeDasharray={s.dashed ? "6 5" : undefined}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, stroke: "var(--color-surface)" }}
            isAnimationActive={!reduce}
            animationDuration={900}
          />
        ))}
      </LineChart>
    </div>
  );
}

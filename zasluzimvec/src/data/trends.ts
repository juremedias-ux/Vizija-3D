import { computeCompositeIndex } from "@/lib/scoring";
import type { InflationPoint, TrendPoint } from "@/lib/types";
import { aggregates, trendDeltas } from "./aggregates";
import { clamp, createRandom, hashString, round1 } from "./seed";

/** 24 monthly points, December 2024 – November 2026 (demo window). */
export const TREND_MONTHS: string[] = Array.from({ length: 24 }, (_, i) => {
  const date = new Date(Date.UTC(2024, 11 + i, 1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
});

/**
 * PLACEHOLDER inflation series – NOT real data.
 * Must be replaced with the official series (label: "Inflacija (DEMO – vir: SURS, dopolniti)").
 * Values are a smooth invented curve used only to demonstrate the chart.
 */
export const inflationPlaceholder: InflationPoint[] = TREND_MONTHS.map((month, i) => ({
  month,
  cumulative: round1(i * 0.26 + Math.sin(i / 3) * 0.2),
}));

/** Composite drifts linearly to today's value with deterministic noise; wages step in January. */
export const trends: Record<string, TrendPoint[]> = Object.fromEntries(
  aggregates.map((agg) => {
    const rand = createRandom(hashString(`${agg.slug}-trend`));
    const current = computeCompositeIndex(agg.subIndices);
    const delta = trendDeltas[agg.slug] ?? 0;
    const firstStep = agg.wageAdjustment.last24Months - agg.wageAdjustment.last12Months;
    const points: TrendPoint[] = TREND_MONTHS.map((month, i) => {
      const progress = i / (TREND_MONTHS.length - 1);
      const isLast = i === TREND_MONTHS.length - 1;
      const noise = isLast ? 0 : (rand() - 0.5) * 3;
      const composite = round1(clamp(current - delta * (1 - progress) + noise, 0, 100));
      const financialSecurity = round1(
        clamp(agg.subIndices.financialSecurity - delta * (1 - progress) + noise, 0, 100),
      );
      let wageIndex = 0;
      if (month >= "2025-01") wageIndex = firstStep;
      if (month >= "2026-01") wageIndex = agg.wageAdjustment.last24Months;
      return { month, composite, financialSecurity, wageIndex: round1(wageIndex) };
    });
    return [agg.slug, points];
  }),
);

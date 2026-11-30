import { computeCompositeIndex } from "@/lib/scoring";
import type {
  BreakdownItem,
  PromiseRealityItem,
  RatingAggregate,
  RatingDistribution,
  SubIndexScores,
} from "@/lib/types";
import { clamp, createRandom, hashString } from "./seed";

/**
 * Compact demo source rows. Every value is invented for the prototype.
 * tf = timeFreedom, fs = financialSecurity, pr = promiseReality, ld = leadership.
 */
interface SourceRow {
  slug: string;
  count: number;
  tf: number;
  fs: number;
  pr: number;
  ld: number;
  /** Median reported wage adjustment in %, last 12 and 24 months (demo). */
  wage12: number;
  wage24: number;
  /** Change of composite over the 24-month trend window, in points. */
  trend: number;
}

const rows: SourceRow[] = [
  { slug: "oblacni-polz", count: 142, tf: 78, fs: 74, pr: 71, ld: 80, wage12: 4.5, wage24: 8.0, trend: 5 },
  { slug: "bistri-jezek", count: 38, tf: 69, fs: 66, pr: 62, ld: 73, wage12: 3.0, wage24: 6.5, trend: 2 },
  { slug: "kodni-galeb", count: 3, tf: 64, fs: 58, pr: 60, ld: 66, wage12: 2.0, wage24: 4.0, trend: 0 },
  { slug: "jeklena-sova", count: 311, tf: 52, fs: 58, pr: 49, ld: 55, wage12: 3.5, wage24: 6.0, trend: -2 },
  { slug: "modri-hrosc", count: 87, tf: 44, fs: 51, pr: 46, ld: 48, wage12: 2.0, wage24: 4.0, trend: -4 },
  { slug: "zeleni-kos", count: 204, tf: 57, fs: 63, pr: 55, ld: 54, wage12: 4.0, wage24: 7.0, trend: 3 },
  { slug: "pisani-metulj", count: 526, tf: 38, fs: 41, pr: 35, ld: 42, wage12: 2.5, wage24: 3.5, trend: -6 },
  { slug: "soncnica", count: 64, tf: 47, fs: 45, pr: 50, ld: 52, wage12: 2.0, wage24: 5.0, trend: 1 },
  { slug: "rdeca-lisica", count: 19, tf: 55, fs: 43, pr: 58, ld: 61, wage12: 1.5, wage24: 3.0, trend: -1 },
  { slug: "tiha-caplja", count: 96, tf: 41, fs: 56, pr: 44, ld: 39, wage12: 3.0, wage24: 5.5, trend: -5 },
  { slug: "srebrna-vidra", count: 27, tf: 35, fs: 37, pr: 40, ld: 36, wage12: 1.0, wage24: 3.0, trend: -3 },
  { slug: "bela-storklja", count: 4, tf: 59, fs: 52, pr: 55, ld: 57, wage12: 2.0, wage24: 4.5, trend: 0 },
  { slug: "trmasti-bober", count: 71, tf: 46, fs: 60, pr: 52, ld: 50, wage12: 5.0, wage24: 8.5, trend: 4 },
  { slug: "zlati-krt", count: 12, tf: 58, fs: 54, pr: 63, ld: 66, wage12: 3.0, wage24: 6.0, trend: 2 },
  { slug: "hitri-jelen", count: 189, tf: 33, fs: 47, pr: 38, ld: 40, wage12: 2.5, wage24: 4.5, trend: -3 },
  { slug: "vztrajna-mravlja", count: 58, tf: 45, fs: 52, pr: 47, ld: 49, wage12: 3.0, wage24: 5.0, trend: 0 },
  { slug: "varcna-veverica", count: 233, tf: 72, fs: 81, pr: 68, ld: 70, wage12: 5.5, wage24: 9.5, trend: 4 },
  { slug: "modra-zelva", count: 81, tf: 66, fs: 72, pr: 60, ld: 63, wage12: 4.0, wage24: 7.5, trend: 1 },
  { slug: "lacni-medved", count: 16, tf: 39, fs: 42, pr: 51, ld: 64, wage12: 2.0, wage24: 4.0, trend: 2 },
  { slug: "zaspani-svizec", count: 44, tf: 31, fs: 39, pr: 37, ld: 45, wage12: 1.5, wage24: 3.5, trend: -4 },
];

/** Spread a sub-index into its breakdown items with small deterministic offsets. */
function breakdown(
  base: number,
  labels: readonly string[],
  offsets: readonly number[],
  rand: () => number,
): BreakdownItem[] {
  return labels.map((label, i) => ({
    label,
    value: Math.round(clamp(base + (offsets[i] ?? 0) + (rand() - 0.5) * 8, 3, 98)),
  }));
}

/** Bell-shaped 1–5 distribution centred on the composite, summing to `count`. */
function distribution(composite: number, count: number): RatingDistribution {
  const centre = 1 + (composite / 100) * 4;
  const weights = [1, 2, 3, 4, 5].map((r) => Math.exp(-((r - centre) ** 2) / 1.6));
  const total = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => Math.floor((w / total) * count));
  const diff = count - raw.reduce((a, b) => a + b, 0);
  const peak = weights.indexOf(Math.max(...weights));
  raw[peak] = (raw[peak] ?? 0) + diff;
  return raw as RatingDistribution;
}

const TIME_LABELS = [
  "Predvidljiv delovni čas",
  "Nadure so izjema in so plačane",
  "Po službi se lahko odklopim",
  "Prilagodljiv začetek in konec dela",
  "Dopust lahko izkoristim, ko ga potrebujem",
] as const;
const TIME_OFFSETS = [6, -8, -2, 0, 4];

const FINANCE_LABELS = [
  "Plača pokrije običajne življenjske stroške",
  "Plača je bila v zadnjih 12 mesecih usklajena z rastjo cen",
  "Plača je bila v zadnjih 24 mesecih usklajena z rastjo cen",
  "Ne čutim ekonomske negotovosti",
] as const;
const FINANCE_OFFSETS = [2, -6, -2, 4];

const PROMISE_AREAS = ["Plača", "Vloga in naloge", "Delovni pogoji", "Možnosti razvoja"] as const;
const PROMISE_GAPS = [8, 2, 4, 14];

function promiseReality(pr: number, rand: () => number): PromiseRealityItem[] {
  return PROMISE_AREAS.map((area, i) => {
    const promised = Math.round(clamp(78 + rand() * 18, 0, 100));
    const delivered = Math.round(
      clamp(pr - (PROMISE_GAPS[i] ?? 0) + 6 + (rand() - 0.5) * 8, 5, promised),
    );
    return { area, promised, delivered };
  });
}

export const aggregates: RatingAggregate[] = rows.map((row) => {
  const rand = createRandom(hashString(row.slug));
  const subIndices: SubIndexScores = {
    timeFreedom: row.tf,
    financialSecurity: row.fs,
    promiseReality: row.pr,
    leadership: row.ld,
  };
  const composite = computeCompositeIndex(subIndices);
  return {
    slug: row.slug,
    ratingCount: row.count,
    subIndices,
    distribution: distribution(composite, row.count),
    promiseReality: promiseReality(row.pr, rand),
    timeFreedom: breakdown(row.tf, TIME_LABELS, TIME_OFFSETS, rand),
    financialSecurity: breakdown(row.fs, FINANCE_LABELS, FINANCE_OFFSETS, rand),
    wageAdjustment: { last12Months: row.wage12, last24Months: row.wage24 },
    updatedAt: "2026-11-15",
  };
});

/** Trend window parameters, kept next to the aggregate rows. */
export const trendDeltas: Record<string, number> = Object.fromEntries(
  rows.map((r) => [r.slug, r.trend]),
);

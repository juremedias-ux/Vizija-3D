import type { IndexId, SubIndexId, SubIndexScores } from "./types";

/**
 * Minimum number of ratings before any score is published.
 * Below this threshold the UI shows "Premalo ocen za prikaz".
 */
export const MIN_RATINGS_FOR_SCORE = 5;

/**
 * Weights of the composite "Indeks zadovoljstva zaposlenih".
 * They must sum to 1. Prototype values – to be validated during methodology review.
 *
 * - financialSecurity 0.30: cost of living is the most pressing problem statement.
 * - timeFreedom 0.25: control over one's own time.
 * - leadership 0.25: workload, staffing, support, recognition.
 * - promiseReality 0.20: gap between hiring promises and experience.
 */
export const COMPOSITE_WEIGHTS: Readonly<Record<SubIndexId, number>> = {
  financialSecurity: 0.3,
  timeFreedom: 0.25,
  leadership: 0.25,
  promiseReality: 0.2,
};

/** Clamp a value to the 0–100 index range. */
export function clampIndex(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

/**
 * Composite satisfaction index (0–100, one decimal).
 * Pure and framework-free so it can move to a backend unchanged.
 */
export function computeCompositeIndex(
  scores: SubIndexScores,
  weights: Readonly<Record<SubIndexId, number>> = COMPOSITE_WEIGHTS,
): number {
  const ids = Object.keys(weights) as SubIndexId[];
  const totalWeight = ids.reduce((sum, id) => sum + weights[id], 0);
  if (totalWeight <= 0) return 0;
  const weighted = ids.reduce(
    (sum, id) => sum + clampIndex(scores[id]) * weights[id],
    0,
  );
  return Math.round((weighted / totalWeight) * 10) / 10;
}

/** Whether a company has enough ratings to show any score. */
export function hasEnoughRatings(ratingCount: number): boolean {
  return ratingCount >= MIN_RATINGS_FOR_SCORE;
}

export type ScoreBand = "low" | "fair" | "good" | "high";

/** Ordinal band for a 0–100 score. Always shown together with the number. */
export function getScoreBand(score: number): ScoreBand {
  if (score >= 80) return "high";
  if (score >= 60) return "good";
  if (score >= 40) return "fair";
  return "low";
}

export const SCORE_BAND_LABELS: Record<ScoreBand, string> = {
  low: "Nizko",
  fair: "Zmerno",
  good: "Dobro",
  high: "Odlično",
};

export const INDEX_ORDER: IndexId[] = [
  "composite",
  "timeFreedom",
  "financialSecurity",
  "promiseReality",
  "leadership",
];

/**
 * Domain types for the ZaslužimVeč prototype.
 * Shapes mirror what a future API would return, so `src/lib/data.ts`
 * can later swap static imports for fetch calls without touching components.
 */

export type IndustryId =
  | "it"
  | "proizvodnja"
  | "trgovina"
  | "zdravstvo"
  | "gradbenistvo"
  | "logistika"
  | "finance"
  | "gostinstvo";

/** Slovenian statistical regions (NUTS 3). */
export type RegionId =
  | "pomurska"
  | "podravska"
  | "koroska"
  | "savinjska"
  | "zasavska"
  | "posavska"
  | "jugovzhodna"
  | "osrednjeslovenska"
  | "gorenjska"
  | "primorsko-notranjska"
  | "goriska"
  | "obalno-kraska";

export type SizeId = "mikro" | "malo" | "srednje" | "veliko";

/** The four measured sub-indices. The composite is derived in `scoring.ts`. */
export type SubIndexId =
  | "timeFreedom"
  | "financialSecurity"
  | "promiseReality"
  | "leadership";

export type IndexId = "composite" | SubIndexId;

/** Each value is 0–100. */
export type SubIndexScores = Record<SubIndexId, number>;

export type Registration =
  | { kind: "domestic" }
  | {
      kind: "foreign";
      /** Country of registration in Slovenian, e.g. "Avstrija". */
      country: string;
      /** Source of the registration fact; null until filled in. */
      source: string | null;
      /** ISO date (YYYY-MM-DD) when the fact was verified; null until verified. */
      verifiedAt: string | null;
    };

export interface Company {
  slug: string;
  name: string;
  industry: IndustryId;
  region: RegionId;
  size: SizeId;
  /** Short neutral description (demo). */
  description: string;
  registration: Registration;
  /** True when the company has claimed its profile (right of reply). */
  claimed: boolean;
}

export interface BreakdownItem {
  label: string;
  /** 0–100 */
  value: number;
}

export interface PromiseRealityItem {
  area: string;
  /** Share of respondents (0–100) who say the promise was clearly stated at hiring. */
  promised: number;
  /** Share of respondents (0–100) who say the promise matched reality after 6–12 months. */
  delivered: number;
}

/** Distribution of overall 1–5 star-style ratings; index 0 = rating 1. */
export type RatingDistribution = [number, number, number, number, number];

export interface RatingAggregate {
  slug: string;
  ratingCount: number;
  subIndices: SubIndexScores;
  distribution: RatingDistribution;
  promiseReality: PromiseRealityItem[];
  timeFreedom: BreakdownItem[];
  financialSecurity: BreakdownItem[];
  /** Median reported wage adjustment in %, demo values. */
  wageAdjustment: { last12Months: number; last24Months: number };
  /** ISO date of the last batch publication. */
  updatedAt: string;
}

export interface TrendPoint {
  /** ISO month, YYYY-MM */
  month: string;
  composite: number;
  financialSecurity: number;
  /** Cumulative reported wage adjustment since start of series, %. */
  wageIndex: number;
}

export interface InflationPoint {
  month: string;
  /** Cumulative placeholder inflation since start of series, %. */
  cumulative: number;
}

export type Tenure = "do-6" | "6-12" | "1-3" | "3-plus";

export interface Comment {
  id: string;
  slug: string;
  /** Published as quarter only (e.g. "2026-Q3") to protect anonymity. */
  quarter: string;
  department: string;
  tenure: Tenure;
  positive: string;
  negative: string;
  recommends: boolean;
}

export interface CompanyResponse {
  slug: string;
  author: string;
  /** ISO date */
  publishedAt: string;
  text: string;
}

/** Joined view model used by pages. */
export interface CompanyWithScores extends Company {
  aggregate: RatingAggregate;
  /** Null when ratingCount < MIN_RATINGS_FOR_SCORE. */
  scores: (SubIndexScores & { composite: number }) | null;
}

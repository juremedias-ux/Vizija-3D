/**
 * Data-access layer. Pages and components read data ONLY through this module.
 * To connect a real API later, replace the static imports below with fetch
 * calls (keeping the same return types); callers do not need to change.
 */
import { aggregates } from "@/data/aggregates";
import { comments } from "@/data/comments";
import { companies } from "@/data/companies";
import { responses } from "@/data/responses";
import { inflationPlaceholder, trends } from "@/data/trends";
import { computeCompositeIndex, hasEnoughRatings } from "./scoring";
import type {
  Comment,
  CompanyResponse,
  CompanyWithScores,
  IndexId,
  InflationPoint,
  TrendPoint,
} from "./types";

function joinCompany(slug: string): CompanyWithScores | undefined {
  const company = companies.find((c) => c.slug === slug);
  const aggregate = aggregates.find((a) => a.slug === slug);
  if (!company || !aggregate) return undefined;
  const scores = hasEnoughRatings(aggregate.ratingCount)
    ? { ...aggregate.subIndices, composite: computeCompositeIndex(aggregate.subIndices) }
    : null;
  return { ...company, aggregate, scores };
}

const allCompanies: CompanyWithScores[] = companies
  .map((c) => joinCompany(c.slug))
  .filter((c): c is CompanyWithScores => c !== undefined);

export function getCompanies(): CompanyWithScores[] {
  return allCompanies;
}

export function getCompany(slug: string): CompanyWithScores | undefined {
  return allCompanies.find((c) => c.slug === slug);
}

export function getCompanySlugs(): string[] {
  return allCompanies.map((c) => c.slug);
}

/** Companies with a published score, sorted descending by the given index. */
export function getRanking(index: IndexId = "composite", limit?: number): CompanyWithScores[] {
  const ranked = allCompanies
    .filter((c) => c.scores !== null)
    .sort((a, b) => (b.scores?.[index] ?? 0) - (a.scores?.[index] ?? 0));
  return limit ? ranked.slice(0, limit) : ranked;
}

/** Comments are only published when the minimum sample size is reached. */
export function getComments(slug: string): Comment[] {
  const company = getCompany(slug);
  if (!company?.scores) return [];
  return comments.filter((c) => c.slug === slug);
}

export function getCompanyResponse(slug: string): CompanyResponse | undefined {
  return responses.find((r) => r.slug === slug);
}

export function getTrend(slug: string): TrendPoint[] {
  const company = getCompany(slug);
  if (!company?.scores) return [];
  return trends[slug] ?? [];
}

export function getInflationPlaceholder(): InflationPoint[] {
  return inflationPlaceholder;
}

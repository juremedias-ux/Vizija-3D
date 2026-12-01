import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { CompanyMeta } from "@/components/CompanyMeta";
import { ForeignEmployerBadge } from "@/components/ForeignEmployerBadge";
import { ScoreBadge } from "@/components/ScoreBadge";
import { INDICES } from "@/data/taxonomy";
import { pluralizeRatings } from "@/lib/format";
import type { CompanyWithScores, IndexId } from "@/lib/types";
import { card, cx } from "@/lib/ui";

/** Mobile ranking card and generic company teaser. */
export function CompanyCard({
  company,
  rank,
  index = "composite",
}: {
  company: CompanyWithScores;
  rank?: number;
  index?: IndexId;
}) {
  const value = company.scores ? company.scores[index] : null;
  return (
    <article className={cx(card, "relative flex flex-col gap-4 p-5")}>
      <div className="flex items-start gap-3">
        {rank !== undefined && (
          <span className="mt-0.5 w-7 shrink-0 text-lg font-semibold tabular-nums text-fg-muted">
            {rank}.
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.05rem] font-semibold leading-snug">
            <Link href={`/podjetje/${company.slug}/`} className="after:absolute after:inset-0 hover:underline">
              {company.name}
            </Link>
          </h3>
          <CompanyMeta company={company} />
        </div>
        <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-fg-muted" />
      </div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-xs text-fg-muted">{INDICES[index].shortName}</p>
          <ScoreBadge value={value} decimals={index === "composite" ? 1 : 0} />
        </div>
        <p className="text-xs text-fg-muted">{pluralizeRatings(company.aggregate.ratingCount)}</p>
      </div>
      {company.registration.kind === "foreign" && (
        <div className="relative z-10">
          <ForeignEmployerBadge registration={company.registration} />
        </div>
      )}
    </article>
  );
}

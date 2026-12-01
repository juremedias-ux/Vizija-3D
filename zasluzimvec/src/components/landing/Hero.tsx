import Link from "next/link";
import { DemoBadge } from "@/components/DemoBadge";
import { ScoreRing } from "@/components/ScoreRing";
import { INDICES } from "@/data/taxonomy";
import { pluralizeRatings } from "@/lib/format";
import type { CompanyWithScores } from "@/lib/types";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { HeroStage } from "./HeroStage";

export function Hero({ featured }: { featured: CompanyWithScores }) {
  const scores = featured.scores!;
  return (
    <section aria-labelledby="hero-naslov" className="overflow-hidden bg-surface pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="container-page grid-12">
        <div className="col-span-12 text-center lg:col-span-10 lg:col-start-2">
          <div className="motion-safe:animate-[fade-up_0.9s_cubic-bezier(0.2,0.7,0.2,1)_both]">
            <p className="text-lead font-semibold text-fg-muted">ZaslužimVeč</p>
            <h1 id="hero-naslov" className="mt-4 text-display font-bold">
              Zaslužiš več <br className="hidden sm:block" />
              <span className="text-gradient">kot obljube.</span>
            </h1>
          </div>
          <div className="motion-safe:animate-[fade-up_0.9s_0.15s_cubic-bezier(0.2,0.7,0.2,1)_both]">
            <p className="mx-auto mt-6 max-w-2xl text-lead text-fg-muted">
              Anonimne ocene zaposlenih pokažejo, kakšno je delo v podjetju v resnici. Preden
              podpišeš pogodbo.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/oceni/" className={buttonPrimary}>
                Oceni delodajalca
              </Link>
              <Link href="/lestvica/" className={buttonSecondary}>
                Poglej lestvico
              </Link>
            </div>
          </div>
        </div>
        <div className="col-span-12 mt-16 md:mt-24 lg:col-span-10 lg:col-start-2">
          <HeroStage>
            <div className="rounded-card-lg bg-surface-alt p-6 shadow-card-hover sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xl font-semibold tracking-tight">{featured.name}</p>
                  <p className="text-sm text-fg-muted">{pluralizeRatings(featured.aggregate.ratingCount)}</p>
                </div>
                <DemoBadge />
              </div>
              <div className="mt-8 grid grid-cols-2 items-start gap-6 sm:grid-cols-3 lg:grid-cols-5">
                <ScoreRing
                  value={scores.composite}
                  decimals={1}
                  label={INDICES.composite.shortName}
                  size="md"
                  className="col-span-2 sm:col-span-3 lg:col-span-1"
                />
                <ScoreRing value={scores.timeFreedom} label={INDICES.timeFreedom.shortName} size="sm" />
                <ScoreRing value={scores.financialSecurity} label={INDICES.financialSecurity.shortName} size="sm" />
                <ScoreRing value={scores.promiseReality} label={INDICES.promiseReality.shortName} size="sm" />
                <ScoreRing value={scores.leadership} label={INDICES.leadership.shortName} size="sm" />
              </div>
            </div>
          </HeroStage>
        </div>
      </div>
    </section>
  );
}

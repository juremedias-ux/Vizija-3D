import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CompanyMeta } from "@/components/CompanyMeta";
import { DemoBadge } from "@/components/DemoBadge";
import { Reveal } from "@/components/Reveal";
import { ScoreBadge } from "@/components/ScoreBadge";
import type { CompanyWithScores } from "@/lib/types";
import { buttonSecondary } from "@/lib/ui";

export function TopFive({ companies }: { companies: CompanyWithScores[] }) {
  return (
    <section id="lestvica" aria-labelledby="lestvica-naslov" className="bg-surface py-24 md:py-36">
      <div className="container-page grid-12 gap-y-12">
        <Reveal className="col-span-12 lg:col-span-5">
          <DemoBadge />
          <h2 id="lestvica-naslov" className="mt-4 text-headline font-semibold">
            Kdo vodi? <span className="text-fg-muted">Odločajo zaposleni.</span>
          </h2>
          <p className="mt-5 text-lead text-fg-muted">
            Prvih pet po skupnem indeksu zadovoljstva zaposlenih.
          </p>
          <Link href="/lestvica/" className={`${buttonSecondary} mt-8`}>
            Celotna lestvica <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>
        <ol className="col-span-12 divide-y divide-line-soft rounded-card-lg bg-surface-alt px-2 lg:col-span-7">
          {companies.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 0.06} className="flex items-center gap-4 px-4 py-5 sm:gap-6">
                <span className="w-8 text-title font-semibold tabular-nums text-fg-muted">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <Link href={`/podjetje/${c.slug}/`} className="font-semibold hover:underline">
                    {c.name}
                  </Link>
                  <CompanyMeta company={c} />
                </div>
                <ScoreBadge value={c.scores?.composite ?? null} decimals={1} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

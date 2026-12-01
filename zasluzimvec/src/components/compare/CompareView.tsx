"use client";

import { Plus, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId } from "react";
import { ChartFrame, DataTable, LegendItem } from "@/components/charts/ChartFrame";
import { LazyLineTrendChart as LineTrendChart } from "@/components/charts/LazyLineTrendChart";
import type { LineSeries } from "@/components/charts/LineTrendChart";
import { CompanyMeta } from "@/components/CompanyMeta";
import { ForeignEmployerBadge } from "@/components/ForeignEmployerBadge";
import { HiddenScore } from "@/components/ScoreBadge";
import { ScoreRing } from "@/components/ScoreRing";
import { INDICES } from "@/data/taxonomy";
import { formatDecimal, formatMonthLong, formatScore, pluralizeRatings } from "@/lib/format";
import { INDEX_ORDER } from "@/lib/scoring";
import type { CompanyWithScores, TrendPoint } from "@/lib/types";
import { buttonPrimary, card, cx } from "@/lib/ui";

export const MAX_COMPARE = 3;

/** Fixed categorical slots; color follows the selection slot, never the rank. */
const SLOT_COLORS = ["--color-series-1", "--color-series-2", "--color-series-3"] as const;
const SLOT_BG = ["bg-series-1", "bg-series-2", "bg-series-3"] as const;

export function parseSelection(raw: string | null, valid: Set<string>): string[] {
  if (!raw) return [];
  const unique = [...new Set(raw.split(",").map((s) => s.trim()))];
  return unique.filter((s) => valid.has(s)).slice(0, MAX_COMPARE);
}

export function CompareView(props: { companies: CompanyWithScores[]; trends: Record<string, TrendPoint[]> }) {
  const searchParams = useSearchParams();
  return <CompareBody {...props} selectionParam={searchParams.get("p")} />;
}

/** Also used as the Suspense fallback (empty selection) during static prerender. */
export function CompareBody({
  companies,
  trends,
  selectionParam,
}: {
  companies: CompanyWithScores[];
  trends: Record<string, TrendPoint[]>;
  selectionParam: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const addId = useId();
  const valid = new Set(companies.map((c) => c.slug));
  const selection = parseSelection(selectionParam, valid);
  const selected = selection
    .map((slug) => companies.find((c) => c.slug === slug))
    .filter((c): c is CompanyWithScores => Boolean(c));

  const update = (next: string[]) => {
    const query = next.length ? `?p=${next.join(",")}` : "";
    router.replace(`${pathname}${query}`, { scroll: false });
  };

  const available = companies.filter((c) => !selection.includes(c.slug));
  const scored = selected.filter((c) => c.scores);

  const chartData = (trends[scored[0]?.slug ?? ""] ?? []).map((point, i) => {
    const row: { month: string } & Record<string, number | string> = { month: point.month };
    for (const c of scored) row[c.slug] = trends[c.slug]?.[i]?.composite ?? 0;
    return row;
  });
  const series: LineSeries[] = scored.map((c) => ({
    key: c.slug,
    name: c.name,
    colorVar: SLOT_COLORS[selection.indexOf(c.slug)] ?? SLOT_COLORS[0],
  }));

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-end gap-3">
        {selected.map((c, i) => (
          <span key={c.slug} className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-line bg-surface py-1 pl-4 pr-1 text-sm font-medium">
            <span aria-hidden="true" className={cx("size-2.5 rounded-full", SLOT_BG[i])} />
            {c.name}
            <button
              type="button"
              onClick={() => update(selection.filter((s) => s !== c.slug))}
              className="inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-alt"
              aria-label={`Odstrani ${c.name} iz primerjave`}
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </span>
        ))}
        {selection.length < MAX_COMPARE && (
          <div className="flex flex-col gap-1">
            <label htmlFor={addId} className="px-1 text-xs font-medium text-fg-muted">
              Dodaj podjetje ({selection.length}/{MAX_COMPARE})
            </label>
            <div className="relative">
              <Plus aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
              <select
                id={addId}
                value=""
                onChange={(e) => e.target.value && update([...selection, e.target.value])}
                className="h-10 max-w-[18rem] appearance-none rounded-pill border border-line bg-surface pl-9 pr-4 text-sm font-medium"
              >
                <option value="">Izberi podjetje …</option>
                {available.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {selected.length === 0 ? (
        <div className="rounded-card-lg bg-surface-alt px-6 py-16 text-center">
          <p className="text-title font-semibold">Izberi do tri podjetja.</p>
          <p className="mx-auto mt-3 max-w-md text-fg-muted">
            Izbor se shrani v naslov strani, zato lahko primerjavo deliš s povezavo.
          </p>
          <button
            type="button"
            className={cx(buttonPrimary, "mt-8")}
            onClick={() =>
              update(
                [...companies]
                  .filter((c) => c.scores)
                  .sort((a, b) => (b.scores?.composite ?? 0) - (a.scores?.composite ?? 0))
                  .slice(0, MAX_COMPARE)
                  .map((c) => c.slug),
              )
            }
          >
            Primerjaj prve tri na lestvici
          </button>
        </div>
      ) : (
        <>
          <div className={cx("grid gap-6", selected.length === 1 ? "md:grid-cols-1" : selected.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
            {selected.map((c, i) => (
              <article key={c.slug} className={cx(card, "flex flex-col gap-5 p-6")}>
                <div className="flex items-start gap-3">
                  <span aria-hidden="true" className={cx("mt-2 size-3 shrink-0 rounded-full", SLOT_BG[i])} />
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold leading-snug">
                      <Link href={`/podjetje/${c.slug}/`} className="hover:underline">
                        {c.name}
                      </Link>
                    </h2>
                    <CompanyMeta company={c} />
                    <p className="mt-1 text-xs text-fg-muted">{pluralizeRatings(c.aggregate.ratingCount)}</p>
                  </div>
                </div>
                {c.registration.kind === "foreign" && (
                  <div>
                    <ForeignEmployerBadge registration={c.registration} />
                  </div>
                )}
                {c.scores ? (
                  <ScoreRing value={c.scores.composite} decimals={1} label={INDICES.composite.name} size="md" />
                ) : (
                  <div className="py-6 text-center">
                    <HiddenScore />
                  </div>
                )}
              </article>
            ))}
          </div>

          <section aria-labelledby="indeksi-primerjava" className={cx(card, "p-6 sm:p-8")}>
            <h2 id="indeksi-primerjava" className="text-title font-semibold">
              Indeksi
            </h2>
            <div className="mt-6 space-y-8">
              {INDEX_ORDER.map((id) => (
                <div key={id}>
                  <h3 className="mb-3 font-semibold">{INDICES[id].name}</h3>
                  <ul className="space-y-2">
                    {selected.map((c, i) => {
                      const value = c.scores?.[id] ?? null;
                      return (
                        <li key={c.slug} className="grid grid-cols-[minmax(0,9rem)_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[minmax(0,16rem)_1fr_auto]">
                          <span className="truncate text-fg-muted">{c.name}</span>
                          <span aria-hidden="true" className="h-3 rounded-pill bg-line-soft">
                            {value !== null && (
                              <span className={cx("block h-full rounded-pill", SLOT_BG[i])} style={{ width: `${value}%` }} />
                            )}
                          </span>
                          <span className="w-14 text-right font-semibold tabular-nums">
                            {value === null ? (
                              <span className="font-normal text-fg-muted">—</span>
                            ) : (
                              formatScore(value, id === "composite" ? 1 : 0)
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            {selected.some((c) => !c.scores) && (
              <p className="mt-6 text-sm text-fg-muted">— pomeni, da ima podjetje premalo ocen za prikaz.</p>
            )}
          </section>

          {scored.length > 0 && (
            <ChartFrame
              title="Skupni indeks v zadnjih 24 mesecih"
              description="Mesečna vrednost, lestvica 0–100"
              legend={
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {series.map((s) => (
                    <LegendItem key={s.key} color={s.colorVar} label={s.name} />
                  ))}
                </div>
              }
              table={
                <DataTable
                  caption="Skupni indeks po mesecih za izbrana podjetja"
                  headers={["Mesec", ...scored.map((c) => c.name)]}
                  rows={chartData.map((row) => [
                    formatMonthLong(row.month),
                    ...scored.map((c) => formatDecimal(Number(row[c.slug]))),
                  ])}
                />
              }
            >
              <LineTrendChart
                data={chartData}
                series={series}
                format="score"
                domain={[0, 100]}
                ariaLabel="Primerjava skupnega indeksa izbranih podjetij po mesecih. Podatki so na voljo v tabeli."
                height={320}
              />
            </ChartFrame>
          )}
        </>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CompanyCard } from "@/components/CompanyCard";
import { CompanyMeta } from "@/components/CompanyMeta";
import { FilterBar, type SelectFilter } from "@/components/FilterBar";
import { ForeignEmployerBadge } from "@/components/ForeignEmployerBadge";
import { ScoreBadge } from "@/components/ScoreBadge";
import { INDICES, INDUSTRIES, REGIONS, SIZES } from "@/data/taxonomy";
import { formatInteger, formatScore } from "@/lib/format";
import { INDEX_ORDER } from "@/lib/scoring";
import type { CompanyWithScores, IndexId } from "@/lib/types";
import { cx } from "@/lib/ui";

type SortId = "score-desc" | "score-asc" | "name" | "ratings";

const SORT_OPTIONS: { value: SortId; label: string }[] = [
  { value: "score-desc", label: "Najvišja ocena" },
  { value: "score-asc", label: "Najnižja ocena" },
  { value: "name", label: "Ime (A–Ž)" },
  { value: "ratings", label: "Največ ocen" },
];

const collator = new Intl.Collator("sl-SI", { sensitivity: "base" });

function normalize(text: string): string {
  return text.toLocaleLowerCase("sl-SI").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function RankingsView({ companies }: { companies: CompanyWithScores[] }) {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [region, setRegion] = useState("");
  const [size, setSize] = useState("");
  const [index, setIndex] = useState<IndexId>("composite");
  const [sort, setSort] = useState<SortId>("score-desc");

  const results = useMemo(() => {
    const q = normalize(search.trim());
    const filtered = companies.filter(
      (c) =>
        (!q || normalize(c.name).includes(q)) &&
        (!industry || c.industry === industry) &&
        (!region || c.region === region) &&
        (!size || c.size === size),
    );
    const score = (c: CompanyWithScores) => c.scores?.[index] ?? null;
    return filtered.sort((a, b) => {
      if (sort === "name") return collator.compare(a.name, b.name);
      if (sort === "ratings") return b.aggregate.ratingCount - a.aggregate.ratingCount;
      const sa = score(a);
      const sb = score(b);
      // Hidden scores always go last.
      if (sa === null && sb === null) return collator.compare(a.name, b.name);
      if (sa === null) return 1;
      if (sb === null) return -1;
      return sort === "score-desc" ? sb - sa : sa - sb;
    });
  }, [companies, search, industry, region, size, index, sort]);

  const showRank = sort === "score-desc";
  const canReset = Boolean(search || industry || region || size || index !== "composite" || sort !== "score-desc");

  const filters: SelectFilter[] = [
    {
      id: "industry",
      label: "Panoga",
      value: industry,
      onChange: setIndustry,
      options: [{ value: "", label: "Vse panoge" }, ...Object.entries(INDUSTRIES).map(([value, label]) => ({ value, label }))],
    },
    {
      id: "region",
      label: "Regija",
      value: region,
      onChange: setRegion,
      options: [{ value: "", label: "Vse regije" }, ...Object.entries(REGIONS).map(([value, label]) => ({ value, label }))],
    },
    {
      id: "size",
      label: "Velikost podjetja",
      value: size,
      onChange: setSize,
      options: [
        { value: "", label: "Vse velikosti" },
        ...Object.entries(SIZES).map(([value, s]) => ({ value, label: `${s.label} (${s.range})` })),
      ],
    },
    {
      id: "index",
      label: "Indeks",
      value: index,
      onChange: (v) => setIndex(v as IndexId),
      options: INDEX_ORDER.map((id) => ({ value: id, label: INDICES[id].shortName })),
    },
    {
      id: "sort",
      label: "Razvrsti po",
      value: sort,
      onChange: (v) => setSort(v as SortId),
      options: SORT_OPTIONS,
    },
  ];

  const reset = () => {
    setSearch("");
    setIndustry("");
    setRegion("");
    setSize("");
    setIndex("composite");
    setSort("score-desc");
  };

  let rank = 0;
  const ranks = results.map((c) => (c.scores ? ++rank : null));

  return (
    <div className="flex flex-col gap-8">
      <FilterBar filters={filters} search={search} onSearch={setSearch} onReset={reset} canReset={canReset} />
      <p aria-live="polite" className="text-sm text-fg-muted">
        {results.length === 0
          ? "Ni zadetkov."
          : `Prikazanih podjetij: ${formatInteger(results.length)} od ${formatInteger(companies.length)}`}
      </p>

      {results.length === 0 ? (
        <div className="rounded-card-lg bg-surface-alt px-6 py-16 text-center">
          <p className="text-lg font-semibold">Nobeno podjetje ne ustreza izbranim filtrom.</p>
          <p className="mt-2 text-fg-muted">Poskusi z drugačnim iskanjem ali ponastavi filtre.</p>
          <button type="button" onClick={reset} className="mt-6 font-medium text-accent-deep-blue underline underline-offset-4">
            Ponastavi filtre
          </button>
        </div>
      ) : (
        <>
          <h2 className="sr-only">Rezultati</h2>
          {/* Mobile and tablet: cards */}
          <ul className="grid gap-4 md:grid-cols-2 lg:hidden">
            {results.map((c, i) => (
              <li key={c.slug}>
                <CompanyCard company={c} index={index} rank={showRank ? (ranks[i] ?? undefined) : undefined} />
              </li>
            ))}
          </ul>

          {/* Desktop: table */}
          <div className="hidden overflow-hidden rounded-card-lg bg-surface shadow-card lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Lestvica podjetij po indeksu {INDICES[index].shortName.toLowerCase()} (demo podatki)
              </caption>
              <thead className="bg-surface-alt text-xs font-semibold text-fg-muted">
                <tr>
                  <th scope="col" className="w-14 px-5 py-4">
                    #
                  </th>
                  <th scope="col" className="px-3 py-4">
                    Podjetje
                  </th>
                  {INDEX_ORDER.map((id) => (
                    <th
                      key={id}
                      scope="col"
                      aria-sort={id === index && sort.startsWith("score") ? (sort === "score-desc" ? "descending" : "ascending") : undefined}
                      className={cx("px-3 py-4 text-right", id === index && "text-fg")}
                    >
                      {INDICES[id].shortName}
                    </th>
                  ))}
                  <th scope="col" className="px-5 py-4 text-right">
                    Ocene
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft">
                {results.map((c, i) => (
                  <tr key={c.slug} className="align-middle hover:bg-surface-alt/60">
                    <td className="px-5 py-4 text-lg font-semibold tabular-nums text-fg-muted">
                      {showRank && ranks[i] ? `${ranks[i]}.` : ""}
                    </td>
                    <th scope="row" className="px-3 py-4 font-normal">
                      <Link href={`/podjetje/${c.slug}/`} className="font-semibold hover:underline">
                        {c.name}
                      </Link>
                      <CompanyMeta company={c} />
                      {c.registration.kind === "foreign" && (
                        <div className="mt-2">
                          <ForeignEmployerBadge registration={c.registration} />
                        </div>
                      )}
                    </th>
                    {INDEX_ORDER.map((id) => (
                      <td key={id} className={cx("px-3 py-4 text-right tabular-nums", id === index ? "bg-accent-soft/50" : "text-fg-muted")}>
                        {c.scores === null ? (
                          id === index ? (
                            <ScoreBadge value={null} />
                          ) : (
                            <span aria-label="ni podatka">—</span>
                          )
                        ) : id === index ? (
                          <ScoreBadge value={c.scores[id]} decimals={id === "composite" ? 1 : 0} />
                        ) : (
                          formatScore(c.scores[id], id === "composite" ? 1 : 0)
                        )}
                      </td>
                    ))}
                    <td className="px-5 py-4 text-right tabular-nums text-fg-muted">{formatInteger(c.aggregate.ratingCount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

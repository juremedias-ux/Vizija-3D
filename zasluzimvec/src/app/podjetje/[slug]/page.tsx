import { BadgeCheck, GitCompareArrows } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChartFrame, DataTable, LegendItem } from "@/components/charts/ChartFrame";
import { LazyLineTrendChart as LineTrendChart } from "@/components/charts/LazyLineTrendChart";
import { CommentList } from "@/components/company/CommentList";
import { CompanyResponseBlock } from "@/components/company/CompanyResponseBlock";
import { CompanyMeta } from "@/components/CompanyMeta";
import { DemoBadge } from "@/components/DemoBadge";
import { ForeignEmployerBadge } from "@/components/ForeignEmployerBadge";
import { BreakdownBars, DistributionBars, PromiseRealityBars } from "@/components/HorizontalBars";
import { LocalNav } from "@/components/layout/LocalNav";
import { ScoreRing } from "@/components/ScoreRing";
import { INDICES } from "@/data/taxonomy";
import {
  getCompany,
  getCompanyResponse,
  getComments,
  getCompanySlugs,
  getInflationPlaceholder,
  getTrend,
} from "@/lib/data";
import { formatDate, formatDecimal, formatMonthLong, formatPercent, pluralizeRatings } from "@/lib/format";
import { MIN_RATINGS_FOR_SCORE } from "@/lib/scoring";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCompanySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) return {};
  const description = company.scores
    ? `${company.name}: skupni indeks zadovoljstva zaposlenih ${formatDecimal(company.scores.composite)} od 100 (${pluralizeRatings(company.aggregate.ratingCount)}). Demo podatki.`
    : `${company.name}: premalo ocen za prikaz rezultata. Demo podatki.`;
  return {
    title: company.name,
    description,
    alternates: { canonical: `/podjetje/${slug}/` },
    openGraph: { title: `${company.name} | ZaslužimVeč`, description, url: `/podjetje/${slug}/` },
  };
}

const SECTIONS = [
  { href: "#indeksi", label: "Indeksi" },
  { href: "#trend", label: "Trend" },
  { href: "#obljube", label: "Obljube" },
  { href: "#podrobnosti", label: "Podrobnosti" },
  { href: "#komentarji", label: "Komentarji" },
];

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) notFound();

  const { scores, aggregate } = company;
  const response = getCompanyResponse(slug);

  return (
    <>
      <LocalNav title={company.name} links={scores ? SECTIONS : []} />

      <header className="container-page pb-12 pt-14 md:pt-20">
        <div className="flex flex-wrap items-center gap-2">
          <DemoBadge />
          {company.claimed && (
            <span className="inline-flex items-center gap-1.5 rounded-pill bg-accent-soft px-3 py-1 text-xs font-medium text-accent-deep-blue">
              <BadgeCheck aria-hidden="true" className="size-3.5" />
              Profil prevzet
            </span>
          )}
          {company.registration.kind === "foreign" && <ForeignEmployerBadge registration={company.registration} />}
        </div>
        <h1 className="mt-5 max-w-4xl text-headline font-semibold">{company.name}</h1>
        <div className="mt-3">
          <CompanyMeta company={company} />
        </div>
        <p className="mt-4 max-w-2xl text-lead text-fg-muted">{company.description}</p>
        <p className="mt-4 text-sm text-fg-muted">
          {pluralizeRatings(aggregate.ratingCount)} · Zadnja objava: {formatDate(aggregate.updatedAt)}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={`/oceni/?podjetje=${slug}`} className={buttonPrimary}>
            Oceni to podjetje
          </Link>
          <Link href={`/primerjava/?p=${slug}`} className={buttonSecondary}>
            <GitCompareArrows aria-hidden="true" className="size-4" />
            Primerjaj z drugimi
          </Link>
        </div>
      </header>

      {!scores ? (
        <section aria-labelledby="premalo-naslov" className="container-page pb-24">
          <div className="rounded-card-lg bg-surface-alt px-6 py-16 text-center sm:px-12">
            <h2 id="premalo-naslov" className="text-title font-semibold">
              Premalo ocen za prikaz
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-fg-muted">
              Podjetje ima {pluralizeRatings(aggregate.ratingCount)}. Rezultate in komentarje objavimo šele, ko jih je
              vsaj {MIN_RATINGS_FOR_SCORE}. Tako varujemo anonimnost ocenjevalcev in zagotovimo zanesljivejši rezultat.
            </p>
            <Link href={`/oceni/?podjetje=${slug}`} className={`${buttonPrimary} mt-8`}>
              Dodaj svojo oceno
            </Link>
          </div>
        </section>
      ) : (
        <ProfileBody slug={slug} />
      )}

      <section aria-labelledby="odziv-naslov" className="container-page pb-24">
        <h2 id="odziv-naslov" className="mb-6 text-title font-semibold">
          Odziv podjetja
        </h2>
        <CompanyResponseBlock response={response} companyName={company.name} />
      </section>
    </>
  );
}

function ProfileBody({ slug }: { slug: string }) {
  const company = getCompany(slug)!;
  const scores = company.scores!;
  const { aggregate } = company;
  const trend = getTrend(slug);
  const inflation = getInflationPlaceholder();
  const comments = getComments(slug);

  const trendData = trend.map((p) => ({ month: p.month, composite: p.composite }));
  const wageData = trend.map((p, i) => ({
    month: p.month,
    wage: p.wageIndex,
    inflation: inflation[i]?.cumulative ?? 0,
  }));
  const wageMax = Math.ceil(Math.max(...wageData.map((d) => Math.max(d.wage, d.inflation)), 1) + 1);

  return (
    <>
      <section id="indeksi" aria-labelledby="indeksi-naslov" className="bg-surface-alt py-20">
        <div className="container-page">
          <h2 id="indeksi-naslov" className="text-title font-semibold">
            Indeksi
          </h2>
          <div className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-10 md:grid-cols-5">
            <ScoreRing
              value={scores.composite}
              decimals={1}
              label={INDICES.composite.name}
              size="lg"
              className="col-span-2 md:col-span-1"
            />
            <ScoreRing value={scores.timeFreedom} label={INDICES.timeFreedom.name} />
            <ScoreRing value={scores.financialSecurity} label={INDICES.financialSecurity.name} />
            <ScoreRing value={scores.promiseReality} label={INDICES.promiseReality.name} />
            <ScoreRing value={scores.leadership} label={INDICES.leadership.name} />
          </div>
        </div>
      </section>

      <section id="trend" aria-labelledby="trend-naslov" className="container-page py-20">
        <h2 id="trend-naslov" className="text-title font-semibold">
          Trend v zadnjih 24 mesecih
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ChartFrame
            title="Skupni indeks zadovoljstva"
            description="Mesečna vrednost, lestvica 0–100"
            table={
              <DataTable
                caption="Skupni indeks po mesecih"
                headers={["Mesec", "Skupni indeks"]}
                rows={trendData.map((d) => [formatMonthLong(d.month), formatDecimal(d.composite)])}
              />
            }
          >
            <LineTrendChart
              data={trendData}
              series={[{ key: "composite", name: "Skupni indeks", colorVar: "--color-series-1" }]}
              format="score"
              domain={[0, 100]}
              ariaLabel={`Graf skupnega indeksa od ${formatMonthLong(trendData[0]!.month)} do ${formatMonthLong(trendData.at(-1)!.month)}. Podatki so na voljo v tabeli.`}
            />
          </ChartFrame>
          <ChartFrame
            title="Usklajevanje plač in inflacija"
            description="Kumulativna sprememba od začetka obdobja, v %"
            legend={
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <LegendItem color="--color-series-1" label="Mediana usklajevanja plač (iz ocen)" />
                <LegendItem color="--color-chart-ref" label="Inflacija (DEMO – vir: SURS, dopolniti)" dashed />
              </div>
            }
            note={`Usklajevanje v zadnjih 12 mesecih: ${formatPercent(aggregate.wageAdjustment.last12Months, true)}, v zadnjih 24 mesecih: ${formatPercent(aggregate.wageAdjustment.last24Months, true)}. Inflacijska črta je nadomestni prikaz in ne vsebuje uradnih podatkov.`}
            table={
              <DataTable
                caption="Usklajevanje plač in inflacija po mesecih"
                headers={["Mesec", "Plače", "Inflacija (DEMO)"]}
                rows={wageData.map((d) => [
                  formatMonthLong(d.month),
                  formatPercent(d.wage, true),
                  formatPercent(d.inflation, true),
                ])}
              />
            }
          >
            <LineTrendChart
              data={wageData}
              series={[
                { key: "wage", name: "Plače", colorVar: "--color-series-1", step: true },
                { key: "inflation", name: "Inflacija (DEMO)", colorVar: "--color-chart-ref", dashed: true },
              ]}
              format="percent"
              domain={[0, wageMax]}
              ariaLabel="Graf kumulativnega usklajevanja plač v primerjavi z nadomestno inflacijsko črto. Podatki so na voljo v tabeli."
            />
          </ChartFrame>
        </div>
      </section>

      <section id="obljube" aria-labelledby="obljube-naslov" className="bg-surface-alt py-20">
        <div className="container-page grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 id="obljube-naslov" className="text-title font-semibold">
              Obljuba proti resničnosti
            </h2>
            <p className="mt-4 text-fg-muted">
              Delež zaposlenih, ki pravijo, da je bilo področje jasno obljubljeno ob zaposlitvi, in delež, pri katerih
              se je obljuba po 6–12 mesecih tudi uresničila.
            </p>
            <div className="mt-8">
              <h3 className="mb-4 font-semibold">Porazdelitev splošnih ocen</h3>
              <DistributionBars distribution={aggregate.distribution} />
            </div>
          </div>
          <div className="col-span-12 rounded-card-lg bg-surface p-6 shadow-card sm:p-8 lg:col-span-7 lg:col-start-6">
            <PromiseRealityBars items={aggregate.promiseReality} />
          </div>
        </div>
      </section>

      <section id="podrobnosti" aria-labelledby="podrobnosti-naslov" className="container-page py-20">
        <h2 id="podrobnosti-naslov" className="text-title font-semibold">
          Podrobnosti
        </h2>
        <p className="mt-3 text-fg-muted">Delež strinjanja s trditvijo, lestvica 0–100.</p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-card-lg bg-surface p-6 shadow-card sm:p-8">
            <h3 className="mb-6 text-lg font-semibold">{INDICES.timeFreedom.name}</h3>
            <BreakdownBars items={aggregate.timeFreedom} title={INDICES.timeFreedom.name} />
          </div>
          <div className="rounded-card-lg bg-surface p-6 shadow-card sm:p-8">
            <h3 className="mb-6 text-lg font-semibold">{INDICES.financialSecurity.name}</h3>
            <BreakdownBars items={aggregate.financialSecurity} title={INDICES.financialSecurity.name} />
          </div>
        </div>
      </section>

      <section id="komentarji" aria-labelledby="komentarji-naslov" className="bg-surface-alt py-20">
        <div className="container-page">
          <h2 id="komentarji-naslov" className="text-title font-semibold">
            Anonimni komentarji
          </h2>
          <p className="mb-8 mt-3 max-w-2xl text-fg-muted">
            Komentarje objavljamo po četrtletjih in brez podatkov, ki bi lahko razkrili avtorja.
          </p>
          <CommentList comments={comments} />
        </div>
      </section>
      <div className="h-20" />
    </>
  );
}

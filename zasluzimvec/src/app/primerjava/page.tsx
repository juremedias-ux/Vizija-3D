import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareBody, CompareView } from "@/components/compare/CompareView";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { getCompanies, getTrend } from "@/lib/data";

export const metadata: Metadata = {
  title: "Primerjava podjetij",
  description:
    "Primerjaj do tri delodajalce hkrati po petih indeksih zadovoljstva zaposlenih in trendu v zadnjih 24 mesecih. Demo podatki.",
  alternates: { canonical: "/primerjava/" },
  openGraph: { title: "Primerjava podjetij | ZaslužimVeč", url: "/primerjava/" },
};

export default function ComparePage() {
  const companies = getCompanies();
  const trends = Object.fromEntries(companies.map((c) => [c.slug, getTrend(c.slug)]));
  return (
    <>
      <LocalNav title="Primerjava" />
      <PageHeader
        demo
        title={
          <>
            Primerjaj <span className="text-gradient">do tri podjetja.</span>
          </>
        }
        lead="Izberi podjetja in poglej, kje se razlikujejo. Izbor ostane v naslovu strani."
      />
      <section aria-label="Primerjava" className="container-page pb-24">
        <Suspense fallback={<CompareBody companies={companies} trends={trends} selectionParam={null} />}>
          <CompareView companies={companies} trends={trends} />
        </Suspense>
      </section>
    </>
  );
}

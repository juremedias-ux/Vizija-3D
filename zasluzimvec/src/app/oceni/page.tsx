import type { Metadata } from "next";
import { Suspense } from "react";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { Survey } from "@/components/survey/Survey";
import { SurveyWithParams } from "@/components/survey/SurveyWithParams";
import { getCompanies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Oceni delodajalca",
  description:
    "Anonimno oceni svojega delodajalca v šestih kratkih korakih, do 5 minut. Prototip: ocena se ne shrani.",
  alternates: { canonical: "/oceni/" },
  openGraph: { title: "Oceni delodajalca | ZaslužimVeč", url: "/oceni/" },
};

export default function RatePage() {
  const companies = getCompanies()
    .map((c) => ({ value: c.slug, label: c.name }))
    .sort((a, b) => a.label.localeCompare(b.label, "sl-SI"));
  return (
    <>
      <LocalNav title="Oceni delodajalca" showCta={false} />
      <PageHeader
        title={
          <>
            Oceni delodajalca. <span className="text-gradient">Anonimno.</span>
          </>
        }
        lead="Šest kratkih korakov. Tvoja izkušnja pomaga drugim, da se odločijo bolje."
      />
      <section aria-label="Vprašalnik" className="container-page pb-24">
        {/* Fallback renders the same survey (no preselection) so nothing shifts on hydration. */}
        <Suspense fallback={<Survey companies={companies} />}>
          <SurveyWithParams companies={companies} />
        </Suspense>
      </section>
    </>
  );
}

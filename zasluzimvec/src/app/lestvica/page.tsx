import type { Metadata } from "next";
import Link from "next/link";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { RankingsView } from "@/components/rankings/RankingsView";
import { getCompanies } from "@/lib/data";
import { MIN_RATINGS_FOR_SCORE } from "@/lib/scoring";
import { linkText } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Lestvica delodajalcev",
  description:
    "Primerjaj delodajalce po zadovoljstvu zaposlenih, časovni svobodi, finančni varnosti, obljubah in vodenju. Filtriraj po panogi, regiji in velikosti. Demo podatki.",
  alternates: { canonical: "/lestvica/" },
  openGraph: { title: "Lestvica delodajalcev | ZaslužimVeč", url: "/lestvica/" },
};

export default function RankingsPage() {
  return (
    <>
      <LocalNav title="Lestvica" />
      <PageHeader
        demo
        title={
          <>
            Lestvica <span className="text-gradient">delodajalcev</span>
          </>
        }
        lead={
          <>
            Razvrščeno po ocenah zaposlenih. Rezultat prikažemo šele pri najmanj{" "}
            {MIN_RATINGS_FOR_SCORE} ocenah.{" "}
            <Link href="/metodologija/" className={linkText}>
              Kako računamo indekse
            </Link>
          </>
        }
      />
      <section aria-label="Lestvica podjetij" className="container-page pb-24">
        <RankingsView companies={getCompanies()} />
      </section>
    </>
  );
}

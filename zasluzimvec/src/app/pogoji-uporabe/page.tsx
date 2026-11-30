import type { Metadata } from "next";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { LegalDraftNotice, Prose } from "@/components/Prose";

export const metadata: Metadata = {
  title: "Pogoji uporabe",
  description: "Osnutek pogojev uporabe platforme ZaslužimVeč. Zahteva pravni pregled.",
  alternates: { canonical: "/pogoji-uporabe/" },
  openGraph: { title: "Pogoji uporabe | ZaslužimVeč", url: "/pogoji-uporabe/" },
};

export default function TermsPage() {
  return (
    <>
      <LocalNav title="Pogoji uporabe" />
      <PageHeader title="Pogoji uporabe" lead="Zadnja sprememba: [datum – dopolniti]" />
      <div className="container-page pb-24">
        <LegalDraftNotice />
        <Prose>
          <h2>1. Upravljavec platforme</h2>
          <p>[Naziv, sedež, matična številka in kontakt upravljavca – dopolniti]</p>
          <h2>2. Namen platforme</h2>
          <p>
            Platforma omogoča zaposlenim, da anonimno ocenijo delodajalca, in javnosti, da primerja združene rezultate.
            Rezultati izražajo mnenja ocenjevalcev in niso uradna ocena podjetja.
          </p>
          <h2>3. Pravila za oddajo ocen</h2>
          <ul>
            <li>Oceno lahko odda trenutni ali nekdanji zaposleni na podlagi lastne izkušnje.</li>
            <li>Besedila ne smejo vsebovati osebnih podatkov, žaljivih ali neresničnih navedb dejstev.</li>
            <li>Upravljavec lahko besedila pred objavo moderira ali jih ne objavi.</li>
          </ul>
          <h2>4. Pravice podjetij</h2>
          <p>
            Podjetja lahko prevzamejo profil in objavijo uradni odziv. Ocen ne morejo urejati ali brisati. Postopek za
            prijavo domnevno nezakonite vsebine: [dopolniti].
          </p>
          <h2>5. Omejitev odgovornosti</h2>
          <p>[Besedilo – dopolniti po pravnem pregledu]</p>
          <h2>6. Pristojno pravo</h2>
          <p>Za te pogoje se uporablja pravo Republike Slovenije. [Pristojnost sodišča – dopolniti]</p>
        </Prose>
      </div>
    </>
  );
}

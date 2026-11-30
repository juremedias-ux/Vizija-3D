import type { Metadata } from "next";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { LegalDraftNotice, Prose } from "@/components/Prose";

export const metadata: Metadata = {
  title: "Varstvo zasebnosti",
  description: "Osnutek politike zasebnosti platforme ZaslužimVeč. Prototip ne zbira osebnih podatkov. Zahteva pravni pregled.",
  alternates: { canonical: "/zasebnost/" },
  openGraph: { title: "Varstvo zasebnosti | ZaslužimVeč", url: "/zasebnost/" },
};

export default function PrivacyPage() {
  return (
    <>
      <LocalNav title="Zasebnost" />
      <PageHeader title="Varstvo zasebnosti" lead="Zadnja sprememba: [datum – dopolniti]" />
      <div className="container-page pb-24">
        <LegalDraftNotice />
        <Prose>
          <h2>Ta prototip</h2>
          <p>
            Prototip ne zbira, ne shranjuje in ne pošilja osebnih podatkov. Odgovori v vprašalniku ostanejo le v
            brskalniku, dokler je stran odprta. Ne uporabljamo analitike, sledilnikov ali zunanjih storitev.
          </p>
          <h2>Produkcijska različica (osnutek)</h2>
          <h3>Upravljavec</h3>
          <p>[Naziv in kontakt upravljavca ter pooblaščene osebe za varstvo podatkov – dopolniti]</p>
          <h3>Katere podatke bomo obdelovali</h3>
          <ul>
            <li>Podatke za preverjanje zaposlitve, ločeno od ocen in samo za čas preverjanja.</li>
            <li>Anonimne odgovore v vprašalniku, povezane le z enkratnim žetonom.</li>
            <li>Kontaktne podatke predstavnikov podjetij, ki prevzamejo profil.</li>
          </ul>
          <h3>Pravna podlaga in roki hrambe</h3>
          <p>[Pravna podlaga po Splošni uredbi o varstvu podatkov in roki hrambe – dopolniti]</p>
          <h3>Vaše pravice</h3>
          <p>
            Pravica do dostopa, popravka, izbrisa, omejitve obdelave, ugovora in pritožbe pri Informacijskem
            pooblaščencu. [Postopek uveljavljanja – dopolniti]
          </p>
        </Prose>
      </div>
    </>
  );
}

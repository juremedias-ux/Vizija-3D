import type { Metadata } from "next";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { LegalDraftNotice, Prose } from "@/components/Prose";

export const metadata: Metadata = {
  title: "Piškotki",
  description: "Osnutek politike piškotkov. Prototip ZaslužimVeč ne uporablja piškotkov. Zahteva pravni pregled.",
  alternates: { canonical: "/piskotki/" },
  openGraph: { title: "Piškotki | ZaslužimVeč", url: "/piskotki/" },
};

export default function CookiesPage() {
  return (
    <>
      <LocalNav title="Piškotki" />
      <PageHeader title="Piškotki" lead="Zadnja sprememba: [datum – dopolniti]" />
      <div className="container-page pb-24">
        <LegalDraftNotice />
        <Prose>
          <h2>Ta prototip ne uporablja piškotkov</h2>
          <p>
            Prototip ne nastavlja piškotkov in ne uporablja lokalne shrambe brskalnika za sledenje. Zato ne prikazujemo
            pasice za soglasje.
          </p>
          <h2>Produkcijska različica (osnutek)</h2>
          <p>
            Če bodo v produkcijski različici potrebni piškotki, bodo tukaj navedeni z imenom, namenom, rokom hrambe in
            ponudnikom. Nenujni piškotki bodo uporabljeni le po predhodnem soglasju.
          </p>
          <p>[Seznam piškotkov – dopolniti]</p>
        </Prose>
      </div>
    </>
  );
}

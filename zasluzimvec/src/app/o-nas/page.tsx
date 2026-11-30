import type { Metadata } from "next";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { LegalDraftNotice, Prose } from "@/components/Prose";

export const metadata: Metadata = {
  title: "O nas",
  description: "Zakaj nastaja ZaslužimVeč: javna primerjava zadovoljstva zaposlenih, ki ustvarja pritisk za boljše delovne pogoje.",
  alternates: { canonical: "/o-nas/" },
  openGraph: { title: "O nas | ZaslužimVeč", url: "/o-nas/" },
};

export default function AboutPage() {
  return (
    <>
      <LocalNav title="O nas" />
      <PageHeader
        title={
          <>
            Zadovoljstvo strank se meri. <span className="text-gradient">Zdaj še zaposlenih.</span>
          </>
        }
      />
      <div className="container-page pb-24">
        <LegalDraftNotice />
        <Prose>
          <h2>Zakaj</h2>
          <p>
            Lestvice zadovoljstva strank so samoumevne. Zadovoljstvo zaposlenih pa ostaja za zaprtimi vrati. Iskalci
            zaposlitve se zato odločajo na podlagi oglasov in razpršenih mnenj na forumih.
          </p>
          <p>
            ZaslužimVeč zbira anonimne, strukturirane ocene zaposlenih in jih prikazuje primerljivo za vsa podjetja.
            Cilj je jasen: ko je stanje vidno, morajo podjetja tekmovati tudi za zaposlene, ne le za stranke. Tudi z
            delovnim časom, ki pušča prostor za življenje, in s plačami, ki sledijo rasti cen.
          </p>
          <h2>Načela</h2>
          <ul>
            <li>
              <strong>Anonimnost pred vsem.</strong> Brez nje ni iskrenih ocen.
            </li>
            <li>
              <strong>Struktura namesto hrupa.</strong> Enaka vprašanja za vse, primerljivi rezultati.
            </li>
            <li>
              <strong>Poštenost do podjetij.</strong> Pravica do odziva, nič skrivanja ocen.
            </li>
            <li>
              <strong>Brez izmišljenih številk.</strong> Vsaka trditev potrebuje vir.
            </li>
          </ul>
          <h2>Ekipa in kontakt</h2>
          <p>[Podatki o ekipi, pravni osebi in kontaktu – dopolniti]</p>
          <p>Ta stran je prototip. Vsa prikazana podjetja in ocene so izmišljeni.</p>
        </Prose>
      </div>
    </>
  );
}

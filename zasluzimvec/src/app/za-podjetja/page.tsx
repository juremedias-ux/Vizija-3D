import { Ban, BadgeCheck, MessageSquareReply, PencilOff } from "lucide-react";
import type { Metadata } from "next";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { card, cx } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Za podjetja",
  description:
    "Podjetja lahko prevzamejo svoj profil in objavijo uradni odziv na ocene zaposlenih. Ocen ne morejo urejati ali brisati.",
  alternates: { canonical: "/za-podjetja/" },
  openGraph: { title: "Za podjetja | ZaslužimVeč", url: "/za-podjetja/" },
};

const CAN = [
  { icon: BadgeCheck, title: "Prevzem profila", text: "Pooblaščena oseba potrdi povezavo s podjetjem in prevzame profil." },
  { icon: MessageSquareReply, title: "Uradni odziv", text: "Podjetje objavi odziv, ki je prikazan ob ocenah in označen z imenom podjetja." },
];

const CANNOT = [
  { icon: PencilOff, title: "Urejanje ocen", text: "Ocen in komentarjev zaposlenih ni mogoče spreminjati." },
  { icon: Ban, title: "Brisanje ali skrivanje", text: "Podjetje ne more izbrisati, skriti ali zamakniti objave ocen." },
];

export default function ForCompaniesPage() {
  return (
    <>
      <LocalNav title="Za podjetja" />
      <PageHeader
        title={
          <>
            Pravica do odziva. <span className="text-gradient">Ne do urejanja.</span>
          </>
        }
        lead="Zadovoljni zaposleni so najboljša predstavitev podjetja. ZaslužimVeč vam omogoča, da pokažete, kaj izboljšujete."
      />
      <div className="container-page pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          <section aria-labelledby="lahko-naslov" className={cx(card, "p-8")}>
            <h2 id="lahko-naslov" className="text-title font-semibold">
              Podjetje lahko
            </h2>
            <ul className="mt-6 space-y-6">
              {CAN.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <item.icon aria-hidden="true" className="size-6 shrink-0 text-accent-deep-teal" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-fg-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="ne-naslov" className="rounded-card bg-surface-alt p-8">
            <h2 id="ne-naslov" className="text-title font-semibold">
              Podjetje ne more
            </h2>
            <ul className="mt-6 space-y-6">
              {CANNOT.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <item.icon aria-hidden="true" className="size-6 shrink-0 text-fg-muted" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-fg-muted">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <Prose className="mt-6">
          <h2>Kako bo potekal prevzem profila</h2>
          <ol>
            <li>Pooblaščena oseba odda zahtevo s službenim e-poštnim naslovom na domeni podjetja.</li>
            <li>Povezavo s podjetjem preverimo s podatki iz javno dostopnih registrov ([VIR – dopolniti]).</li>
            <li>Po potrditvi profil dobi oznako »Profil prevzet« in podjetje lahko objavi uradni odziv.</li>
          </ol>
          <h2>Pravila za uradni odziv</h2>
          <ul>
            <li>Odziv se nanaša na ocene kot celoto ali na posamezne teme, ne na posamezne ocenjevalce.</li>
            <li>Odziv ne sme vsebovati poskusov razkrivanja identitete ocenjevalcev.</li>
            <li>Odziv je prikazan z imenom podjetja, avtorjem (služba ali funkcija) in datumom objave.</li>
          </ul>
          <h2>Oznaka »Delodajalec registriran izven Slovenije«</h2>
          <p>
            Oznaka je dejstvena: pove le, v kateri državi je delodajalec pravno registriran, ob njej sta navedena vir
            in datum preverjanja. Ne vsebuje nobene presoje o ravnanju podjetja. Če je podatek napačen, nam to sporočite
            in ga bomo preverili.
          </p>
          <p>
            V prototipu prevzem profila in objava odziva nista mogoča. Primeri odzivov na profilih podjetij so
            izmišljeni.
          </p>
        </Prose>
      </div>
    </>
  );
}

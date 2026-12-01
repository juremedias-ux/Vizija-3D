import type { Metadata } from "next";
import { LocalNav } from "@/components/layout/LocalNav";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { INDICES } from "@/data/taxonomy";
import { formatInteger } from "@/lib/format";
import { COMPOSITE_WEIGHTS, MIN_RATINGS_FOR_SCORE } from "@/lib/scoring";
import type { SubIndexId } from "@/lib/types";

export const metadata: Metadata = {
  title: "Metodologija",
  description:
    "Kako izračunamo indekse zadovoljstva zaposlenih, katere uteži uporabljamo, zakaj prikažemo rezultat šele pri 5 ocenah in kako bo zagotovljena anonimnost.",
  alternates: { canonical: "/metodologija/" },
  openGraph: { title: "Metodologija | ZaslužimVeč", url: "/metodologija/" },
};

const SECTIONS = [
  { href: "#indeksi", label: "Indeksi" },
  { href: "#utezi", label: "Uteži" },
  { href: "#vzorec", label: "Najmanjši vzorec" },
  { href: "#anonimnost", label: "Anonimnost" },
];

const WEIGHT_ORDER: SubIndexId[] = ["financialSecurity", "timeFreedom", "leadership", "promiseReality"];

export default function MethodologyPage() {
  return (
    <>
      <LocalNav title="Metodologija" links={SECTIONS} />
      <PageHeader
        title={
          <>
            Kako <span className="text-gradient">merimo.</span>
          </>
        }
        lead="Pregledno, ponovljivo in enako za vsa podjetja. Metodologija je v prototipni fazi in se bo pred zagonom še preverjala."
      />
      <div className="container-page pb-24">
        <Prose>
          <h2 id="indeksi">Indeksi</h2>
          <p>
            Vsak zaposleni odgovori na trditve z lestvico strinjanja od 1 (sploh se ne strinjam) do 5 (popolnoma se
            strinjam). Odgovore pretvorimo na lestvico od 0 do 100, pri čemer 1 pomeni 0 in 5 pomeni 100. Vrednost
            podindeksa je povprečje vseh trditev v njem, nato povprečje vseh ocen podjetja.
          </p>
          <ul>
            {WEIGHT_ORDER.map((id) => (
              <li key={id}>
                <strong>{INDICES[id].name}:</strong> {INDICES[id].measures.join(", ").toLowerCase()}.
              </li>
            ))}
          </ul>
          <p>
            Pri finančni varnosti upoštevamo tudi odgovor na vprašanje, ali je bila plača v zadnjih 12 mesecih
            usklajena z rastjo cen. Primerjava z uradno inflacijo bo temeljila na podatkih statističnega urada (vir:
            SURS, [VIR – dopolniti]).
          </p>

          <h2 id="utezi">Uteži skupnega indeksa</h2>
          <p>
            {INDICES.composite.name} je utežena povprečna vrednost štirih podindeksov. Izračun je določen v eni sami
            funkciji, zato bo enak v prototipu in v produkcijski različici.
          </p>
        </Prose>
        <div className="mt-6 max-w-3xl overflow-hidden rounded-card bg-surface shadow-card">
          <table className="w-full text-left">
            <caption className="sr-only">Uteži podindeksov v skupnem indeksu</caption>
            <thead className="bg-surface-alt text-sm text-fg-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">
                  Podindeks
                </th>
                <th scope="col" className="px-5 py-3 text-right font-medium">
                  Utež
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              {WEIGHT_ORDER.map((id) => (
                <tr key={id}>
                  <th scope="row" className="px-5 py-3 font-normal">
                    {INDICES[id].name}
                  </th>
                  <td className="px-5 py-3 text-right font-semibold tabular-nums">
                    {formatInteger(COMPOSITE_WEIGHTS[id] * 100)} %
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Prose>
          <p>
            Uteži so začetni predlog. Finančna varnost ima največjo težo, ker je pokrivanje življenjskih stroškov
            osnovni pogoj za zadovoljstvo pri delu. Pred zagonom bomo uteži preverili s strokovnjaki in jih javno
            objavili ob vsaki spremembi.
          </p>
          <h3>Primer izračuna</h3>
          <p>
            Podjetje ima časovno svobodo 70, finančno varnost 60, obljubo proti resničnosti 50 ter vodenje in podporo
            80. Skupni indeks je 0,30 × 60 + 0,25 × 70 + 0,25 × 80 + 0,20 × 50 = 65,5.
          </p>

          <h2 id="vzorec">Najmanjši vzorec: {MIN_RATINGS_FOR_SCORE} ocen</h2>
          <p>
            Dokler podjetje nima vsaj {MIN_RATINGS_FOR_SCORE} ocen, ne prikažemo nobenega rezultata in nobenega
            komentarja. Namesto tega je prikazano »Premalo ocen za prikaz«. Pri majhnem številu ocen bi bilo mogoče
            sklepati, kdo je oceno oddal, rezultat pa bi bil preveč odvisen od posameznika.
          </p>
          <p>
            Ob vsakem rezultatu je navedeno število ocen, na katerih temelji, ter datum zadnje objave. Trend prikazujemo
            za zadnjih 24 mesecev.
          </p>

          <h2 id="anonimnost">Anonimnost v produkcijski različici</h2>
          <p>Ta prototip ocen ne shranjuje. V produkcijski različici bo anonimnost zagotovljena z več plastmi:</p>
          <ol>
            <li>
              <strong>Preverjanje ločeno od ocene.</strong> Zaposlitev se preveri v ločenem koraku (na primer s službeno
              e-pošto ali dokazilom). Po preverjanju sistem izda enkratni anonimni žeton. Ocena se shrani samo z
              žetonom, brez povezave na preverjeno identiteto.
            </li>
            <li>
              <strong>Objava z zamikom v paketih.</strong> Nove ocene se ne prikažejo takoj, ampak skupaj z drugimi v
              rednih paketih. Iz časa objave tako ni mogoče sklepati, kdo je oceno oddal.
            </li>
            <li>
              <strong>Najmanjši vzorec.</strong> Rezultati in komentarji so vidni šele pri {MIN_RATINGS_FOR_SCORE} ali
              več ocenah.
            </li>
            <li>
              <strong>Moderacija.</strong> Besedila pred objavo pregledamo. Odstranimo imena, natančne datume in druge
              podrobnosti, ki bi lahko razkrile avtorja ali tretje osebe. Komentarje prikažemo le s četrtletjem objave.
            </li>
            <li>
              <strong>Pravica do odziva brez vpogleda v avtorje.</strong> Podjetja lahko objavijo odziv, nimajo pa
              dostopa do podatkov o ocenjevalcih.
            </li>
          </ol>
        </Prose>
      </div>
    </>
  );
}

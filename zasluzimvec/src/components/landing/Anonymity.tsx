import { EyeOff, Clock, Users, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const POINTS = [
  {
    icon: EyeOff,
    title: "Preverjanje ločeno od ocene",
    text: "Sistem ve, da si upravičen do ocene. Ne ve pa, katera ocena je tvoja.",
  },
  {
    icon: Clock,
    title: "Objava z zamikom",
    text: "Ocene objavljamo v paketih, zato iz časa objave ni mogoče sklepati na avtorja.",
  },
  {
    icon: Users,
    title: "Najmanj 5 ocen",
    text: "Dokler podjetje nima vsaj petih ocen, rezultata in komentarjev ne prikažemo.",
  },
  {
    icon: ShieldCheck,
    title: "Moderacija besedil",
    text: "Komentarje pred objavo pregledamo in odstranimo imena ter podrobnosti, ki bi razkrile avtorja.",
  },
];

/** The single deliberate dark contrast moment on the landing page. */
export function Anonymity() {
  return (
    <section id="anonimnost" aria-labelledby="anonimnost-naslov" className="bg-ink py-24 text-fg-inverse md:py-36">
      <div className="container-page grid-12 gap-y-14">
        <Reveal className="col-span-12 lg:col-span-7">
          <h2 id="anonimnost-naslov" className="text-headline font-semibold">
            Tvoje mnenje šteje. <br />
            <span className="text-fg-inverse-muted">Tvoje ime ne.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lead text-fg-inverse-muted">
            Tako bo anonimnost zagotovljena v produkcijski različici. Ta prototip ocen ne shranjuje.
          </p>
        </Reveal>
        <ul className="col-span-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.1}>
                <p.icon aria-hidden="true" className="size-7 text-accent-teal" strokeWidth={1.6} />
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-fg-inverse-muted">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="col-span-12">
          <Link href="/metodologija/#anonimnost" className="font-medium text-accent-teal underline underline-offset-4">
            Kako deluje anonimnost
          </Link>
        </p>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { Anonymity } from "@/components/landing/Anonymity";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MetricsExplained } from "@/components/landing/MetricsExplained";
import { ProblemSection, type Problem } from "@/components/landing/ProblemSection";
import { TopFive } from "@/components/landing/TopFive";
import { LocalNav } from "@/components/layout/LocalNav";
import { Reveal } from "@/components/Reveal";
import { faq } from "@/content/faq";
import { getRanking } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "ZaslužimVeč – zadovoljstvo zaposlenih, primerjano javno" },
  description:
    "Poglej, kakšno je delo v podjetju v resnici. Anonimne ocene zaposlenih o času, plači, obljubah in vodenju. Prototip z demo podatki.",
  alternates: { canonical: "/" },
};

const PROBLEMS: Problem[] = [
  {
    id: "tezava-stranke",
    visual: "customers",
    title: "Stranke dobijo anketo.",
    highlight: "Zaposleni dobijo nadure.",
    caption:
      "Zadovoljstvo strank se meri do decimalke. Za dodatnega sodelavca ali višjo plačo pa se morajo zaposleni boriti sami.",
  },
  {
    id: "tezava-oglasi",
    visual: "forum",
    title: "Oglas ni resničnost.",
    highlight: "Forum ni primerjava.",
    caption:
      "Odločamo se na podlagi oglasov. Mnenja na forumih so razpršena in nepreverjena, primerjati jih ni mogoče.",
  },
  {
    id: "tezava-obljube",
    visual: "promise",
    title: "Ob podpisu vse.",
    highlight: "Po pol leta nekaj drugega.",
    caption:
      "Ob zaposlitvi je obljubljeno marsikaj. Čez nekaj mesecev je slika lahko povsem drugačna.",
  },
  {
    id: "tezava-cas",
    visual: "time",
    title: "Tvoj čas",
    highlight: "ni last podjetja.",
    caption:
      "Ko se urnik spreminja čez noč in telefon zvoni po službi, življenje vodi tebe. Ne ti njega.",
  },
  {
    id: "tezava-draginja",
    visual: "prices",
    title: "Cene rastejo.",
    highlight: "Plača bi morala tudi.",
    caption:
      "Ko plača ne dohaja draginje, za normalno življenje zmanjka. In negotovost raste z vsakim računom.",
  },
];

const NAV_LINKS = [
  { href: "#tezava-stranke", label: "Težave" },
  { href: "#kako-deluje", label: "Kako deluje" },
  { href: "#indeksi", label: "Indeksi" },
  { href: "#lestvica", label: "Lestvica" },
  { href: "#anonimnost", label: "Anonimnost" },
  { href: "#vprasanja", label: "Vprašanja" },
];

export default function HomePage() {
  const ranking = getRanking("composite");
  const featured = ranking[0]!;
  return (
    <>
      <LocalNav title="ZaslužimVeč" links={NAV_LINKS} />
      <Hero featured={featured} />
      {PROBLEMS.map((problem, i) => (
        <ProblemSection key={problem.id} problem={problem} index={i} total={PROBLEMS.length} alt={i % 2 === 0} />
      ))}
      <HowItWorks />
      <MetricsExplained />
      <TopFive companies={ranking.slice(0, 5)} />
      <Anonymity />
      <section id="vprasanja" aria-labelledby="vprasanja-naslov" className="bg-surface-alt py-24 md:py-36">
        <div className="container-page grid-12 gap-y-10">
          <Reveal className="col-span-12 lg:col-span-4">
            <h2 id="vprasanja-naslov" className="text-headline font-semibold">
              Pogosta vprašanja
            </h2>
          </Reveal>
          <div className="col-span-12 lg:col-span-8">
            <Accordion items={faq} />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

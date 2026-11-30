import { BarChart3, ClipboardCheck, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    icon: ClipboardCheck,
    title: "Oceni",
    text: "Šest kratkih korakov, do 5 minut. Lestvice strinjanja namesto dolgih besedil.",
  },
  {
    icon: ShieldCheck,
    title: "Zaščitimo",
    text: "Preverjanje zaposlitve je ločeno od ocene. Objava poteka v paketih, z zamikom.",
  },
  {
    icon: BarChart3,
    title: "Primerjaj",
    text: "Pet indeksov od 0 do 100, trendi in primerjava do treh podjetij hkrati.",
  },
];

export function HowItWorks() {
  return (
    <section id="kako-deluje" aria-labelledby="kako-deluje-naslov" className="bg-surface py-24 md:py-36">
      <div className="container-page grid-12 gap-y-14">
        <Reveal className="col-span-12 lg:col-span-8">
          <h2 id="kako-deluje-naslov" className="text-headline font-semibold">
            Tri koraki. <span className="text-fg-muted">Brez ugibanja.</span>
          </h2>
        </Reveal>
        <ol className="col-span-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.12} className="h-full rounded-card-lg bg-surface-alt p-8">
                <step.icon aria-hidden="true" className="size-8 text-accent-deep-teal" strokeWidth={1.6} />
                <p className="mt-8 text-sm font-semibold text-fg-muted">Korak {i + 1}</p>
                <h3 className="mt-1 text-title font-semibold">{step.title}</h3>
                <p className="mt-3 text-fg-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

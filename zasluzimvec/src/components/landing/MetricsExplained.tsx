import { CountUpNumber } from "@/components/CountUpNumber";
import { IndexCard } from "@/components/IndexCard";
import { Reveal } from "@/components/Reveal";
import { INDEX_ORDER, MIN_RATINGS_FOR_SCORE } from "@/lib/scoring";

/** Product facts only – never research statistics. */
const CALLOUTS = [
  { value: 5, suffix: "", caption: "indeksov za vsako podjetje" },
  { value: 100, suffix: "", prefix: "0–", caption: "enotna lestvica za vse indekse" },
  { value: MIN_RATINGS_FOR_SCORE, suffix: "", caption: "ocen je minimum pred objavo rezultata" },
  { value: 24, suffix: "", caption: "mesecev trenda za vsako podjetje" },
];

export function MetricsExplained() {
  return (
    <section id="indeksi" aria-labelledby="indeksi-naslov" className="bg-surface-alt py-24 md:py-36">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <h2 id="indeksi-naslov" className="text-headline font-semibold">
            Zadovoljstvo, <span className="text-gradient">razstavljeno na dele.</span>
          </h2>
          <p className="mt-5 text-lead text-fg-muted">
            Ena številka ne pove vsega. Zato merimo štiri področja in jih združimo v skupni indeks.
          </p>
        </Reveal>
        <dl className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {CALLOUTS.map((c) => (
            <div key={c.caption} className="flex flex-col-reverse">
              <dt className="mt-2 max-w-[14rem] text-sm text-fg-muted">{c.caption}</dt>
              <dd>
                <CountUpNumber
                  value={c.value}
                  prefix={c.prefix}
                  suffix={c.suffix}
                  className="block text-number font-semibold tabular-nums text-gradient"
                />
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDEX_ORDER.map((id, i) => (
            <li key={id} className={id === "composite" ? "md:col-span-2 lg:col-span-1" : undefined}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <IndexCard index={id} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

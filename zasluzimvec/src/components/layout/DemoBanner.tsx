import { Info } from "lucide-react";

/** Global notice shown on every page: all data is fictional. */
export function DemoBanner() {
  return (
    <aside aria-label="Opozorilo o demo podatkih" className="bg-warning-bg text-warning-fg">
      <p className="container-page flex items-center justify-center gap-2 py-2 text-center text-[0.8rem] font-medium">
        <Info aria-hidden="true" className="size-4 shrink-0" />
        <span>
          <strong className="font-bold tracking-wide">DEMO PODATKI</strong> · Prototip z izmišljenimi
          podjetji in ocenami. Nobena številka ne opisuje resničnega delodajalca.
        </span>
      </p>
    </aside>
  );
}

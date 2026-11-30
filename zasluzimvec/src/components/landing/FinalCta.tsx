import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-naslov" className="bg-surface py-28 text-center md:py-40">
      <Reveal className="container-page">
        <h2 id="cta-naslov" className="mx-auto max-w-4xl text-display font-bold">
          Pet minut zate. <span className="text-gradient">Jasnejša slika za vse.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lead text-fg-muted">
          Vsaka ocena pomaga nekomu, ki se ravno odloča, kje bo delal.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/oceni/" className={buttonPrimary}>
            Oceni delodajalca
          </Link>
          <Link href="/primerjava/" className={buttonSecondary}>
            Primerjaj podjetja
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

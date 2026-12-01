import Link from "next/link";
import { Logo } from "@/components/Logo";
import { LEGAL_NAV, MAIN_NAV } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-surface-alt text-sm text-fg-muted">
      <div className="container-page grid-12 gap-y-8 py-12">
        <div className="col-span-12 md:col-span-5">
          <Logo />
          <p className="mt-3 max-w-sm">
            Prototip platforme za primerjavo zadovoljstva zaposlenih. Vsi prikazani podatki so
            izmišljeni.
          </p>
        </div>
        <nav aria-label="Povezave v nogi" className="col-span-6 md:col-span-3">
          <h2 className="mb-3 font-semibold text-fg">Platforma</h2>
          <ul className="space-y-2">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-fg hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/oceni/" className="hover:text-fg hover:underline">
                Oceni delodajalca
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Pravne informacije" className="col-span-6 md:col-span-4">
          <h2 className="mb-3 font-semibold text-fg">Pravno</h2>
          <ul className="space-y-2">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-fg hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="col-span-12 border-t border-line pt-6 text-xs">
          © 2026 ZaslužimVeč · Prototip, ne zbira podatkov, ne uporablja piškotkov in ne meri
          obiska.
        </p>
      </div>
    </footer>
  );
}

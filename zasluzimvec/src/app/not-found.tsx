import type { Metadata } from "next";
import Link from "next/link";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Stran ne obstaja",
  description: "Iskane strani ni mogoče najti.",
};

export default function NotFound() {
  return (
    <section aria-labelledby="napaka-naslov" className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-number font-semibold tabular-nums text-gradient">404</p>
      <h1 id="napaka-naslov" className="mt-4 text-title font-semibold">
        Te strani ni.
      </h1>
      <p className="mt-3 max-w-md text-lead text-fg-muted">
        Morda je bila premaknjena ali pa je v naslovu tipkarska napaka.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={buttonPrimary}>
          Na prvo stran
        </Link>
        <Link href="/lestvica/" className={buttonSecondary}>
          Lestvica delodajalcev
        </Link>
      </div>
    </section>
  );
}

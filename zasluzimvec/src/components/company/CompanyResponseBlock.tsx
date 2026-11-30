import { BadgeCheck, MessageSquareReply } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { CompanyResponse } from "@/lib/types";
import { linkText } from "@/lib/ui";

export function CompanyResponseBlock({ response, companyName }: { response?: CompanyResponse; companyName: string }) {
  if (!response) {
    return (
      <div className="flex flex-col gap-3 rounded-card-lg border border-dashed border-line p-6 sm:p-8">
        <MessageSquareReply aria-hidden="true" className="size-6 text-fg-muted" />
        <p className="font-semibold">Podjetje še ni objavilo uradnega odziva.</p>
        <p className="text-fg-muted">
          Vsako podjetje lahko prevzame svoj profil in se odzove na ocene. Ocen ne more urejati ali brisati.{" "}
          <Link href="/za-podjetja/" className={linkText}>
            Več za podjetja
          </Link>
        </p>
      </div>
    );
  }
  return (
    <article className="rounded-card-lg border-l-4 border-accent-deep-teal bg-surface-alt p-6 sm:p-8">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <BadgeCheck aria-hidden="true" className="size-5 text-accent-deep-teal" />
        <h3 className="font-semibold">Uradni odziv podjetja {companyName}</h3>
      </header>
      <p className="mt-4 max-w-3xl leading-relaxed">{response.text}</p>
      <p className="mt-4 text-sm text-fg-muted">
        {response.author} · {formatDate(response.publishedAt)}
      </p>
      <p className="mt-3 text-xs text-fg-muted">
        Odziv je zapisalo podjetje. ZaslužimVeč vsebine odziva ne preverja in ne ureja.
      </p>
    </article>
  );
}

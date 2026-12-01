import type { ReactNode } from "react";
import { cx } from "@/lib/ui";

/** Long-form text styling without a typography plugin. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "max-w-3xl text-[1.0625rem] leading-relaxed text-fg [&_h2]:mb-4 [&_h2]:mt-14 [&_h2]:text-title [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:mt-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_p]:text-fg-muted [&_li]:text-fg-muted [&_ul]:list-disc [&_ul]:pl-6 [&_strong]:text-fg",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function LegalDraftNotice() {
  return (
    <div role="note" className="max-w-3xl rounded-2xl border border-warning-fg/30 bg-warning-bg p-5 text-sm text-warning-fg">
      <p className="font-bold">OSNUTEK – zahteva pravni pregled</p>
      <p className="mt-1">
        Besedilo je delovni osnutek za prototip. Pred objavo ga mora pregledati in dopolniti pravni strokovnjak. Ni
        pravno zavezujoče.
      </p>
    </div>
  );
}

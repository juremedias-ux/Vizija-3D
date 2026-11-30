"use client";

import { Globe } from "lucide-react";
import { useId, useState } from "react";
import { formatDate } from "@/lib/format";
import { SOURCE_PLACEHOLDER } from "@/lib/site";
import type { Registration } from "@/lib/types";

/**
 * Strictly factual badge: the employer's legal registration is outside Slovenia.
 * Wording must stay neutral (legal review pending – see README).
 * Tooltip opens on hover and keyboard focus, closes with Escape (WCAG 1.4.13).
 */
export function ForeignEmployerBadge({
  registration,
}: {
  registration: Extract<Registration, { kind: "foreign" }>;
}) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const source = registration.source ?? SOURCE_PLACEHOLDER;
  const verified = registration.verifiedAt ? formatDate(registration.verifiedAt) : "[datum – dopolniti]";

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-describedby={tooltipId}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        className="inline-flex min-h-8 items-center gap-1.5 rounded-pill border border-line bg-surface-alt px-3 py-1 text-xs font-medium text-fg"
      >
        <Globe aria-hidden="true" className="size-3.5" />
        Delodajalec registriran izven Slovenije
      </button>
      <span
        id={tooltipId}
        role="tooltip"
        className={`absolute left-0 top-full z-30 mt-2 w-72 rounded-2xl bg-ink p-3 text-xs leading-relaxed text-fg-inverse shadow-card-hover ${
          open ? "block" : "sr-only"
        }`}
      >
        Država registracije: <strong>{registration.country}</strong>
        <br />
        Vir: {source}, preverjeno: {verified}
      </span>
    </span>
  );
}

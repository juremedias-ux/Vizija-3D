import { ScoreRing } from "@/components/ScoreRing";
import { INDICES } from "@/data/taxonomy";
import type { IndexId } from "@/lib/types";
import { card, cx } from "@/lib/ui";

/** Explains one index; optionally shows a score ring. */
export function IndexCard({
  index,
  value,
  showMeasures = true,
  className,
}: {
  index: IndexId;
  value?: number | null;
  showMeasures?: boolean;
  className?: string;
}) {
  const meta = INDICES[index];
  return (
    <article className={cx(card, "flex h-full flex-col gap-4 p-6", className)}>
      {value !== undefined && (
        <ScoreRing value={value} label={meta.shortName} size="sm" decimals={index === "composite" ? 1 : 0} />
      )}
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{meta.name}</h3>
        <p className="mt-1 text-fg-muted">{meta.description}</p>
      </div>
      {showMeasures && (
        <ul className="mt-auto space-y-1.5 text-sm text-fg-muted">
          {meta.measures.map((m) => (
            <li key={m} className="flex gap-2">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-teal" />
              {m}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

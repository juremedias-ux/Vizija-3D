import { formatScore } from "@/lib/format";
import { getScoreBand, SCORE_BAND_LABELS, type ScoreBand } from "@/lib/scoring";
import { cx } from "@/lib/ui";

const BAND_DOT: Record<ScoreBand, string> = {
  low: "bg-score-low",
  fair: "bg-score-fair",
  good: "bg-score-good",
  high: "bg-score-high",
};

/** Bar width per band, gives a second non-color cue. */
const BAND_BARS: Record<ScoreBand, number> = { low: 1, fair: 2, good: 3, high: 4 };

/** Compact score: number + band label + 4-step bar (shape cue besides color). */
export function ScoreBadge({
  value,
  decimals = 0,
  className,
}: {
  value: number | null;
  decimals?: 0 | 1;
  className?: string;
}) {
  if (value === null) {
    return <HiddenScore className={className} compact />;
  }
  const band = getScoreBand(value);
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <span className="text-xl font-semibold tabular-nums tracking-tight">{formatScore(value, decimals)}</span>
      <span className="flex flex-col gap-1">
        <span aria-hidden="true" className="flex gap-0.5">
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cx("h-1.5 w-3 rounded-pill", i <= BAND_BARS[band] ? BAND_DOT[band] : "bg-line-soft")}
            />
          ))}
        </span>
        <span className="text-xs leading-none text-fg-muted">{SCORE_BAND_LABELS[band]}</span>
      </span>
    </span>
  );
}

export function HiddenScore({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-pill bg-surface-alt font-medium text-fg-muted",
        compact ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm",
        className,
      )}
    >
      Premalo ocen za prikaz
    </span>
  );
}

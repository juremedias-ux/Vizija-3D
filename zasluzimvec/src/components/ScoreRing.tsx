import { useId } from "react";
import { formatScore } from "@/lib/format";
import { getScoreBand, SCORE_BAND_LABELS } from "@/lib/scoring";
import { cx } from "@/lib/ui";

const SIZES = {
  sm: { box: 64, stroke: 6, text: "text-lg" },
  md: { box: 112, stroke: 9, text: "text-3xl" },
  lg: { box: 168, stroke: 12, text: "text-5xl" },
} as const;

/**
 * Circular 0–100 score. The gradient ring is decorative; the number and band
 * label carry the meaning (never color alone). Animates via CSS, disabled
 * for prefers-reduced-motion.
 */
export function ScoreRing({
  value,
  label,
  size = "md",
  decimals = 0,
  showBand = true,
  className,
}: {
  value: number | null;
  label: string;
  size?: keyof typeof SIZES;
  decimals?: 0 | 1;
  showBand?: boolean;
  className?: string;
}) {
  const { box, stroke, text } = SIZES[size];
  const radius = (box - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = value === null ? 0 : Math.min(100, Math.max(0, value)) / 100;
  const reactId = useId();
  const gradientId = `ring-${reactId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const band = value === null ? null : getScoreBand(value);
  const accessibleLabel =
    value === null
      ? `${label}: premalo ocen za prikaz`
      : `${label}: ${formatScore(value, decimals)} od 100, ${SCORE_BAND_LABELS[band!].toLowerCase()}`;

  return (
    <figure className={cx("flex flex-col items-center text-center", className)}>
      <div role="img" aria-label={accessibleLabel} className="relative" style={{ width: box, height: box }}>
        <svg width={box} height={box} viewBox={`0 0 ${box} ${box}`} aria-hidden="true" className="-rotate-90">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-accent-deep-blue)" />
              <stop offset="55%" stopColor="var(--color-accent-teal)" />
              <stop offset="100%" stopColor="var(--color-accent-green)" />
            </linearGradient>
          </defs>
          <circle cx={box / 2} cy={box / 2} r={radius} fill="none" stroke="var(--color-line-soft)" strokeWidth={stroke} />
          {value !== null && (
            <circle
              cx={box / 2}
              cy={box / 2}
              r={radius}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              className="motion-safe:animate-[ring-in_1.1s_cubic-bezier(0.2,0.7,0.2,1)_both]"
              style={{ ["--ring-from" as string]: `${circumference}` }}
            />
          )}
        </svg>
        <span
          aria-hidden="true"
          className={cx(
            "absolute inset-0 flex items-center justify-center font-semibold tracking-tight tabular-nums",
            value === null ? "text-sm text-fg-muted" : text,
          )}
        >
          {value === null ? "—" : formatScore(value, decimals)}
        </span>
      </div>
      <figcaption className="mt-3 max-w-[12rem] text-sm font-medium leading-snug text-fg">
        {label}
        {showBand && (
          <span className="mt-0.5 block text-xs font-normal text-fg-muted">
            {value === null ? "Premalo ocen za prikaz" : SCORE_BAND_LABELS[band!]}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

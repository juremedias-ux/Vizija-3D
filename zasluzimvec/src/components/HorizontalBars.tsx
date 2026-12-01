import { formatInteger } from "@/lib/format";
import type { BreakdownItem, PromiseRealityItem, RatingDistribution } from "@/lib/types";

/** 0–100 breakdown bars; every bar shows its number. */
export function BreakdownBars({ items, title }: { items: BreakdownItem[]; title: string }) {
  return (
    <ul aria-label={title} className="space-y-5">
      {items.map((item) => (
        <li key={item.label}>
          <div className="mb-1.5 flex items-baseline justify-between gap-4 text-sm">
            <span>{item.label}</span>
            <span className="font-semibold tabular-nums">{formatInteger(item.value)}</span>
          </div>
          <div aria-hidden="true" className="h-2.5 rounded-pill bg-line-soft">
            <div className="h-full rounded-pill bg-accent-luminous" style={{ width: `${item.value}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Paired bars: promised (series-1) vs delivered (series-2), with direct value labels. */
export function PromiseRealityBars({ items }: { items: PromiseRealityItem[] }) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-5 rounded-pill bg-series-1" />
          Obljubljeno ob zaposlitvi
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-5 rounded-pill bg-series-2" />
          Uresničeno po 6–12 mesecih
        </span>
      </div>
      <ul className="space-y-6">
        {items.map((item) => (
          <li key={item.area}>
            <p className="mb-2 text-sm font-semibold">{item.area}</p>
            <dl className="space-y-1.5 text-sm">
              <div className="flex items-center gap-3">
                <dt className="sr-only">Obljubljeno</dt>
                <dd className="flex flex-1 items-center gap-3">
                  <span aria-hidden="true" className="h-3 flex-1 rounded-pill bg-line-soft">
                    <span className="block h-full rounded-pill bg-series-1" style={{ width: `${item.promised}%` }} />
                  </span>
                  <span className="w-10 text-right tabular-nums">{formatInteger(item.promised)} %</span>
                </dd>
              </div>
              <div className="flex items-center gap-3">
                <dt className="sr-only">Uresničeno</dt>
                <dd className="flex flex-1 items-center gap-3">
                  <span aria-hidden="true" className="h-3 flex-1 rounded-pill bg-line-soft">
                    <span className="block h-full rounded-pill bg-series-2" style={{ width: `${item.delivered}%` }} />
                  </span>
                  <span className="w-10 text-right tabular-nums">{formatInteger(item.delivered)} %</span>
                </dd>
              </div>
            </dl>
            <p className="mt-1.5 text-xs text-fg-muted">
              Razlika: {formatInteger(item.promised - item.delivered)} odstotnih točk
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Distribution of overall 1–5 ratings, 5 on top. */
export function DistributionBars({ distribution }: { distribution: RatingDistribution }) {
  const total = distribution.reduce((a, b) => a + b, 0);
  const max = Math.max(...distribution, 1);
  const rows = [5, 4, 3, 2, 1].map((rating) => ({ rating, count: distribution[rating - 1] ?? 0 }));
  return (
    <ul aria-label="Porazdelitev splošnih ocen od 1 do 5" className="space-y-3">
      {rows.map(({ rating, count }) => {
        const share = total ? Math.round((count / total) * 100) : 0;
        return (
          <li key={rating} className="flex items-center gap-3 text-sm">
            <span className="w-16 shrink-0">Ocena {rating}</span>
            <span aria-hidden="true" className="h-3 flex-1 rounded-pill bg-line-soft">
              <span className="block h-full rounded-pill bg-series-1" style={{ width: `${(count / max) * 100}%` }} />
            </span>
            <span className="w-24 shrink-0 text-right tabular-nums text-fg-muted">
              {formatInteger(count)} ({formatInteger(share)} %)
            </span>
          </li>
        );
      })}
    </ul>
  );
}

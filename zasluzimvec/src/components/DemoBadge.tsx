import { cx } from "@/lib/ui";

export function DemoBadge({ className, label = "DEMO PODATKI" }: { className?: string; label?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-pill bg-warning-bg px-2.5 py-0.5 text-[0.7rem] font-bold tracking-[0.08em] text-warning-fg",
        className,
      )}
    >
      {label}
    </span>
  );
}

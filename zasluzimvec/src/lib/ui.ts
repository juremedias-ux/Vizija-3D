/** Shared class-name recipes so buttons and pills look identical everywhere. */

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const buttonPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill bg-accent-gradient px-6 py-2.5 text-[0.95rem] font-semibold text-fg-inverse shadow-card transition-[transform,box-shadow] duration-200 hover:shadow-card-hover motion-safe:hover:-translate-y-px";

export const buttonSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-line bg-surface px-6 py-2.5 text-[0.95rem] font-semibold text-fg transition-colors duration-200 hover:bg-surface-alt";

export const buttonSmall =
  "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-pill bg-accent-gradient px-4 py-1.5 text-sm font-semibold text-fg-inverse";

export const linkText =
  "font-medium text-accent-deep-blue underline decoration-1 underline-offset-4 hover:decoration-2";

export const pill =
  "inline-flex min-h-10 items-center gap-2 rounded-pill border border-line bg-surface px-4 text-sm font-medium text-fg";

export const card = "rounded-card bg-surface shadow-card";

export const eyebrow = "text-sm font-semibold uppercase tracking-[0.08em] text-fg-muted";

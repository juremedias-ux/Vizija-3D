/** All user-facing number, date and currency formatting (sl-SI). */

const LOCALE = "sl-SI";

const integerFormat = new Intl.NumberFormat(LOCALE, {
  maximumFractionDigits: 0,
  useGrouping: "always",
});
const oneDecimalFormat = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
  useGrouping: "always",
});
const currencyFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
  useGrouping: "always",
});
const currencyWholeFormat = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  useGrouping: "always",
});
const dateFormat = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: "Europe/Ljubljana",
});
const monthShortFormat = new Intl.DateTimeFormat(LOCALE, {
  month: "short",
  year: "2-digit",
  timeZone: "UTC",
});
const monthLongFormat = new Intl.DateTimeFormat(LOCALE, {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** 1.234 */
export function formatInteger(value: number): string {
  return integerFormat.format(value);
}

/** 72,4 */
export function formatDecimal(value: number): string {
  return oneDecimalFormat.format(value);
}

/** Composite scores have one decimal, sub-indices are integers. */
export function formatScore(value: number, decimals: 0 | 1 = 0): string {
  return decimals === 1 ? formatDecimal(value) : formatInteger(Math.round(value));
}

/** +3,2 % / −1,0 % (with a real minus sign). */
export function formatPercent(value: number, signed = false): string {
  const abs = oneDecimalFormat.format(Math.abs(value));
  const sign = !signed ? (value < 0 ? "−" : "") : value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${abs} %`;
}

/** 1.234,56 € */
export function formatCurrency(value: number): string {
  return currencyFormat.format(value);
}

/** 1.500 € */
export function formatCurrencyWhole(value: number): string {
  return currencyWholeFormat.format(value);
}

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1, 12));
}

/** 30. 11. 2026 */
export function formatDate(iso: string): string {
  return dateFormat.format(parseIsoDate(iso));
}

/** "jan. 26" from YYYY-MM */
export function formatMonthShort(isoMonth: string): string {
  return monthShortFormat.format(parseIsoDate(`${isoMonth}-01`));
}

/** "januar 2026" from YYYY-MM */
export function formatMonthLong(isoMonth: string): string {
  return monthLongFormat.format(parseIsoDate(`${isoMonth}-01`));
}

/** "3. četrtletje 2026" from "2026-Q3" */
export function formatQuarter(quarter: string): string {
  const [year, q] = quarter.split("-Q");
  return `${q}. četrtletje ${year}`;
}

/**
 * Slovenian plural for "ocena" (rating):
 * 1 ocena, 2 oceni, 3–4 ocene, 5+ ocen (based on last two digits).
 */
export function pluralizeRatings(count: number): string {
  const mod100 = Math.abs(count) % 100;
  let word = "ocen";
  if (mod100 === 1) word = "ocena";
  else if (mod100 === 2) word = "oceni";
  else if (mod100 === 3 || mod100 === 4) word = "ocene";
  return `${formatInteger(count)} ${word}`;
}

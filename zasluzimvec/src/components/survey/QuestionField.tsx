"use client";

import { ChevronDown } from "lucide-react";
import { LIKERT_OPTIONS, type Question } from "@/content/survey";
import { formatInteger } from "@/lib/format";
import { cx } from "@/lib/ui";

export function fieldId(question: Question): string {
  return `vprasanje-${question.id}`;
}

export function QuestionField({
  question,
  value,
  error,
  onChange,
}: {
  question: Question;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = fieldId(question);
  const errorId = `${id}-napaka`;
  const hintId = `${id}-namig`;
  const describedBy = [question.hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  const optionalMark = !question.required && question.kind !== "consent" ? " (neobvezno)" : "";

  const hint = question.hint ? (
    <p id={hintId} className="mt-1 text-sm text-fg-muted">
      {question.hint}
    </p>
  ) : null;
  const errorNode = error ? (
    <p id={errorId} className="mt-2 text-sm font-medium text-danger">
      {error}
    </p>
  ) : null;

  if (question.kind === "likert" || question.kind === "choice") {
    const options = question.kind === "likert" ? LIKERT_OPTIONS : (question.options ?? []);
    const isLikert = question.kind === "likert";
    return (
      <fieldset
        id={id}
        tabIndex={-1}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        className="scroll-mt-28"
      >
        <legend className="text-lg font-semibold tracking-tight">{question.label}</legend>
        {hint}
        <div className={cx("mt-4 grid gap-2", isLikert ? "grid-cols-1 sm:grid-cols-5" : "grid-cols-1 sm:flex sm:flex-wrap")}>
          {options.map((opt) => {
            const checked = value === opt.value;
            return (
              <label
                key={opt.value}
                className={cx(
                  "relative flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                  isLikert && "sm:flex-col sm:justify-center sm:text-center",
                  checked
                    ? "border-accent-deep-blue bg-accent-soft font-semibold"
                    : cx("bg-surface hover:bg-surface-alt", error ? "border-danger" : "border-line"),
                )}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={opt.value}
                  checked={checked}
                  onChange={() => onChange(opt.value)}
                  className="size-4 shrink-0 accent-accent-deep-blue"
                />
                <span>{opt.label}</span>
              </label>
            );
          })}
        </div>
        {errorNode}
      </fieldset>
    );
  }

  if (question.kind === "select") {
    return (
      <div className="scroll-mt-28">
        <label htmlFor={id} className="text-lg font-semibold tracking-tight">
          {question.label}
          {optionalMark}
        </label>
        {hint}
        <div className="relative mt-3 max-w-md">
          <select
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            aria-required={question.required}
            className={cx(
              "h-12 w-full appearance-none rounded-2xl border bg-surface pl-4 pr-10 text-base",
              error ? "border-danger" : "border-line",
            )}
          >
            {question.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
        </div>
        {errorNode}
      </div>
    );
  }

  if (question.kind === "text") {
    const max = question.maxLength ?? 500;
    const counterId = `${id}-stevec`;
    return (
      <div className="scroll-mt-28">
        <label htmlFor={id} className="text-lg font-semibold tracking-tight">
          {question.label}
          {optionalMark}
        </label>
        {hint}
        <textarea
          id={id}
          value={value}
          maxLength={max}
          rows={4}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={[describedBy, counterId].filter(Boolean).join(" ")}
          aria-invalid={error ? true : undefined}
          className={cx("mt-3 w-full rounded-2xl border bg-surface p-4 text-base", error ? "border-danger" : "border-line")}
        />
        <p id={counterId} className="mt-1 text-right text-xs text-fg-muted">
          {formatInteger(value.length)} / {formatInteger(max)} znakov
        </p>
        {errorNode}
      </div>
    );
  }

  // consent
  return (
    <div className="scroll-mt-28">
      <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-surface-alt p-4">
        <input
          id={id}
          type="checkbox"
          checked={value === "yes"}
          onChange={(e) => onChange(e.target.checked ? "yes" : "")}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          aria-required={question.required}
          className="mt-0.5 size-5 shrink-0 accent-accent-deep-blue"
        />
        <span>{question.label}</span>
      </label>
      {errorNode}
    </div>
  );
}

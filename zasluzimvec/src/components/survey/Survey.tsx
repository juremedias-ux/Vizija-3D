"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Clock, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildSurvey, type Option, type Question } from "@/content/survey";
import { formatInteger } from "@/lib/format";
import { buttonPrimary, buttonSecondary, cx, linkText } from "@/lib/ui";
import { fieldId, QuestionField } from "./QuestionField";

type Answers = Record<string, string>;

const REQUIRED_MESSAGE: Record<Question["kind"], string> = {
  likert: "Izberi eno od možnosti.",
  choice: "Izberi eno od možnosti.",
  select: "Izberi podjetje.",
  text: "Polje je obvezno.",
  consent: "Za oddajo potrdi izjavo.",
};

export function validateStep(questions: Question[], answers: Answers): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const q of questions) {
    const value = (answers[q.id] ?? "").trim();
    if (q.required && !value) errors[q.id] = REQUIRED_MESSAGE[q.kind];
    if (q.maxLength && value.length > q.maxLength) {
      errors[q.id] = `Besedilo je predolgo (največ ${formatInteger(q.maxLength)} znakov).`;
    }
  }
  return errors;
}

export function Survey({ companies, initialCompany = "" }: { companies: Option[]; initialCompany?: string }) {
  const steps = useMemo(() => buildSurvey(companies), [companies]);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ company: initialCompany });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const step = steps[stepIndex]!;
  const isLast = stepIndex === steps.length - 1;
  const errorEntries = Object.entries(errors);

  // Move focus to the new step heading for keyboard and screen-reader users.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [stepIndex, done]);

  const setAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const next = () => {
    const stepErrors = validateStep(step.questions, answers);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    if (isLast) setDone(true);
    else setStepIndex((i) => i + 1);
  };

  const back = () => {
    setErrors({});
    setStepIndex((i) => Math.max(0, i - 1));
  };

  const restart = () => {
    setAnswers({ company: "" });
    setErrors({});
    setStepIndex(0);
    setDone(false);
  };

  if (done) {
    const company = companies.find((c) => c.value === answers.company);
    return (
      <div className="mx-auto max-w-2xl rounded-card-lg bg-surface p-8 text-center shadow-card sm:p-12">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-14 text-accent-deep-teal" strokeWidth={1.5} />
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-title font-semibold">
          Hvala za tvojo oceno!
        </h2>
        <p className="mt-4 text-lead text-fg-muted">
          Tvoj odgovor{company ? ` za podjetje ${company.label}` : ""} pomaga nekomu, ki se ravno odloča, kje bo delal.
        </p>
        <PrototypeNotice className="mt-8 text-left" />
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/lestvica/" className={buttonPrimary}>
            Poglej lestvico
          </Link>
          <button type="button" onClick={restart} className={buttonSecondary}>
            Oceni še eno podjetje
          </button>
        </div>
      </div>
    );
  }

  const progress = ((stepIndex + 1) / steps.length) * 100;

  return (
    <div className="mx-auto max-w-3xl">
      <PrototypeNotice />
      <div className="mt-8">
        <div className="flex items-center justify-between text-sm text-fg-muted">
          <span>
            Korak {stepIndex + 1} od {steps.length}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4" />
            Ocenjeni čas: do 5 minut
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Napredek vprašalnika"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={stepIndex + 1}
          aria-valuetext={`Korak ${stepIndex + 1} od ${steps.length}: ${step.title}`}
          className="mt-3 h-2 rounded-pill bg-line-soft"
        >
          <div className="h-full rounded-pill bg-accent-luminous transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
        </div>
        <ol className="mt-4 hidden gap-2 text-xs text-fg-muted sm:flex" aria-label="Koraki vprašalnika">
          {steps.map((s, i) => (
            <li key={s.id} aria-current={i === stepIndex ? "step" : undefined} className={cx("flex-1", i === stepIndex && "font-semibold text-fg")}>
              {s.title}
            </li>
          ))}
        </ol>
      </div>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
        className="mt-10 rounded-card-lg bg-surface p-6 shadow-card sm:p-10"
      >
        <h2 ref={headingRef} tabIndex={-1} className="text-title font-semibold">
          {step.title}
        </h2>
        <p className="mt-2 text-fg-muted">{step.intro}</p>

        {errorEntries.length > 0 && (
          <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-6 rounded-2xl border border-danger bg-surface p-4">
            <p className="flex items-center gap-2 font-semibold text-danger">
              <TriangleAlert aria-hidden="true" className="size-5" />
              Manjkajo odgovori ({formatInteger(errorEntries.length)})
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-6 text-sm">
              {errorEntries.map(([id]) => {
                const q = step.questions.find((x) => x.id === id);
                if (!q) return null;
                return (
                  <li key={id}>
                    <a href={`#${fieldId(q)}`} className={linkText}>
                      {q.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mt-10 space-y-10">
          {step.questions.map((q) => (
            <QuestionField key={q.id} question={q} value={answers[q.id] ?? ""} error={errors[q.id]} onChange={(v) => setAnswer(q.id, v)} />
          ))}
        </div>

        <div className="mt-12 flex flex-col-reverse gap-3 border-t border-line-soft pt-6 sm:flex-row sm:justify-between">
          {stepIndex > 0 ? (
            <button type="button" onClick={back} className={buttonSecondary}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Nazaj
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className={buttonPrimary}>
            {isLast ? "Oddaj oceno" : "Naprej"}
            {!isLast && <ArrowRight aria-hidden="true" className="size-4" />}
          </button>
        </div>
      </form>
    </div>
  );
}

function PrototypeNotice({ className }: { className?: string }) {
  return (
    <div role="note" className={cx("flex gap-3 rounded-2xl bg-warning-bg p-4 text-sm text-warning-fg", className)}>
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <p>
        <strong>Prototip – ocena ni shranjena.</strong> Odgovori ostanejo samo v tvojem brskalniku, dokler je stran
        odprta, in se nikamor ne pošljejo.
      </p>
    </div>
  );
}

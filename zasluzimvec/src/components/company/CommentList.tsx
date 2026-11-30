import { Minus, Plus, ThumbsDown, ThumbsUp } from "lucide-react";
import { TENURES } from "@/data/taxonomy";
import { formatQuarter } from "@/lib/format";
import type { Comment } from "@/lib/types";

export function CommentList({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) {
    return <p className="rounded-card bg-surface-alt p-6 text-fg-muted">Za to podjetje še ni objavljenih komentarjev.</p>;
  }
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {comments.map((c) => (
        <li key={c.id}>
          <article className="flex h-full flex-col gap-4 rounded-card bg-surface p-6 shadow-card">
            <header className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-muted">
              <span className="font-semibold text-fg">{c.department}</span>
              <span aria-hidden="true">·</span>
              <span>Staž: {TENURES[c.tenure]}</span>
              <span aria-hidden="true">·</span>
              <span>Objavljeno: {formatQuarter(c.quarter)}</span>
            </header>
            <div className="flex gap-3">
              <Plus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-deep-teal" />
              <p>
                <span className="sr-only">Kaj deluje: </span>
                {c.positive}
              </p>
            </div>
            <div className="flex gap-3">
              <Minus aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-score-low" />
              <p>
                <span className="sr-only">Kaj bi izboljšali: </span>
                {c.negative}
              </p>
            </div>
            <p className="mt-auto inline-flex items-center gap-2 text-sm text-fg-muted">
              {c.recommends ? (
                <ThumbsUp aria-hidden="true" className="size-4" />
              ) : (
                <ThumbsDown aria-hidden="true" className="size-4" />
              )}
              {c.recommends ? "Priporoča podjetje" : "Ne priporoča podjetja"}
            </p>
          </article>
        </li>
      ))}
    </ul>
  );
}

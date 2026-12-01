"use client";

import type { MotionValue } from "framer-motion";
import { StickySection } from "@/components/StickySection";
import { SOURCE_PLACEHOLDER } from "@/lib/site";
import {
  CustomersVsEmployees,
  ForumToStructure,
  PricesVsPay,
  PromiseVsReality,
  TimeSpill,
} from "./ProblemVisuals";

const VISUALS = {
  customers: CustomersVsEmployees,
  forum: ForumToStructure,
  promise: PromiseVsReality,
  time: TimeSpill,
  prices: PricesVsPay,
} as const;

export interface Problem {
  id: string;
  visual: keyof typeof VISUALS;
  title: string;
  highlight: string;
  caption: string;
}

export function ProblemSection({
  problem,
  index,
  total,
  alt,
}: {
  problem: Problem;
  index: number;
  total: number;
  alt: boolean;
}) {
  const Visual = VISUALS[problem.visual];
  const headingId = `${problem.id}-naslov`;
  return (
    <StickySection
      id={problem.id}
      labelledBy={headingId}
      className={alt ? "bg-surface-alt" : "bg-surface"}
      stageClassName="container-page"
      render={(progress: MotionValue<number>) => (
        <div className="grid-12 items-center gap-y-10">
          <div className="col-span-12 md:col-span-6">
            <p className="text-sm font-semibold text-fg-muted">
              Težava {index + 1} od {total}
            </p>
            <h2 id={headingId} className="mt-3 text-statement font-semibold">
              {problem.title} <span className="text-gradient">{problem.highlight}</span>
            </h2>
            <p className="mt-4 max-w-md text-lead text-fg-muted">{problem.caption}</p>
            <p className="mt-4 text-xs text-fg-muted">Vir: {SOURCE_PLACEHOLDER}</p>
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <Visual progress={progress} />
          </div>
        </div>
      )}
    />
  );
}

"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { DemoBadge } from "@/components/DemoBadge";

/* Illustrative visuals for the five problem sections. They show concepts,
   never statistics. Every visual reaches its final state at progress >= 0.7. */

export function CustomersVsEmployees({ progress }: { progress: MotionValue<number> }) {
  const customers = useTransform(progress, [0.05, 0.45], ["8%", "100%"]);
  const employees = useTransform(progress, [0.05, 0.45], ["8%", "14%"]);
  const question = useTransform(progress, [0.4, 0.6], [0, 1]);
  return (
    <div className="space-y-8" aria-hidden="true">
      <div>
        <div className="mb-2 flex justify-between text-sm font-medium">
          <span>Zadovoljstvo strank</span>
          <span className="text-fg-muted">merjeno in objavljeno</span>
        </div>
        <div className="h-4 rounded-pill bg-line-soft">
          <motion.div style={{ width: customers }} className="h-full rounded-pill bg-accent-luminous" />
        </div>
      </div>
      <div>
        <div className="mb-2 flex justify-between text-sm font-medium">
          <span>Zadovoljstvo zaposlenih</span>
          <motion.span style={{ opacity: question }} className="text-fg-muted">
            kdo ga meri?
          </motion.span>
        </div>
        <div className="h-4 rounded-pill bg-line-soft">
          <motion.div style={{ width: employees }} className="h-full rounded-pill bg-fg-muted" />
        </div>
      </div>
    </div>
  );
}

const SNIPPETS = [
  { text: "»Odvisno, pri katerem šefu si.«", x: "4%", y: "6%", r: -4 },
  { text: "»Meni je bilo super!«", x: "52%", y: "0%", r: 3 },
  { text: "»Beži, dokler lahko.«", x: "30%", y: "34%", r: -2 },
  { text: "»Plača v redu, ampak …«", x: "0%", y: "62%", r: 2 },
  { text: "»Kdo ve, to je bilo pred leti.«", x: "46%", y: "70%", r: -3 },
];

const STRUCTURED = [
  { label: "Časovna svoboda", w: "62%" },
  { label: "Finančna varnost", w: "54%" },
  { label: "Obljuba proti resničnosti", w: "47%" },
  { label: "Vodenje in podpora", w: "58%" },
];

export function ForumToStructure({ progress }: { progress: MotionValue<number> }) {
  const chaos = useTransform(progress, [0.25, 0.55], [1, 0]);
  const order = useTransform(progress, [0.4, 0.7], [0, 1]);
  const lift = useTransform(progress, [0.4, 0.7], [24, 0]);
  return (
    <div className="relative h-72 sm:h-80" aria-hidden="true">
      <motion.div style={{ opacity: chaos }} className="absolute inset-0">
        {SNIPPETS.map((s) => (
          <span
            key={s.text}
            className="absolute rounded-2xl bg-surface px-4 py-2.5 text-sm text-fg-muted shadow-card"
            style={{ left: s.x, top: s.y, rotate: `${s.r}deg` }}
          >
            {s.text}
          </span>
        ))}
      </motion.div>
      <motion.div style={{ opacity: order, y: lift }} className="absolute inset-0 flex flex-col justify-center gap-4">
        <DemoBadge className="self-start" label="ILUSTRACIJA" />
        {STRUCTURED.map((row) => (
          <div key={row.label}>
            <p className="mb-1.5 text-sm font-medium">{row.label}</p>
            <div className="h-3 rounded-pill bg-line-soft">
              <div className="h-full rounded-pill bg-accent-luminous" style={{ width: row.w }} />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const PROMISES = [
  { area: "Plača", promised: 92, real: 58 },
  { area: "Vloga in naloge", promised: 88, real: 71 },
  { area: "Delovni pogoji", promised: 90, real: 63 },
  { area: "Možnosti razvoja", promised: 86, real: 41 },
];

function PromiseRow({
  item,
  progress,
}: {
  item: (typeof PROMISES)[number];
  progress: MotionValue<number>;
}) {
  const real = useTransform(progress, [0.2, 0.65], [item.promised, item.real]);
  const width = useTransform(real, (v) => `${v}%`);
  return (
    <div>
      <p className="mb-2 text-sm font-medium">{item.area}</p>
      <div className="space-y-1.5">
        <div className="h-3 rounded-pill bg-line-soft">
          <div className="h-full rounded-pill bg-series-1" style={{ width: `${item.promised}%` }} />
        </div>
        <div className="h-3 rounded-pill bg-line-soft">
          <motion.div className="h-full rounded-pill bg-series-2" style={{ width }} />
        </div>
      </div>
    </div>
  );
}

export function PromiseVsReality({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden="true">
      <div className="mb-5 flex flex-wrap items-center gap-4 text-xs text-fg-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-pill bg-series-1" /> Obljubljeno ob zaposlitvi
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-5 rounded-pill bg-series-2" /> Resničnost po 6 mesecih
        </span>
        <DemoBadge label="ILUSTRACIJA" />
      </div>
      <div className="space-y-5">
        {PROMISES.map((item) => (
          <PromiseRow key={item.area} item={item} progress={progress} />
        ))}
      </div>
    </div>
  );
}

export function TimeSpill({ progress }: { progress: MotionValue<number> }) {
  // 24 h day: 8 h sleep, 8 h work, the rest shrinks as work spills over.
  const overtime = useTransform(progress, [0.2, 0.55], ["0%", "12.5%"]);
  const messages = useTransform(progress, [0.4, 0.7], ["0%", "8.3%"]);
  const pings = useTransform(progress, [0.45, 0.7], [0, 1]);
  return (
    <div aria-hidden="true">
      <div className="flex h-16 overflow-hidden rounded-2xl bg-line-soft text-xs font-medium">
        <div className="flex w-1/3 items-center justify-center bg-surface-alt text-fg-muted">Spanje</div>
        <div className="flex w-1/3 items-center justify-center bg-accent-deep-blue text-fg-inverse">Delo</div>
        <motion.div style={{ width: overtime }} className="flex items-center justify-center overflow-hidden bg-score-high text-fg-inverse">
          Nadure
        </motion.div>
        <motion.div style={{ width: messages }} className="relative overflow-hidden bg-series-2" />
        <div className="flex flex-1 items-center justify-center bg-accent-green/60 text-fg">Tvoj čas</div>
      </div>
      <div className="mt-3 flex justify-between text-xs tabular-nums text-fg-muted">
        <span>0.00</span>
        <span>8.00</span>
        <span>16.00</span>
        <span>24.00</span>
      </div>
      <motion.p style={{ opacity: pings }} className="mt-6 inline-flex items-center gap-2 rounded-pill bg-surface px-4 py-2 text-sm shadow-card">
        <span className="size-2 rounded-full bg-series-2" />
        »Samo hitro vprašanje …« – 21.47
      </motion.p>
    </div>
  );
}

export function PricesVsPay({ progress }: { progress: MotionValue<number> }) {
  const draw = useTransform(progress, [0.1, 0.6], [0, 1]);
  const gap = useTransform(progress, [0.5, 0.7], [0, 1]);
  return (
    <div aria-hidden="true">
      <svg viewBox="0 0 400 220" className="h-auto w-full overflow-visible">
        <line x1="0" y1="200" x2="400" y2="200" stroke="var(--color-chart-grid)" strokeWidth="1" />
        <motion.path
          d="M0 180 L400 180 L400 60 C300 80 200 120 100 160 L0 180 Z"
          fill="var(--color-warning-bg)"
          style={{ opacity: gap }}
        />
        <motion.path
          d="M0 180 C100 160 200 120 300 80 S380 62 400 60"
          fill="none"
          stroke="var(--color-chart-ref)"
          strokeWidth="2"
          strokeDasharray="6 5"
          style={{ pathLength: draw }}
        />
        <motion.path
          d="M0 180 L130 180 L130 165 L270 165 L270 150 L400 150"
          fill="none"
          stroke="var(--color-series-1)"
          strokeWidth="3"
          strokeLinejoin="round"
          style={{ pathLength: draw }}
        />
      </svg>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-fg-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 bg-series-1" /> Plača
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t-2 border-dashed border-chart-ref" /> Inflacija (DEMO – vir: SURS, dopolniti)
        </span>
        <DemoBadge label="ILUSTRACIJA" />
      </div>
    </div>
  );
}

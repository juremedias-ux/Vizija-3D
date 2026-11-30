"use client";

import { ChevronDown, Search, X } from "lucide-react";
import { useId } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFilter {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}

/** Pill-shaped native selects + search. Native controls keep full keyboard and screen-reader support. */
export function FilterBar({
  filters,
  search,
  onSearch,
  onReset,
  canReset,
}: {
  filters: SelectFilter[];
  search: string;
  onSearch: (value: string) => void;
  onReset: () => void;
  canReset: boolean;
}) {
  const searchId = useId();
  return (
    <div role="search" aria-label="Iskanje in filtri" className="flex flex-col gap-4">
      <div className="relative">
        <label htmlFor={searchId} className="sr-only">
          Išči podjetje po imenu
        </label>
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
        <input
          id={searchId}
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Išči podjetje …"
          autoComplete="off"
          className="h-12 w-full rounded-pill border border-line bg-surface pl-11 pr-4 text-base placeholder:text-fg-muted"
        />
      </div>
      <div className="grid grid-cols-2 items-end gap-3 sm:flex sm:flex-wrap">
        {filters.map((f) => (
          <PillSelect key={f.id} filter={f} />
        ))}
        {canReset && (
          <button
            type="button"
            onClick={onReset}
            className="col-span-2 inline-flex min-h-10 items-center gap-1.5 justify-self-start rounded-pill px-3 text-sm font-medium text-accent-deep-blue hover:bg-accent-soft"
          >
            <X aria-hidden="true" className="size-4" />
            Ponastavi filtre
          </button>
        )}
      </div>
    </div>
  );
}

function PillSelect({ filter }: { filter: SelectFilter }) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label htmlFor={id} className="px-1 text-xs font-medium text-fg-muted">
        {filter.label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={filter.value}
          onChange={(e) => filter.onChange(e.target.value)}
          className="h-10 w-full appearance-none truncate rounded-pill border border-line bg-surface py-0 pl-4 pr-9 text-sm font-medium text-fg"
        >
          {filter.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-fg-muted" />
      </div>
    </div>
  );
}

import { INDUSTRIES, REGIONS, SIZES } from "@/data/taxonomy";
import type { Company } from "@/lib/types";

export function CompanyMeta({ company }: { company: Company }) {
  return (
    <p className="text-sm text-fg-muted">
      {INDUSTRIES[company.industry]} · {REGIONS[company.region]} · {SIZES[company.size].label} podjetje
    </p>
  );
}

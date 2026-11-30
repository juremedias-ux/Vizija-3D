"use client";

import { useSearchParams } from "next/navigation";
import type { Option } from "@/content/survey";
import { Survey } from "./Survey";

/** Reads ?podjetje=<slug> to preselect the company. */
export function SurveyWithParams({ companies }: { companies: Option[] }) {
  const preselected = useSearchParams().get("podjetje") ?? "";
  const initialCompany = companies.some((c) => c.value === preselected) ? preselected : "";
  return <Survey key={initialCompany} companies={companies} initialCompany={initialCompany} />;
}

import type { ReactNode } from "react";
import { DemoBadge } from "@/components/DemoBadge";

export function PageHeader({
  title,
  lead,
  demo = false,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  demo?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className="container-page pb-10 pt-14 md:pb-14 md:pt-20">
      {demo && <DemoBadge className="mb-5" />}
      <h1 className="max-w-4xl text-headline font-semibold">{title}</h1>
      {lead && <p className="mt-5 max-w-2xl text-lead text-fg-muted">{lead}</p>}
      {children}
    </header>
  );
}

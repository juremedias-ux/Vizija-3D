import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";

/** Native <details> accordion: keyboard- and screen-reader-friendly without JS. */
export function Accordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-fg-muted transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-fg-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

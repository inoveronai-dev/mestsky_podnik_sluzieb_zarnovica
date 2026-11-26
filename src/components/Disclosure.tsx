import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-2xl bg-white ring-1 ring-line open:ring-asphalt/30">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 text-lg font-bold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown aria-hidden className="h-5 w-5 shrink-0 transition group-open:rotate-180" strokeWidth={2} />
      </summary>
      <div className="border-t border-line bg-paper/60 p-4">{children}</div>
    </details>
  );
}

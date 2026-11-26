"use client";

import { useState } from "react";
import { company } from "@/lib/site";

const rows = [
  { label: "IČO", value: company.ico },
  { label: "DIČ", value: company.dic },
  { label: "IČ DPH", value: company.vatId },
  { label: "IBAN", value: company.iban },
  { label: "Register", value: company.registry },
];

function CopyRow({ label, value }: { label: string; value: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col gap-2 border-b border-line py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <dt className="text-sm text-muted">{label}</dt>
        <dd className="font-bold">{value}</dd>
      </div>
      <button
        type="button"
        className="btn btn-ghost min-h-11 shrink-0 text-sm"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setDone(true);
          } catch {
            setDone(false);
          }
        }}
      >
        {done ? "Skopírované" : "Kopírovať"}
      </button>
    </div>
  );
}

export function BillingDetails() {
  return (
    <details className="group rounded-[22px] bg-white ring-1 ring-line">
      <summary className="display flex min-h-16 cursor-pointer list-none items-center justify-between px-6 py-4 text-2xl font-bold [&::-webkit-details-marker]:hidden">
        Fakturačné údaje
        <span aria-hidden className="text-base font-bold text-brand group-open:hidden">Zobraziť</span>
      </summary>
      <dl className="border-t border-line px-6 pb-3">
        {rows.map((row) => (
          <CopyRow key={row.label} label={row.label} value={row.value} />
        ))}
      </dl>
    </details>
  );
}

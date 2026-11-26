"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { useState } from "react";

export function Poster() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <div>
      <button type="button" className="block w-full max-w-md overflow-hidden rounded-[22px] bg-white ring-1 ring-line text-left" onClick={() => setOpen(true)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/triedenie.jpg" alt="Náhľad plagátu ako triediť odpad" className="h-64 w-full object-cover object-top" />
        <span className="block px-4 py-3 font-bold text-brand">Zväčšiť plagát</span>
      </button>
      <a href="/images/triedenie.jpg" download className="mt-3 inline-flex min-h-12 items-center font-bold text-brand">
        Stiahnuť plagát
      </a>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="w-[min(920px,calc(100%-2rem))] rounded-2xl bg-white p-4 backdrop:bg-black/70"
        onClose={() => setOpen(false)}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id={titleId} className="text-xl font-bold">Ako správne triediť</h2>
          <button type="button" className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line" onClick={() => setOpen(false)}>
            <X aria-hidden className="h-5 w-5" strokeWidth={1.75} />
            <span className="sr-only">Zavrieť</span>
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/triedenie.jpg" alt="Plagát ako správne triediť papier, plasty, sklo, kovy, bioodpad, olej, batérie a lieky" className="mt-3 h-auto max-h-[75vh] w-full object-contain" />
      </dialog>
    </div>
  );
}

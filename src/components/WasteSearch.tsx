"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { searchWaste } from "@/lib/sorting";

export function WasteSearch() {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchWaste(query), [query]);
  const ready = query.trim().length >= 2;

  return (
    <div>
      <label htmlFor="kam-s-tym" className="font-bold">Kam s tým?</label>
      <div className="relative mt-2">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" strokeWidth={1.75} />
        <input
          id="kam-s-tym"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="napr. tetrapak, batérie, olej"
          className="h-14 w-full rounded-xl border-2 border-line bg-white pl-12 pr-4 text-[18px] outline-none transition-colors hover:border-asphalt/40 focus:border-asphalt focus:ring-4 focus:ring-gold/60"
        />
      </div>
      {ready ? (
        hits.length > 0 ? (
          <ul className="mt-4 grid gap-3">
            {hits.map((hit) => (
              <li key={`${hit.bin}-${hit.fits}-${hit.text}`} className="overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
                <p className="px-4 py-2 text-sm font-bold" style={{ background: hit.color, color: hit.ink }}>{hit.bin}</p>
                <p className="px-4 py-3">
                  <span className={`font-bold ${hit.fits ? "text-open" : "text-closed"}`}>
                    {hit.fits ? "Patrí sem. " : "Nepatrí sem. "}
                  </span>
                  {hit.text}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-[22px] bg-white ring-1 ring-line px-4 py-3" role="status">
            V pravidlách na tejto stránke nič také nie je. Skúste iný názov alebo sa pozrite na karty triedenia.
          </p>
        )
      ) : (
        <p className="mt-2 text-sm text-muted">Napíšte aspoň 2 písmená. Hľadáme len v pravidlách na tejto stránke.</p>
      )}
    </div>
  );
}

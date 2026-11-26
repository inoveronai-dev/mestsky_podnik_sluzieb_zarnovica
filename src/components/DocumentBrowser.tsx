"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { fileLabel } from "@/lib/documents";
import type { HostedFile } from "@/lib/files";
import { FileCards } from "./FileCards";

export function DocumentBrowser({
  groups,
}: {
  groups: { title: string; files: HostedFile[] }[];
}) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLocaleLowerCase("sk");
  const filtered = useMemo(
    () =>
      groups
        .map((group) => ({
          ...group,
          files: needle
            ? group.files.filter((file) => fileLabel(file).toLocaleLowerCase("sk").includes(needle))
            : group.files,
        }))
        .filter((group) => group.files.length > 0),
    [groups, needle],
  );

  return (
    <div>
      <label htmlFor="hladat-dokument" className="font-bold">Hľadať dokument</label>
      <div className="relative mt-2">
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" strokeWidth={1.75} />
        <input
          id="hladat-dokument"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="napr. trhový poriadok"
          className="h-14 w-full rounded-xl border-2 border-line bg-white pl-12 pr-4 text-[18px] outline-none transition-colors hover:border-asphalt/40 focus:border-asphalt focus:ring-4 focus:ring-gold/60"
        />
      </div>
      <div className="mt-8 space-y-10">
        {filtered.map((group) => (
          <section key={group.title}>
            <h2 className="text-3xl lg:text-4xl">{group.title}</h2>
            <div className="mt-4">
              <FileCards files={group.files} />
            </div>
          </section>
        ))}
        {filtered.length === 0 ? <p role="status">Nenašiel sa dokument s týmto názvom.</p> : null}
      </div>
    </div>
  );
}

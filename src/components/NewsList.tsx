"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Announcement } from "@/lib/announcements";
import { categoryOf, isOlderThanYear, newsCategories } from "@/lib/news";

export function NewsList({ items }: { items: Announcement[] }) {
  const [filter, setFilter] = useState<string>("Všetky");
  const visible = useMemo(
    () => items.filter((item) => filter === "Všetky" || categoryOf(item.slug) === filter),
    [filter, items],
  );
  const newest = visible[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter oznamov">
        {["Všetky", ...newsCategories].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            className={`inline-flex min-h-12 items-center rounded-full border-2 px-5 font-bold ${filter === category ? "border-asphalt bg-asphalt text-white" : "border-line bg-white hover:border-asphalt/40"}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <ul className="mt-6 divide-y divide-line overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
        {visible.map((item) => {
          const older = isOlderThanYear(item.date);
          const featured = item.slug === newest?.slug && filter === "Všetky";
          const [day, month, year] = item.dateLabel.split(" ").filter(Boolean);
          return (
            <li key={item.slug}>
              <Link
                href={`/oznamy/${item.slug}`}
                className={`group grid gap-2 p-5 hover:bg-gold-soft sm:grid-cols-[8.5rem_1fr] sm:gap-6 sm:p-7 ${featured ? "bg-gold-soft/60" : ""}`}
              >
                <time dateTime={item.date} className="display flex items-baseline gap-2 leading-none sm:block">
                  <span className={`tabular block whitespace-nowrap text-2xl font-extrabold sm:text-4xl ${older ? "text-muted" : "text-brand"}`}>
                    {day} {month}
                  </span>
                  <span className="tabular mt-1 block text-sm font-bold text-muted">{year}</span>
                </time>
                <span className="min-w-0">
                  <span className="flex flex-wrap gap-2 text-sm font-bold">
                    <span className="rounded-full bg-paper px-3 py-0.5 text-ink ring-1 ring-line">{categoryOf(item.slug)}</span>
                    {older ? <span className="rounded-full px-3 py-0.5 text-muted ring-1 ring-line">Starší oznam</span> : null}
                    {featured ? <span className="rounded-full bg-asphalt px-3 py-0.5 text-gold">Najnovšie</span> : null}
                  </span>
                  <span className={`display mt-2 block font-bold leading-snug group-hover:text-brand ${featured ? "text-3xl" : "text-2xl"}`}>{item.title}</span>
                  <span className="mt-1 block text-muted">{item.excerpt}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {visible.length === 0 ? <p className="mt-6">V tejto kategórii zatiaľ nie je oznam.</p> : null}
    </div>
  );
}

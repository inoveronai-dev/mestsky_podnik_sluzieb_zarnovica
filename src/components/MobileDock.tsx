"use client";

import { CalendarDays, Phone, Recycle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company } from "@/lib/site";

const items = [
  { href: "/odpady#kalendar", label: "Zvoz", icon: CalendarDays },
  { href: "/zberny-dvor", label: "Zberný dvor", icon: Recycle },
  { href: `tel:${company.phoneTel}`, label: "Zavolať", icon: Phone, external: true },
];

export function MobileDock() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Rýchle akcie"
      className="on-dark fixed inset-x-3 bottom-3 z-40 overflow-hidden rounded-2xl bg-asphalt text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] md:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-3 divide-x divide-white/10">
        {items.map((item) => {
          const active = !item.external && pathname === item.href.split("#")[0];
          const cls = `flex min-h-16 flex-col items-center justify-center gap-1 text-sm font-bold ${active ? "text-gold" : ""}`;
          return (
            <li key={item.label}>
              {item.external ? (
                <a href={item.href} className={cls}>
                  <item.icon aria-hidden className="h-5 w-5 text-gold" strokeWidth={2} />
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className={cls} aria-current={active ? "page" : undefined}>
                  <item.icon aria-hidden className="h-5 w-5 text-gold" strokeWidth={2} />
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

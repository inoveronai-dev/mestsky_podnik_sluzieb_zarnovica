"use client";

import { ChevronDown, Menu, Megaphone, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { company } from "@/lib/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { YardStatus } from "./YardStatus";

type Item = { label: string; href: string; children?: { label: string; href: string }[] };

const nav: Item[] = [
  {
    label: "Odpady",
    href: "/odpady",
    children: [
      { label: "Zvozový kalendár", href: "/odpady#kalendar" },
      { label: "Ako triediť", href: "/odpady#triedenie" },
      { label: "Zberný dvor", href: "/zberny-dvor" },
      { label: "Čipovanie a nádoby", href: "/odpady#cipovanie" },
    ],
  },
  {
    label: "Služby",
    href: "/sluzby",
    children: [
      { label: "Prehľad služieb", href: "/sluzby" },
      { label: "Odvoz odpadu", href: "/sluzby#odvoz" },
      { label: "Údržba zelene", href: "/sluzby#zelen" },
      { label: "Zimná údržba", href: "/sluzby#zima" },
      { label: "Starostlivosť o hroby", href: "/sluzby#hroby" },
      { label: "Doprava a technika", href: "/sluzby#doprava" },
    ],
  },
  { label: "Cenník", href: "/cennik" },
  { label: "Oznamy", href: "/oznamy" },
  { label: "Kontakt", href: "/kontakt" },
];

const mobileExtra = [
  { label: "Zberný dvor", href: "/zberny-dvor" },
  { label: "Oznamy", href: "/oznamy" },
  { label: "O nás", href: "/o-nas" },
  { label: "Dokumenty", href: "/dokumenty" },
];

function isCurrent(pathname: string, href: string) {
  const path = href.split("#")[0];
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <Container className="flex min-h-[4.75rem] items-center gap-3">
        <Link href="/" className="min-w-0 rounded-xl" aria-label="Úvodná stránka">
          <Logo />
        </Link>

        <nav className="ml-auto hidden items-center lg:flex" aria-label="Hlavné">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setExpanded(item.label)}
                onMouseLeave={() => setExpanded(null)}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    className={`relative py-2 pl-3 pr-1 font-bold ${isCurrent(pathname, item.href) ? "text-brand" : "text-ink hover:text-brand"}`}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                    {isCurrent(pathname, item.href) ? <span aria-hidden className="absolute inset-x-3 -bottom-[19px] h-1 rounded-t bg-brand" /> : null}
                  </Link>
                  <button
                    type="button"
                    className="inline-flex h-10 w-8 items-center justify-center rounded-lg text-muted hover:text-ink"
                    aria-expanded={expanded === item.label}
                    aria-controls={`${menuId}-${item.label}`}
                    aria-label={`${item.label}, podmenu`}
                    onClick={() => setExpanded((current) => (current === item.label ? null : item.label))}
                  >
                    <ChevronDown aria-hidden className={`h-4 w-4 transition-transform ${expanded === item.label ? "rotate-180" : ""}`} strokeWidth={2.25} />
                  </button>
                </div>
                {expanded === item.label ? (
                  <div id={`${menuId}-${item.label}`} className="absolute left-0 top-full z-30 pt-3">
                    <div className="w-72 overflow-hidden rounded-2xl bg-white p-2 shadow-[0_18px_40px_-12px_rgba(30,35,40,0.25)] ring-1 ring-line">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex min-h-12 items-center rounded-xl px-3 font-semibold hover:bg-gold-soft"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 font-bold ${isCurrent(pathname, item.href) ? "text-brand" : "text-ink hover:text-brand"}`}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
                {isCurrent(pathname, item.href) ? <span aria-hidden className="absolute inset-x-3 -bottom-[19px] h-1 rounded-t bg-brand" /> : null}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <a
            href={`tel:${company.phoneTel}`}
            className="hidden min-h-12 items-center gap-2 rounded-xl px-3 font-bold text-ink hover:text-brand xl:inline-flex"
          >
            <Phone aria-hidden className="h-5 w-5 text-brand" strokeWidth={2} />
            <span className="tabular">{company.phoneDisplay}</span>
          </a>
          <a
            href={`tel:${company.phoneTel}`}
            className="hidden h-12 w-12 items-center justify-center rounded-xl border-2 border-line md:inline-flex lg:hidden"
            aria-label={`Zavolať ${company.phoneDisplay}`}
          >
            <Phone aria-hidden className="h-5 w-5 text-brand" strokeWidth={2} />
          </a>
          <Link href="/nahlasit-podnet" className="btn btn-primary hidden whitespace-nowrap lg:inline-flex">
            <Megaphone aria-hidden className="h-5 w-5" strokeWidth={2} />
            Nahlásiť podnet
          </Link>
          <button
            type="button"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-asphalt px-4 font-bold text-white lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden className="h-5 w-5" strokeWidth={2} /> : <Menu aria-hidden className="h-5 w-5" strokeWidth={2} />}
            Menu
          </button>
        </div>
      </Container>

      {open ? (
        <div id={menuId} className="h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col py-4 pb-10">
            <Link href="/nahlasit-podnet" className="btn btn-primary w-full">
              <Megaphone aria-hidden className="h-5 w-5" strokeWidth={2} />
              Nahlásiť podnet
            </Link>
            <Link href="/zberny-dvor" className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-asphalt px-4 py-3 text-white">
              <span className="font-bold">Zberný dvor</span>
              <YardStatus className="text-sm" tone="dark" compact />
            </Link>
            <div className="mt-4 divide-y divide-line">
              {nav.map((item) => (
                <div key={item.href} className="py-2">
                  <Link
                    href={item.href}
                    className={`display flex min-h-12 items-center text-2xl ${isCurrent(pathname, item.href) ? "text-brand" : ""}`}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="grid grid-cols-2 gap-x-4 pb-2">
                      {item.children
                        .filter((child) => child.href !== item.href)
                        .map((child) => (
                          <Link key={child.href} href={child.href} className="flex min-h-11 items-center font-semibold text-muted">
                            {child.label}
                          </Link>
                        ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-x-4 py-3">
                {mobileExtra
                  .filter((item) => !nav.some((entry) => entry.href === item.href))
                  .filter((item) => item.href !== "/zberny-dvor")
                  .map((item) => (
                    <Link key={item.href} href={item.href} className="flex min-h-11 items-center font-bold">
                      {item.label}
                    </Link>
                  ))}
              </div>
            </div>
            <a href={`tel:${company.phoneTel}`} className="btn btn-ghost mt-2 w-full">
              <Phone aria-hidden className="h-5 w-5 text-brand" strokeWidth={2} />
              Zavolať {company.phoneDisplay}
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

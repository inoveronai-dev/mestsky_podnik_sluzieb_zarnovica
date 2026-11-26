"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { company } from "@/lib/site";
import { Container } from "./Container";
import { IconChevron, IconClose, IconMegaphone, IconMenu, IconPeople, IconPhone } from "./Icons";
import { Logo } from "./Logo";

type Item = { label: string; href: string; children?: { label: string; href: string }[] };

const nav: Item[] = [
  {
    label: "Služby",
    href: "/sluzby",
    children: [
      { label: "Prehľad služieb", href: "/sluzby" },
      { label: "Odvoz odpadu", href: "/odpady" },
      { label: "Údržba zelene", href: "/sluzby#udrzba-zelene" },
      { label: "Zimná údržba", href: "/sluzby#zimna-udrzba" },
      { label: "Objednať službu", href: "/objednat-sluzbu" },
    ],
  },
  {
    label: "Odpady",
    href: "/odpady",
    children: [
      { label: "Odvoz odpadu", href: "/odpady" },
      { label: "Zberný dvor", href: "/zberny-dvor" },
      { label: "Ako triediť", href: "/odpady#triedenie" },
      { label: "Zvozový kalendár", href: "/odpady#kalendar" },
    ],
  },
  { label: "Cenník", href: "/cennik" },
  { label: "Dokumenty", href: "/dokumenty" },
  { label: "Kontakt", href: "/kontakt" },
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
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="border-b border-line bg-white text-[13px] text-ink">
        <Container className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5">
          <p className="flex items-center gap-2 text-muted">
            <IconPeople className="h-4 w-4 shrink-0 text-brand" />
            Pre obyvateľov Žarnovice a okolia
          </p>
          <a href={`tel:${company.phoneTel}`} className="inline-flex items-center gap-1.5 font-semibold text-brand">
            <IconPhone className="h-4 w-4" />
            {company.phoneDisplay}
          </a>
        </Container>
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-line bg-white ${
          stuck ? "shadow-[0_8px_18px_rgba(36,34,32,0.08)]" : ""
        }`}
      >
      <Container className="flex items-center gap-3 py-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:py-3.5">
        <Link href="/" className="min-w-0 justify-self-start rounded-md" aria-label="Úvodná stránka">
          <Logo size="lg" />
        </Link>

        <nav className="hidden items-center justify-center gap-0.5 lg:flex" aria-label="Hlavné">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setExpanded(item.label)}
                onMouseLeave={() => setExpanded(null)}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    className={`rounded-md px-2.5 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                      isCurrent(pathname, item.href) ? "text-brand" : "text-ink"
                    }`}
                    aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className="rounded-md p-1 text-muted"
                    aria-expanded={expanded === item.label}
                    aria-label={`${item.label}, podmenu`}
                    onClick={() => setExpanded((current) => (current === item.label ? null : item.label))}
                  >
                    <IconChevron className="h-4 w-4" />
                  </button>
                </div>
                {expanded === item.label ? (
                  <div className="absolute left-0 top-full z-30 w-56 rounded-xl border border-line bg-white p-2 shadow-[0_10px_24px_rgba(30,24,20,0.08)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-paper"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-2.5 py-2 text-[15px] font-semibold transition-colors duration-200 ${
                  isCurrent(pathname, item.href) ? "text-brand" : "text-ink"
                }`}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center lg:ml-0 lg:justify-self-end">
          <Link
            href="/nahlasit-podnet"
            className="btn-solid hidden items-center gap-2 rounded-[9px] bg-brand px-4 py-2.5 text-sm font-bold text-white lg:inline-flex"
          >
            <IconMegaphone className="h-5 w-5" />
            Nahlásiť podnet
          </Link>
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 rounded-[9px] border border-line px-3 py-2 text-sm font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            Menu
          </button>
        </div>
      </Container>

      {open ? (
        <div id={menuId} className="border-t border-line bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {nav.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 font-semibold"
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link key={child.href} href={child.href} className="block rounded-lg py-2 pl-7 pr-3 text-sm text-muted">
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <Link
              href="/nahlasit-podnet"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-[9px] bg-brand px-4 py-3 text-sm font-bold text-white"
            >
              <IconMegaphone className="h-5 w-5" />
              Nahlásiť podnet
            </Link>
            <a
              href={`tel:${company.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 rounded-[9px] border border-line px-4 py-3 text-sm font-semibold"
            >
              <IconPhone className="h-4 w-4 text-brand" />
              {company.phoneDisplay}
            </a>
          </Container>
        </div>
      ) : null}
      </header>
    </>
  );
}

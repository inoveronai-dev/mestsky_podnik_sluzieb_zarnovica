import Link from "next/link";
import { company, yard } from "@/lib/site";
import { Container } from "./Container";
import { Logo } from "./Logo";

const links = [
  { label: "Služby", href: "/sluzby" },
  { label: "Odpady", href: "/odpady" },
  { label: "Cenník", href: "/cennik" },
  { label: "Dokumenty", href: "/dokumenty" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Oznamy", href: "/oznamy" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-brand bg-[#e9e5de]">
      <Container className="grid gap-6 py-6 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" aria-label="Úvodná stránka">
            <Logo />
          </Link>
          <p className="mt-3 text-sm leading-6 text-muted">
            Služby pre Žarnovicu a okolie: odpad, verejná zeleň, miestne komunikácie a prenájom techniky.
          </p>
          <p className="mt-2 text-sm text-muted">IČO {company.ico}</p>
        </div>

        <div>
          <h2 className="text-sm font-extrabold">Zberný dvor</h2>
          <p className="mt-3 text-sm text-muted">Od {yard.since}</p>
          <ul className="mt-1 space-y-1 text-sm">
            {yard.hours.map((row) => (
              <li key={row.day} className="flex justify-between gap-4 border-b border-line py-1.5">
                <span>{row.day}</span>
                <span className="font-semibold">{row.hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold">Rýchle odkazy</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-link transition-colors duration-200 hover:text-brand">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-3 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName} Všetky práva vyhradené.
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            <li>
              <Link href="/ochrana-osobnych-udajov">Ochrana osobných údajov</Link>
            </li>
            <li>
              <Link href="/pristupnost">Prístupnosť</Link>
            </li>
            <li>
              <Link href="/cookies">Cookies</Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}

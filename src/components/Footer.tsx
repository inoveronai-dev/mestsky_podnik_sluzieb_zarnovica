import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { company, yard } from "@/lib/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { YardStatus } from "./YardStatus";

const useful = [
  { href: "https://www.cintoriny.sk/src/index.php?simpleSearch&type=home&city=%C5%BDarnovica", label: "Cintorín" },
  { href: "https://odvoz-odpadu.eu/", label: "Odpady v mobile" },
  { href: "https://e-ambulancia.sk/zarnovica/", label: "Zdravotné centrum" },
  { href: "https://zmluvy.egov.sk/egov/contracts/orderBy:datum/direction:desc/place:299", label: "Zmluvy a faktúry" },
  { href: "https://www.zarnovica.sk/", label: "Mesto Žarnovica" },
];

const quick = [
  { href: "/odpady", label: "Odpady" },
  { href: "/zberny-dvor", label: "Zberný dvor" },
  { href: "/sluzby", label: "Služby" },
  { href: "/cennik", label: "Cenník" },
  { href: "/oznamy", label: "Oznamy" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/dokumenty", label: "Dokumenty" },
  { href: "/o-nas", label: "O nás" },
];

export function Footer() {
  return (
    <footer className="on-dark bg-asphalt text-white">
      <div aria-hidden className="road-line" />
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:py-16">
        <div>
          <Link href="/" aria-label="Úvodná stránka" className="inline-block rounded-xl">
            <Logo tone="dark" />
          </Link>
          <p className="measure mt-5 text-white/75">
            Odpad, verejná zeleň, miestne komunikácie a prenájom techniky pre Žarnovicu a okolie.
          </p>
          <p className="mt-5">
            <a className="display tabular text-2xl font-extrabold text-gold hover:underline" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>
          </p>
          <p className="mt-1">
            <a className="font-bold hover:underline" href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p className="mt-3 text-sm text-white/60">{company.street}, {company.postalCode} {company.city}<br />IČO {company.ico}</p>
        </div>

        <div>
          <p className="display text-xl font-bold">Zberný dvor</p>
          <YardStatus className="mt-3 text-sm" tone="dark" />
          <dl className="mt-3 text-sm">
            {yard.hours.map((row) => (
              <div key={row.day} className="flex justify-between gap-4 border-b border-white/15 py-2.5">
                <dt>{row.day}</dt>
                <dd className="tabular font-bold">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="display text-xl font-bold">Na webe</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm font-semibold sm:grid-cols-1">
            {quick.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-10 items-center text-white/85 hover:text-gold">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="display text-xl font-bold">Ďalšie odkazy</p>
          <ul className="mt-2 text-sm font-semibold">
            {useful.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-white/85 hover:text-gold">
                  {link.label}
                  <ArrowUpRight aria-hidden className="h-4 w-4 opacity-60" strokeWidth={2} />
                  <span className="sr-only"> (otvorí sa na novej karte)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-4 pb-24 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between md:pb-4">
          <p>© {new Date().getFullYear()} {company.legalName}</p>
          <ul className="flex flex-wrap gap-x-5">
            <li><Link href="/ochrana-osobnych-udajov" className="inline-flex min-h-10 items-center hover:text-white">Ochrana osobných údajov</Link></li>
            <li><Link href="/pristupnost" className="inline-flex min-h-10 items-center hover:text-white">Prístupnosť</Link></li>
            <li><Link href="/cookies" className="inline-flex min-h-10 items-center hover:text-white">Cookies</Link></li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}

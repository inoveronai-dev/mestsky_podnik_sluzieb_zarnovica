import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { company, staff, yard } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Adresa Partizánska ulica 1043/84, Žarnovica, telefón +421 903 506 676 a e-mail mspszc@mspszc.sk.",
};

export default function ContactPage() {
  const map = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${company.street}, ${company.postalCode} ${company.city}`)}`;
  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Ozvite sa nám"
        lead="Telefón a e-mail sú prevzaté z kontaktných údajov zverejnených na mspszc.sk. Úradné hodiny kancelárie tam uvedené nie sú."
      />
      <Container className="grid gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-3xl border border-line bg-white p-5">
          <h2 className="text-xl font-extrabold">{company.legalName}</h2>
          <address className="mt-4 space-y-2 text-sm not-italic leading-6">
            <p>{company.street}<br />{company.postalCode} {company.city}</p>
            <p><a className="font-bold text-brand" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a></p>
            <p><a className="font-bold" href={`mailto:${company.email}`}>{company.email}</a></p>
          </address>
          <dl className="mt-5 space-y-2 text-sm text-muted">
            <div className="flex justify-between gap-4"><dt>IČO</dt><dd className="font-semibold text-ink">{company.ico}</dd></div>
            <div className="flex justify-between gap-4"><dt>DIČ</dt><dd className="font-semibold text-ink">{company.dic}</dd></div>
            <div className="flex justify-between gap-4"><dt>IČ DPH</dt><dd className="font-semibold text-ink">{company.vatId}</dd></div>
            <div><dt>Bankové spojenie</dt><dd className="font-semibold text-ink">{company.iban}</dd></div>
            <div><dt className="sr-only">Register</dt><dd>{company.registry}</dd></div>
          </dl>
          <a href={map} className="mt-5 inline-flex text-sm font-bold text-brand" target="_blank" rel="noreferrer">
            Zobraziť adresu na mape
          </a>
          <div className="mt-6">
            <h3 className="font-extrabold">Zberný dvor</h3>
            <ul className="mt-2 text-sm">
              {yard.hours.map((row) => (
                <li key={row.day} className="flex justify-between border-b border-line py-2">
                  <span>{row.day}</span><span className="font-semibold">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold">Ľudia</h2>
          <ul className="mt-4 grid gap-3">
            {staff.map((person) => (
              <li key={person.email} className="rounded-3xl border border-line bg-white p-4">
                <p className="font-extrabold">{person.name}</p>
                <p className="text-sm text-muted">{person.role}</p>
                <p className="mt-2 text-sm">
                  <a className="font-semibold" href={`tel:${person.tel}`}>{person.phone}</a>
                  <span className="px-2 text-muted">·</span>
                  <a className="font-semibold" href={`mailto:${person.email}`}>{person.email}</a>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Obstarávanie: <a className="font-semibold text-ink" href={`mailto:${company.procurementEmail}`}>{company.procurementEmail}</a>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/objednat-sluzbu" className="rounded-[9px] bg-brand px-4 py-2 text-sm font-bold text-white">Objednať službu</Link>
            <Link href="/nahlasit-podnet" className="rounded-[9px] border border-line bg-white px-4 py-2 text-sm font-bold">Nahlásiť podnet</Link>
          </div>
        </section>
      </Container>
    </>
  );
}

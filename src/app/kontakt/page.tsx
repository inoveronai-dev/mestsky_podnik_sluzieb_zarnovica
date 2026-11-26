import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { BillingDetails } from "@/components/BillingDetails";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { YardStatus } from "@/components/YardStatus";
import { company, hqDirectionsHref, hqMapEmbedSrc, staff, yard } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Zavolajte, napíšte alebo príďte na Partizánsku ulicu 1043/84 v Žarnovici. Kontakty podľa témy.",
};

const topics = [
  { title: "Odpady, čipy a nádoby, cintorín a hroby, zdravotné centrum", email: "halabrinova@mspszc.sk" },
  { title: "Doprava, sklady, športový areál", email: "kutkova@mspszc.sk" },
  { title: "Technické veci", email: "ziman@mspszc.sk" },
  { title: "Mzdy, personalistika, ekonomika", email: "tauchmanova@mspszc.sk" },
  { title: "Vedenie", email: "hos@mspszc.sk" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Ozvite sa nám"
        lead="Sídlo aj zberný dvor sú na Partizánskej ulici 1043/84 v Žarnovici."
      />
      <Container className="space-y-12 py-10 lg:space-y-16 lg:py-16">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
          <a href={`tel:${company.phoneTel}`} className="on-dark group flex flex-col justify-between gap-6 rounded-[22px] bg-asphalt p-6 text-white">
            <Phone aria-hidden className="h-8 w-8 text-gold" strokeWidth={2} />
            <span>
              <span className="block font-bold text-white/75">Zavolajte nám</span>
              <span className="display tabular block text-3xl font-extrabold text-gold group-hover:underline sm:text-4xl">{company.phoneDisplay}</span>
            </span>
          </a>
          <a href={`mailto:${company.email}`} className="group flex flex-col justify-between gap-6 rounded-[22px] bg-white p-6 ring-1 ring-line hover:ring-2 hover:ring-asphalt">
            <Mail aria-hidden className="h-8 w-8 text-brand" strokeWidth={2} />
            <span>
              <span className="block font-bold text-muted">Napíšte e-mail</span>
              <span className="block text-xl font-bold group-hover:text-brand">{company.email}</span>
            </span>
          </a>
          <a href={hqDirectionsHref()} target="_blank" rel="noreferrer" className="group flex flex-col justify-between gap-6 rounded-[22px] bg-white p-6 ring-1 ring-line hover:ring-2 hover:ring-asphalt">
            <MapPin aria-hidden className="h-8 w-8 text-brand" strokeWidth={2} />
            <span>
              <span className="block font-bold text-muted">Navigovať</span>
              <span className="block text-xl font-bold group-hover:text-brand">{company.street}</span>
            </span>
          </a>
        </div>

        <section>
          <h2 className="text-3xl lg:text-4xl">S čím potrebujete pomôcť?</h2>
          <p className="mt-2 text-muted">Vyberte tému a zavolajte priamo človeku, ktorý ju má na starosti.</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {topics.map((topic) => {
              const person = staff.find((item) => item.email === topic.email);
              return (
                <li key={topic.email} className="flex flex-col rounded-[22px] bg-white p-6 ring-1 ring-line">
                  <h3 className="text-2xl">{topic.title}</h3>
                  {person ? (
                    <p className="mt-2">
                      <span className="font-bold">{person.name}</span>
                      <span className="block text-sm text-muted">{person.role}</span>
                    </p>
                  ) : null}
                  <div className="mt-auto flex flex-wrap gap-3 pt-5">
                    {person ? (
                      <a href={`tel:${person.tel}`} className="btn btn-primary">
                        <Phone aria-hidden className="h-5 w-5" strokeWidth={2} />
                        <span className="tabular">{person.phone}</span>
                      </a>
                    ) : null}
                    <a href={`mailto:${topic.email}`} className="btn btn-ghost">
                      <Mail aria-hidden className="h-5 w-5 text-brand" strokeWidth={2} />
                      E-mail
                    </a>
                  </div>
                </li>
              );
            })}
            <li className="flex flex-col rounded-[22px] bg-paper p-6 ring-1 ring-line">
              <h3 className="text-2xl">Verejné obstarávanie</h3>
              <div className="mt-auto pt-5">
                <a href={`mailto:${company.procurementEmail}`} className="btn btn-ghost">
                  <Mail aria-hidden className="h-5 w-5 text-brand" strokeWidth={2} />
                  {company.procurementEmail}
                </a>
              </div>
            </li>
          </ul>
        </section>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <section className="rounded-[22px] bg-white p-6 ring-1 ring-line">
              <h2 className="text-2xl">Úradné hodiny kancelárie</h2>
              <p className="mt-2 font-bold">[DOPLNIŤ: úradné hodiny kancelárie]</p>
            </section>
            <section className="rounded-[22px] bg-white p-6 ring-1 ring-line">
              <h2 className="text-2xl">Zberný dvor</h2>
              <YardStatus className="mt-2 text-sm" />
              <dl className="mt-3">
                {yard.hours.map((row) => (
                  <div key={row.day} className="flex justify-between border-b border-line py-2.5">
                    <dt>{row.day}</dt>
                    <dd className="tabular font-bold">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <BillingDetails />
          </div>
          <section aria-label="Mapa" className="relative min-h-96 overflow-hidden rounded-[22px] ring-1 ring-line">
            <iframe
              title="Mapa sídla a zberného dvora na Partizánskej ulici 1043/84"
              src={hqMapEmbedSrc()}
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          </section>
        </div>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { Download } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Disclosure } from "@/components/Disclosure";
import { FileCards } from "@/components/FileCards";
import { PageHeader } from "@/components/PageHeader";
import { archivedPriceLists, currentPriceList } from "@/lib/documents";
import { sk } from "@/lib/format";

export const metadata: Metadata = {
  title: "Cenník",
  description: "Aktuálny cenník prác a služieb platí od 16. 11. 2026. Najčastejšie ceny a archív starších cenníkov.",
};

const frequent = [
  { title: "Štiepkovanie", price: "50 € s DPH / začatá hodina", note: "Doprava mimo Žarnovice 3,26 € s DPH za 1 km." },
  { title: "Drobný stavebný odpad", price: "0,20 €/kg", note: "Na zbernom dvore, podľa VZN č. 10/2024." },
  { title: "Úprava hrobového miesta", price: "20–50 €", note: "Podľa rozsahu znečistenia. Telefón 0911 320 275." },
  { title: "Dodatočná montáž čipu", price: "2,40 €", note: "Od januára 2024. V roku 2023 bolo čipovanie bezplatné." },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cenník"
        title="Cenník prác a služieb"
        lead="Najčastejšie ceny na jednom mieste. Záväzné sú ceny v aktuálnom cenníku."
      />
      <Container className="space-y-10 py-10 lg:py-16">
        {currentPriceList ? (
          <section className="on-dark flex flex-col gap-6 rounded-[28px] bg-asphalt p-6 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-bold text-gold">Platí od 16. 11. 2026</p>
              <h2 className="mt-1 text-4xl lg:text-5xl">Aktuálny cenník prác a služieb</h2>
            </div>
            <a href={currentPriceList.href} download className="btn btn-yellow shrink-0">
              <Download aria-hidden className="h-5 w-5" strokeWidth={2} />
              Stiahnuť cenník (PDF)
            </a>
          </section>
        ) : null}

        <section>
          <h2 className="text-3xl lg:text-4xl">Najčastejšie ceny</h2>
          <ul className="mt-5 divide-y divide-line overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
            {frequent.map((item) => (
              <li key={item.title} className="grid gap-2 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:p-6">
                <div>
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-1 text-muted">{sk(item.note)}</p>
                </div>
                <p className="display tabular text-3xl font-extrabold text-brand sm:text-right">{item.price}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold text-muted">Záväzné sú ceny v aktuálnom cenníku.</p>
        </section>

        <Disclosure title="Archív cenníkov">
          <FileCards files={archivedPriceLists} />
        </Disclosure>

        <Link href="/objednat-sluzbu" className="btn btn-primary">
          Objednať službu
        </Link>
      </Container>
    </>
  );
}

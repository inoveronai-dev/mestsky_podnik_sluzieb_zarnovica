import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { OrderForm } from "@/components/OrderForm";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Objednať službu",
  description: "Objednávka štiepkovania, úpravy hrobu, dopravy a ďalších služieb Mestského podniku služieb Žarnovica.",
};

export default function OrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Objednávka"
        title="Objednať službu"
        lead="Vyberte službu, napíšte adresu a kontakt. Záväzná cena je v aktuálnom cenníku."
      />
      <Container className="grid gap-6 py-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10 lg:py-16">
        <aside className="on-dark h-fit rounded-[22px] bg-asphalt p-6 text-white lg:sticky lg:top-28">
          <p className="display text-2xl font-bold">Radšej zavoláte?</p>
          <a href={`tel:${company.phoneTel}`} className="mt-5 btn btn-yellow">
            <Phone aria-hidden className="h-5 w-5" strokeWidth={2} />
            {company.phoneDisplay}
          </a>
          <p className="mt-4">
            <a className="font-bold underline decoration-2 underline-offset-4" href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </aside>
        <Suspense fallback={<p>Načítavam formulár…</p>}>
          <OrderForm />
        </Suspense>
      </Container>
    </>
  );
}

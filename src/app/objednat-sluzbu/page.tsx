import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PublicForm } from "@/components/PublicForm";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Objednať službu",
  description: "Objednávka služieb Mestského podniku služieb Žarnovica. Povinný je e-mail, telefón a text objednávky.",
};

export default function OrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Objednávka"
        title="Objednať službu"
        lead="Formulár kopíruje údaje, ktoré podnik zbiera v online objednávke: kontakt, adresu, identifikačné čísla a text objednávky."
      />
      <Container className="grid gap-8 py-10 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="text-sm leading-7 text-muted">
          <p>
            Ak formulár hlási, že odoslanie nie je nastavené, správa sa nikam neposlala. Zavolajte na{" "}
            <a className="font-semibold text-ink" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>{" "}
            alebo napíšte na{" "}
            <a className="font-semibold text-ink" href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
          <p className="mt-3">Ceny sú v zverejnenom cenníku, nie v tomto formulári.</p>
        </aside>
        <PublicForm kind="order" />
      </Container>
    </>
  );
}

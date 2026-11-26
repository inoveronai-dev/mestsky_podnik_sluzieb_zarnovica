import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PublicForm } from "@/components/PublicForm";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nahlásiť podnet",
  description: "Podnet alebo otázka pre Mestský podnik služieb Žarnovica. Povinný je telefón, názov a opis.",
};

export default function ReportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Podnet"
        title="Nahlásiť podnet"
        lead="Napíšte, čo sa má vybaviť. Povinné sú telefónne číslo, názov a opis. Meno a e-mail sú dobrovoľné."
      />
      <Container className="grid gap-8 py-10 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="text-sm leading-7 text-muted">
          <p>
            Tento web podnet nezverejňuje. Ak odoslanie nie je nastavené, uvidíte chybu a nič sa neuloží. Telefonicky nás zastihnete na{" "}
            <a className="font-semibold text-ink" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>.
          </p>
        </aside>
        <PublicForm kind="report" />
      </Container>
    </>
  );
}

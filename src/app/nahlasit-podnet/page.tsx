import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PublicForm } from "@/components/PublicForm";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nahlásiť podnet",
  description: "Nahláste nevyvezenú nádobu, chýbajúci čip, zeleň alebo neodhrnutý chodník. Povinný je telefón a opis.",
};

export default function ReportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Podnet"
        title="Nahlásiť problém"
        lead="Napíšte, čo sa stalo a kde. Ozveme sa na telefón, ak budeme potrebovať doplniť informáciu."
      />
      <Container className="grid gap-6 py-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10 lg:py-16">
        <aside className="on-dark h-fit rounded-[22px] bg-asphalt p-6 text-white lg:sticky lg:top-28">
          <p className="display text-2xl font-bold">Je to súrne?</p>
          <p className="mt-2 text-white/75">Zavolajte, nevybavujeme to len cez formulár.</p>
          <a href={`tel:${company.phoneTel}`} className="mt-5 btn btn-yellow">
            <Phone aria-hidden className="h-5 w-5" strokeWidth={2} />
            {company.phoneDisplay}
          </a>
        </aside>
        <PublicForm kind="report" />
      </Container>
    </>
  );
}

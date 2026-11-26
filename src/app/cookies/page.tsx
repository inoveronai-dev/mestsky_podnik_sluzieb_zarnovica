import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Tento web nepoužíva analytické ani marketingové cookies.",
};

export default function CookiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cookies"
        title="Súbory cookies"
        lead="Tento web nepoužíva analytické ani marketingové cookies a nenastavuje súhlasový banner."
      />
      <Container className="py-10 lg:py-16">
        <p className="measure">
          Stránky sú statické a formulár odošle údaje až po kliknutí na tlačidlo. Nemeriame návštevnosť a nepoužívame reklamu. Ak prehliadač uloží technický údaj potrebný na zobrazenie stránky, ide o nevyhnutný údaj.
        </p>
      </Container>
    </>
  );
}

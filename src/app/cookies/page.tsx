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
        lead="Tento web nepoužíva analytické ani marketingové cookies a nenastavuje súhlasový banner, lebo naň nie je dôvod."
      />
      <Container className="py-10 text-sm leading-7">
        <div className="max-w-3xl space-y-4">
        <p>
          Stránky sú statické a formulár odosiela údaje až po kliknutí na tlačidlo. Nepoužívame meranie návštevnosti ani reklamné nástroje. Ak prehliadač uloží technický údaj potrebný na samotné zobrazenie, ide o nevyhnutný údaj, nie o profilovanie.
        </p>
        <p>
          Pôvodný web mspszc.sk používa vlastné nastavenie cookies vrátane služby reCAPTCHA. To sa tohto webu netýka.
        </p>
        </div>
      </Container>
    </>
  );
}

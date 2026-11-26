import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Prístupnosť",
  description: "Vyhlásenie o prístupnosti webu Mestského podniku služieb Žarnovica.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Prístupnosť"
        title="Vyhlásenie o prístupnosti"
        lead="Toto vyhlásenie sa týka tohto webu. Bolo pripravené 20. 11. 2026 samohodnotením."
      />
      <Container className="py-10 lg:py-16">
        <div className="measure space-y-4">
          <p>
            Stránky sú v slovenčine, s nadpismi v poradí, textovými odkazmi, popismi obrázkov a ovládaním z klávesnice. Formuláre majú viditeľné popisy a chyby sú naviazané na polia.
          </p>
          <p>
            Súlad je čiastočný. Časť starších PDF nemusí mať textovú vrstvu ani správnu štruktúru. Ich obsah na požiadanie sprostredkuje podnik.
          </p>
          <p>
            Spätnú väzbu posielajte na <a className="font-bold" href={`mailto:${company.email}`}>{company.email}</a> alebo telefonicky na{" "}
            <a className="font-bold" href={`tel:${company.phoneTel}`}>{company.phoneDisplay}</a>.
            Ak odpoveď nebude uspokojivá, môžete sa obrátiť na Ministerstvo investícií, regionálneho rozvoja a informatizácie Slovenskej republiky.
          </p>
        </div>
      </Container>
    </>
  );
}

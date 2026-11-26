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
      <Container className="py-10 text-sm leading-7">
        <div className="max-w-3xl space-y-4">
        <p>
          Stránky sú v slovenčine, s nadpismi v poradí, textovými odkazmi, popismi obrázkov a ovládaním z klávesnice. Formuláre majú viditeľné popisy a chyby sú naviazané na polia.
        </p>
        <p>
          Súlad je čiastočný. Časť dokumentov sú staršie PDF a tabuľky prevzaté z mspszc.sk. Nemusia mať textovú vrstvu ani správnu štruktúru. Ich obsah na požiadanie sprostredkuje podnik.
        </p>
        <p>
          Spätnú väzbu k obsahu posielajte na <a className="font-semibold" href={`mailto:${company.email}`}>{company.email}</a> alebo telefonicky na {company.phoneDisplay}. Ak odpoveď nebude uspokojivá, môžete sa obrátiť na Ministerstvo investícií, regionálneho rozvoja a informatizácie Slovenskej republiky.
        </p>
        </div>
      </Container>
    </>
  );
}

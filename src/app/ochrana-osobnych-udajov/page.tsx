import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FileTable } from "@/components/FileTable";
import { PageHeader } from "@/components/PageHeader";
import { gdprFiles } from "@/lib/files";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ochrana osobných údajov",
  description: "Ako tento web spracúva údaje z formulárov a kde sú informačné povinnosti podniku.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ochrana údajov"
        title="Ochrana osobných údajov"
        lead={`${company.legalName}, ${company.street}, ${company.postalCode} ${company.city}, IČO ${company.ico}, je prevádzkovateľom.` }
      />
      <Container className="space-y-6 py-10 text-sm leading-7">
        <div className="max-w-3xl space-y-6">
        <p>
          Údaje z formulára objednávky a podnetu spracúvame len na vybavenie vašej správy. Odošlú sa e-mailom iba vtedy, keď je doručenie nakonfigurované a prijímateľ nie je schránka na doméne mspszc.sk. Ak odoslanie zlyhá alebo nie je nastavené, údaje neukladáme.
        </p>
        <p>
          Vo formulári žiadame rozsah, ktorý podnik zbiera aj na pôvodnom webe: pri objednávke e-mail, telefón a text, voliteľne meno, adresu a identifikačné čísla; pri podnete telefón, názov a opis, voliteľne meno, e-mail a obrázky. Súhlas potvrdzujete zaškrtnutím.
        </p>
        <p>
          Kontakt na obsah: <a className="font-semibold" href={`mailto:${company.email}`}>{company.email}</a>. Informačné povinnosti uverejnené podnikom:
        </p>
        </div>
        <FileTable files={gdprFiles} caption="Informačné povinnosti" />
      </Container>
    </>
  );
}

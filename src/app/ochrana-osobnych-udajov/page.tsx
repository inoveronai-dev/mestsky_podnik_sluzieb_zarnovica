import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FileCards } from "@/components/FileCards";
import { PageHeader } from "@/components/PageHeader";
import { gdprFiles } from "@/lib/files";
import { sk } from "@/lib/format";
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
        lead={`${company.legalName}, ${company.street}, ${company.postalCode} ${company.city}, IČO ${company.ico}, je prevádzkovateľom.`}
      />
      <Container className="space-y-6 py-10 text-base lg:py-16">
        <div className="measure space-y-4">
          <p>{sk("Údaje z formulára objednávky a podnetu používame len na vybavenie vašej správy. Ak sa správu nepodarí odoslať, neukladáme ju.")}</p>
          <p>{sk("Pri objednávke žiadame meno, e-mail, telefón, službu a text. Adresu a pri firme aj IČO, DIČ a IČ DPH vypĺňate, ak ich chcete uviesť. Pri podnete žiadame kategóriu, miesto, stručný názov, opis a telefón. Meno, e-mail a fotky sú dobrovoľné. Súhlas potvrdzujete zaškrtnutím.")}</p>
          <p>
            Kontakt: <a className="font-bold" href={`mailto:${company.email}`}>{company.email}</a>
          </p>
        </div>
        <FileCards files={gdprFiles} />
      </Container>
    </>
  );
}

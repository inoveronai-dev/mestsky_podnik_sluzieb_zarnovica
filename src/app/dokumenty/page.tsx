import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { DocumentBrowser } from "@/components/DocumentBrowser";
import { PageHeader } from "@/components/PageHeader";
import { archiveCompanyFiles, byDateDesc, directiveFiles, residentFiles } from "@/lib/documents";
import { gdprFiles } from "@/lib/files";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dokumenty",
  description: "Operačný plán zimnej údržby, poriadky, smernice a informačné povinnosti podniku.",
};

export default function DocumentsPage() {
  const groups = [
    { title: "Pre obyvateľov", files: byDateDesc(residentFiles) },
    { title: "Interné smernice", files: directiveFiles },
    { title: "Ochrana osobných údajov", files: gdprFiles },
    { title: "Archív", files: archiveCompanyFiles },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Dokumenty"
        title="Dokumenty"
        lead="Poriadky, operačný plán zimnej údržby, ochrana osobných údajov a archív."
      />
      <Container className="space-y-8 py-10 lg:py-16">
        <a href="/cennik" className="on-dark group flex items-center justify-between gap-4 rounded-[22px] bg-asphalt p-6 text-white">
          <span>
            <span className="display block text-2xl font-bold">Hľadáte cenník?</span>
            <span className="mt-1 block text-white/75">Aktuálny cenník aj staršie súbory sú na stránke Cenník.</span>
          </span>
          <span className="btn btn-yellow shrink-0">Otvoriť cenník</span>
        </a>
        <DocumentBrowser groups={groups} />
        <section className="rounded-[22px] bg-white p-6 ring-1 ring-line sm:p-8">
          <h2 className="text-3xl">Zmluvy a faktúry</h2>
          <p className="measure mt-2 text-muted">
            Zmluvy, objednávky a faktúry od júla 2014 sú na zmluvy.egov.sk. Staršie dokumenty z rokov 2011 až jún 2014 sú v archíve podniku.
          </p>
          <a
            href="https://zmluvy.egov.sk/egov/contracts/orderBy:datum/direction:desc/place:299"
            target="_blank"
            rel="noreferrer"
            className="mt-4 btn btn-primary"
          >
            Otvoriť zmluvy.egov.sk
          </a>
          <p className="mt-4">
            Verejné obstarávanie: <a className="font-bold" href={`mailto:${company.procurementEmail}`}>{company.procurementEmail}</a>
          </p>
        </section>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { FileTable } from "@/components/FileTable";
import { PageHeader } from "@/components/PageHeader";
import { companyFiles, gdprFiles, priceFiles } from "@/lib/files";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dokumenty",
  description:
    "Operačné plány zimnej údržby, smernice, trhový a prevádzkový poriadok, cenníky a informačné povinnosti podniku.",
};

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dokumenty"
        title="Základné dokumenty"
        lead="Súbory pre obyvateľov a záujemcov o služby. Aktuálny operačný plán a dva najnovšie cenníky sú uložené priamo na tomto webe. Ostatné otvárajú originál na mspszc.sk."
      />
      <Container className="space-y-10 py-10">
        <section>
          <h2 className="text-2xl font-extrabold">Dokumenty podniku</h2>
          <div className="mt-4">
            <FileTable files={companyFiles} caption="Dokumenty podniku" />
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold">Cenníky</h2>
          <div className="mt-4">
            <FileTable files={priceFiles} caption="Cenníky" />
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-extrabold">Ochrana osobných údajov</h2>
          <div className="mt-4">
            <FileTable files={gdprFiles} caption="Informačné povinnosti" />
          </div>
        </section>
        <section className="rounded-3xl border border-line bg-white p-5 text-sm leading-7 text-muted">
          <h2 className="text-xl font-extrabold text-ink">Zmluvy a archív</h2>
          <p className="mt-2 max-w-3xl">
            Zmluvy, objednávky a faktúry od júla 2014 sú na{" "}
            <a className="font-semibold text-ink" href="https://zmluvy.egov.sk/egov/contracts/orderBy:datum/direction:desc/place:299">
              zmluvy.egov.sk
            </a>
            . Staršie dokumenty z rokov 2011 až jún 2014 sú v archíve na pôvodnom webe. Verejné obstarávanie:{" "}
            <a className="font-semibold text-ink" href={`mailto:${company.procurementEmail}`}>{company.procurementEmail}</a>.
          </p>
        </section>
      </Container>
    </>
  );
}

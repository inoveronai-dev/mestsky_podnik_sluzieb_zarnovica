import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { FileTable } from "@/components/FileTable";
import { PageHeader } from "@/components/PageHeader";
import { priceFiles } from "@/lib/files";

export const metadata: Metadata = {
  title: "Cenník",
  description:
    "Cenník prác a služieb Mestského podniku služieb Žarnovica. Aktuálny súbor je platný od 16. 11. 2026.",
};

const announced = [
  {
    title: "Drobný stavebný odpad na zbernom dvore",
    price: "0,20 € / kg",
    note: "Podľa VZN č. 10/2024, uverejnené v ozname o otváracej dobe zberného dvora.",
    href: "/oznamy/otvaracia-doba-zberneho-dvora",
  },
  {
    title: "Štiepkovanie",
    price: "50 € s DPH / začatá hodina",
    note: "Doprava mimo Žarnovice 3,26 € s DPH za 1 km. Oznam z 23. 10. 2025.",
    href: "/oznamy/praca-stiepkovacom",
  },
  {
    title: "Úprava hrobového miesta",
    price: "od 20 € do 50 €",
    note: "Podľa rozsahu znečistenia. Oznam z 30. 9. 2025, telefón 0911 320 275.",
    href: "/oznamy/starostlivost-o-hroby",
  },
  {
    title: "Dodatočná montáž čipu",
    price: "2,40 €",
    note: "Od januára 2024 podľa oznamu z 5. 3. 2024. Bezplatné čipovanie prebehlo v roku 2023.",
    href: "/oznamy/zmeny-pri-zbere",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cenník"
        title="Cenník prác a služieb"
        lead="Rozhodujúci je zverejnený cenník. Najnovší súbor je platný od 16. 11. 2026. Sumy nižšie sú len tie, ktoré podnik osobitne uviedol v oznamoch. Ak sa líšia od cenníka, platí cenník."
      />
      <Container className="space-y-10 py-10">
        <FileTable files={priceFiles} caption="Cenníky prác a služieb" />
        <section>
          <h2 className="text-2xl font-extrabold">Sumy z oznamov</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {announced.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-white p-5">
                <h3 className="font-extrabold">{item.title}</h3>
                <p className="mt-2 text-2xl font-extrabold text-brand">{item.price}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{item.note}</p>
                <Link href={item.href} className="mt-3 inline-flex text-sm font-bold text-brand">Zdrojový oznam</Link>
              </article>
            ))}
          </div>
        </section>
        <Link href="/objednat-sluzbu" className="inline-flex rounded-[9px] bg-brand px-5 py-3 text-sm font-bold text-white">
          Objednať službu
        </Link>
      </Container>
    </>
  );
}

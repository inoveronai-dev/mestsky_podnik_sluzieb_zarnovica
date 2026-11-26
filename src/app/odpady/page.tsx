import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { FileTable } from "@/components/FileTable";
import { PageHeader } from "@/components/PageHeader";
import { wasteFiles } from "@/lib/files";

export const metadata: Metadata = {
  title: "Odvoz odpadu",
  description:
    "Zvozový kalendár Žarnovice na rok 2026, triedenie odpadu, čipovanie nádob a zverejňované údaje o odpadoch.",
};

const sorting = [
  {
    title: "Papier, modrá nádoba",
    yes: "Noviny, časopisy, letáky, obálky, listy, stlačené krabice, kartóny, papierové obaly a obaly so symbolom PAP.",
    no: "Mokrý, mastný a znečistený papier, voskovaný papier, papierové vreckovky, kuchynské utierky, väzbové obaly kníh, obaly od vajec, rolky od toaletného papiera, jednorazové plienky a termopapier.",
  },
  {
    title: "Plasty, žltá nádoba",
    yes: "Stlačené PET fľaše, plastové obaly od jedla, čistiacich prostriedkov, šampónov a sprchových gélov, tašky, mikroténové vrecká, fólie a obaly so symbolmi PET, HDPE, LDPE, PP a PS.",
    no: "Mastné obaly so zvyškami potravín, obaly z chemických a nebezpečných látok, linoleum, žuvačky, guma, PVC, molitan, znečistený polystyrén z jedla a plexisklo.",
  },
  {
    title: "Sklo, zelená nádoba",
    yes: "Sklenené fľaše, poháre, črepy a sklenené obaly so symbolom GL.",
    no: "Porcelán, keramika, tabuľové sklo, zrkadlá, plexisklo, žiarovky, žiarivky, autosklo, drôtosklo a borosilikátové sklo.",
  },
  {
    title: "Kovy, červená nádoba",
    yes: "Nápojové plechovky, konzervy, viečka od jogurtov, čistý alobal, viečka zaváracích pohárov a obaly so symbolmi FE a ALU.",
    no: "Kovové obaly od farieb, lepidiel, chemikálií a zubných pást. Väčšie kovové kusy patria na zberný dvor.",
  },
  {
    title: "Bioodpad, hnedá nádoba",
    yes: "Kvety, štiepky, piliny, tráva, malé konáre, lístie, burina, slama, popol, odpad z ovocia a zeleniny, zvyšky kávy a čaju, škrupiny z vajec a orechov.",
    no: "Živočíšny odpad, mliečne a mäsové výrobky, lesklý a pergamenový papier, tetrapaky, varená zelenina a ovocie, ohorky, vrecká z vysávača, vlasy, lieky a výkaly zvierat.",
  },
];

export default function WastePage() {
  const calendar = wasteFiles.find((file) => file.href.startsWith("/dokumenty/zvozovy"));
  return (
    <>
      <PageHeader
        eyebrow="Odpady"
        title="Odvoz a triedenie odpadu"
        lead="Zber, odvoz a separácia komunálneho odpadu pre Žarnovicu a okolité obce. Od 1. 4. 2024 sa vysýpajú len začipované nádoby na zmesový komunálny odpad."
      />
      <Container className="space-y-12 py-10">
        <section className="grid items-center gap-6 lg:grid-cols-2">
          <Image src="/images/sluzba-zvoz.jpg" alt="Zberové vozidlo MAN Mestského podniku služieb Žarnovica" width={800} height={500} className="aspect-[16/10] w-full rounded-xl object-cover" />
          <div className="space-y-3 text-sm leading-7 text-muted">
            <p>
              Mesto Žarnovica vysúťažilo zber komunálneho odpadu, odpadu s obsahom nebezpečných látok, elektroodpadu a kuchynského odpadu na roky 2026 a 2027. V oboch častiach zákazky, do ktorých sa podnik prihlásil, bol úspešný.
            </p>
            <p>
              Nádoba sa nevyklopí, ak nie je v deň zvozu vyložená do 6:00, je uzamknutá, preťažená, poškodená, bez čipu, obsahuje popol, biologicky rozložiteľný odpad alebo zamrznutý obsah, prípadne k nej nie je prístup do 10 metrov.
            </p>
            <Link href="/oznamy/dovody-nevysypania" className="inline-flex font-bold text-brand">Dôvody nevysypania</Link>
          </div>
        </section>

        <section id="kalendar" className="scroll-mt-24">
          <h2 className="text-2xl font-extrabold">Zvozový kalendár 2026</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            Kalendár zvozu pre mesto Žarnovica je zverejnený ako jednokartový súbor. Staršie harmonogramy a štvrťročné údaje podľa vyhlášky č. 373/2015 Z. z. sú v tabuľke nižšie.
          </p>
          {calendar ? (
            <a href={calendar.href} download className="mt-4 inline-flex rounded-[9px] bg-brand px-5 py-3 text-sm font-bold text-white">
              Stiahnuť kalendár 2026 (PDF)
            </a>
          ) : null}
        </section>

        <section id="triedenie" className="scroll-mt-24">
          <h2 className="text-2xl font-extrabold">Ako správne triediť</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            Pravidlá sú z plagátu, ktorý podnik zverejňuje na svojej stránke. Olej z varenia patrí v nádobe na čerpaciu stanicu Slovnaft, batérie na zberné miesta v predajniach a nepoužité lieky do lekárne.
          </p>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {sorting.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-white p-5">
                <h3 className="text-lg font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6"><span className="font-bold text-brand">Patrí sem. </span>{item.yes}</p>
                <p className="mt-2 text-sm leading-6 text-muted"><span className="font-bold text-ink">Nepatrí sem. </span>{item.no}</p>
              </article>
            ))}
          </div>
          <Image
            src="/images/triedenie.jpg"
            alt="Plagát ako správne triediť papier, plasty, sklo, kovy, bioodpad, olej, batérie a lieky"
            width={1400}
            height={1980}
            className="mt-6 h-auto w-full max-w-3xl rounded-3xl border border-line bg-white"
          />
        </section>

        <section id="cipovanie" className="scroll-mt-24 rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-2xl font-extrabold">Čipovanie nádob</h2>
          <div className="mt-3 space-y-3 text-sm leading-7 text-muted">
            <p>
              V roku 2023 prebehlo bezplatné čipovanie nádob na zmesový komunálny odpad. Od januára 2024 je montáž čipu podľa oznamu spoplatnená sumou 2,40 €. Nahlásenie chýbajúceho čipu: 045/681 21 54 alebo 0911 191 204.
            </p>
            <p>
              Podľa oznamu z 5. 3. 2024 sa nová nádoba dala kúpiť spolu s čipom na Partizánskej ulici 1043/84 v pracovných dňoch od 6:00 do 14:00. Ide o údaj z toho oznamu, nie o samostatne overené úradné hodiny kancelárie.
            </p>
          </div>
          <Link href="/oznamy/zmeny-pri-zbere" className="mt-4 inline-flex font-bold text-brand">Celý oznam</Link>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold">Zverejňované údaje a staršie kalendáre</h2>
          <div className="mt-4">
            <FileTable files={wasteFiles} caption="Súbory o odpadoch" />
          </div>
        </section>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { AlarmClock, CalendarDays, Cpu, Download, Flame, Leaf, Lock, Ruler, Scale, Smartphone, Snowflake, Trash2, Unplug } from "lucide-react";
import Link from "next/link";
import { BinIcon } from "@/components/BinIcon";
import { Container } from "@/components/Container";
import { Disclosure } from "@/components/Disclosure";
import { FileCards } from "@/components/FileCards";
import { PageHeader } from "@/components/PageHeader";
import { Poster } from "@/components/Poster";
import { WasteSearch } from "@/components/WasteSearch";
import { currentCalendar, disclosureFiles, groupByYear, olderCalendars } from "@/lib/documents";
import { sk } from "@/lib/format";
import { otherWaste, sortingBins } from "@/lib/sorting";

export const metadata: Metadata = {
  title: "Odvoz odpadu",
  description: "Zvozový kalendár Žarnovice 2026, triedenie odpadu a čipovanie nádob.",
};

const reasons = [
  { icon: AlarmClock, title: "Nádobu vyložte do 6:00", text: "V deň zvozu ju nenechávajte uzamknutú." },
  { icon: Scale, title: "Nie preťažená ani utlačená", text: "Silne utlačený, ťažký alebo nevhodný odpad sa nedá vysypať." },
  { icon: Trash2, title: "Nádoba musí byť v poriadku", text: "Nevysypeme pokazenú nádobu: odhnité dno, pokazený poklop alebo zhrdzavené kolieska." },
  { icon: Unplug, title: "K nádobe musí byť prístup", text: "Prekážkou je zaparkované vozidlo, rozkopávka alebo neodhrnutý sneh." },
  { icon: Ruler, title: "Najviac 10 m od vozidla", text: "Nádoba vzdialená od zberného vozidla viac ako 10 m sa nevyklopí." },
  { icon: Flame, title: "Bez horúceho popola", text: "V nádobe nesmie byť horúci alebo tlejúci popol." },
  { icon: Snowflake, title: "Nie zamrznutá", text: "Zamrznutý odpad sa nedá vysypať." },
  { icon: Leaf, title: "Bioodpad do hnedej nádoby", text: "V nádobe na zmesový odpad nesmie byť biologicky rozložiteľný odpad." },
  { icon: Cpu, title: "Nádoba musí mať čip", text: "Od 1. 4. 2024 sa vysýpajú len začipované nádoby na zmesový komunálny odpad." },
  { icon: Lock, title: "Vrecia pri nádobe neberieme", text: "Neberú sa ani vrecia s odpadom uložené pri nádobách." },
];

export default function WastePage() {
  const years = groupByYear(disclosureFiles);

  return (
    <>
      <PageHeader
        eyebrow="Odpady"
        title="Odvoz a triedenie odpadu"
        lead="Od 1. 4. 2024 sa vysýpajú len začipované nádoby na zmesový komunálny odpad. Vrecia pri nádobách sa neberú."
      />
      <Container className="space-y-14 py-10 lg:space-y-20 lg:py-16">
        <section id="kalendar" className="on-dark scroll-mt-28 grid gap-6 overflow-hidden rounded-[28px] bg-asphalt p-6 text-white sm:p-10 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gold text-asphalt">
            <CalendarDays aria-hidden className="h-10 w-10" strokeWidth={2} />
          </span>
          <div>
            <h2 className="text-4xl lg:text-5xl">Zvozový kalendár 2026</h2>
            <p className="measure mt-3 text-white/80">{sk("Termíny zvozu pre mesto Žarnovica sú v jednom PDF. V mobile ich viete sledovať aj v aplikácii Odpady v mobile.")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {currentCalendar ? (
                <a href={currentCalendar.href} download className="btn btn-yellow">
                  <Download aria-hidden className="h-5 w-5" strokeWidth={2} />
                  Stiahnuť kalendár (PDF)
                </a>
              ) : null}
              <a href="https://odvoz-odpadu.eu/" target="_blank" rel="noreferrer" className="btn border-2 border-white/25 text-white hover:border-white">
                <Smartphone aria-hidden className="h-5 w-5" strokeWidth={2} />
                Odpady v mobile
              </a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl lg:text-4xl">Kedy sa nádoba nevyklopí</h2>
          <p className="measure mt-3 text-muted">Pri nádobe vám vtedy necháme písomné oznámenie o dôvode.</p>
          <ul className="mt-6 grid overflow-hidden rounded-[22px] bg-white ring-1 ring-line sm:grid-cols-2">
            {reasons.map((item) => (
              <li key={item.title} className="flex gap-4 border-b border-line p-5 sm:[&:nth-child(odd)]:border-r">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-brand">
                  <item.icon aria-hidden className="h-6 w-6" strokeWidth={2} />
                </span>
                <span>
                  <span className="block text-lg font-bold">{item.title}</span>
                  <span className="mt-1 block text-muted">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/oznamy/dovody-nevysypania" className="link mt-5 inline-block">
            Celý oznam o dôvodoch
          </Link>
        </section>

        <section id="triedenie" className="scroll-mt-28">
          <h2 className="text-3xl lg:text-4xl">Ako triediť</h2>
          <div className="mt-5">
            <WasteSearch />
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {sortingBins.map((bin) => (
              <article key={bin.id} className="overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
                <h3 className="flex items-center gap-3 px-5 py-4 text-2xl" style={{ background: bin.color, color: bin.ink }}>
                  <BinIcon className="h-7 w-7 opacity-90" />
                  {bin.title}
                </h3>
                <div className="grid gap-5 p-5 sm:grid-cols-2">
                  <div>
                    <p className="font-bold text-open">Patrí sem</p>
                    <ul className="mt-2 space-y-1 text-sm">
                      {bin.yes.map((item) => <li key={item}>✓ {item}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-closed">Nepatrí sem</p>
                    <ul className="mt-2 space-y-1 text-sm">
                      {bin.no.map((item) => <li key={item}>✗ {item}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
            <article className="overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
              <h3 className="bg-asphalt px-5 py-4 text-2xl text-white">Ostatné</h3>
              <ul className="space-y-4 p-5">
                {otherWaste.map((item) => (
                  <li key={item.title}>
                    <p className="font-extrabold">{item.title}</p>
                    <p className="text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <div className="mt-6">
            <Poster />
          </div>
        </section>

        <section id="cipovanie" className="scroll-mt-28 rounded-[28px] bg-white p-6 ring-1 ring-line sm:p-10">
          <h2 className="text-3xl lg:text-4xl">Čipovanie a nádoby</h2>
          <p className="measure mt-3">
            V roku 2023 bolo čipovanie nádob na zmesový komunálny odpad bezplatné. Od januára 2024 stojí dodatočná montáž čipu <strong>2,40 €</strong>.
          </p>
          <p className="measure mt-3">
            Chýbajúci čip nahláste na{" "}
            <a className="font-bold" href="tel:+421456812154">045/681 21 54</a>
            {" "}alebo{" "}
            <a className="font-bold" href="tel:+421911191204">0911 191 204</a>.
          </p>
          <p className="measure mt-3 text-muted">
            {sk("Novú nádobu spolu s čipom bolo možné kúpiť na Partizánskej ulici 1043/84 v pracovných dňoch od 6:00 do 14:00. Každú ďalšiu nádobu treba dať začipovať.")}
          </p>
          <p className="mt-3">
            <Link href="/oznamy/zmeny-pri-zbere" className="link">Celý oznam o zmenách zberu</Link>
          </p>
        </section>

        <section>
          <h2 className="text-3xl lg:text-4xl">Súbory o odpadoch</h2>
          <p className="mt-3 font-bold">Aktuálny kalendár je hore. Tu sú staršie kalendáre a zverejňované údaje.</p>
          <div className="mt-4 space-y-3">
            <Disclosure title="Staršie kalendáre">
              <FileCards files={olderCalendars} />
            </Disclosure>
            {years.map(([year, files]) => (
              <Disclosure key={year} title={`Zverejňované údaje ${year}`}>
                <FileCards files={files} />
              </Disclosure>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}

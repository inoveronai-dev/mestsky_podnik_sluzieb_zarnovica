import type { Metadata } from "next";
import { Battery, BrickWall, Leaf, MapPin, Phone, Ruler, Sofa, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { YardStatus } from "@/components/YardStatus";
import { YardTimetable } from "@/components/YardTimetable";
import { sk } from "@/lib/format";
import { company, hqDirectionsHref, yard } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zberný dvor",
  description: "Zberný dvor na Partizánskej ulici 1043/84 je otvorený v stredu od 6:00 do 16:30 a v sobotu od 8:00 do 12:00.",
};

const collected = [
  { icon: Sofa, title: "Objemný odpad", code: "20 03 07", text: "Veci, ktoré sa nezmestia do bežnej nádoby." },
  { icon: BrickWall, title: "Drobný stavebný odpad", code: "20 03 08", text: "0,20 € za kilogram podľa VZN č. 10/2024.", price: true },
  { icon: Battery, title: "Nebezpečné zložky z domácností", text: "Oddelene zbierané zložky komunálneho odpadu s obsahom nebezpečných látok." },
  { icon: Zap, title: "Elektroodpad", text: "Vyradené elektrospotrebiče." },
  { icon: Leaf, title: "Záhradný biologický odpad", code: "20 02 01", text: "Konáre, lístie a tráva." },
];

export default function YardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Zberný dvor"
        title="Kam s odpadom, ktorý nepatrí do nádoby"
        lead="Zberný dvor je pre poplatníkov na území mesta Žarnovica."
      />
      <Container className="space-y-12 py-10 lg:space-y-16 lg:py-16">
        <section aria-label="Otváracie hodiny" className="on-dark grid gap-8 rounded-[28px] bg-asphalt px-5 py-7 text-white sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div className="min-w-0">
            <YardStatus className="text-lg" tone="dark" />
            <p className="mt-4 flex items-start gap-2 text-lg">
              <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={2} />
              {yard.place}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={hqDirectionsHref()} target="_blank" rel="noreferrer" className="btn btn-yellow">
                Navigovať
              </a>
              <a href={`tel:${company.phoneTel}`} className="btn border-2 border-white/25 text-white hover:border-white">
                <Phone aria-hidden className="h-5 w-5" strokeWidth={2} />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
          <YardTimetable className="self-center" />
        </section>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <section>
            <h2 className="text-3xl lg:text-4xl">Čo sa zbiera</h2>
            <ul className="mt-5 divide-y divide-line overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
              {collected.map((item) => (
                <li key={item.title} className="flex gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-brand">
                    <item.icon aria-hidden className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <span className="text-lg font-bold">{item.title}</span>
                      {"code" in item && item.code ? <span className="tabular text-sm text-muted">kód {item.code}</span> : null}
                    </span>
                    <span className={`mt-1 block ${"price" in item ? "text-lg font-bold text-brand" : "text-muted"}`}>{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-3xl lg:text-4xl">Ako pripraviť zelený odpad</h2>
            <ul className="mt-5 space-y-3">
              <li className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                <Ruler aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-bin-glass" strokeWidth={2} />
                <span>{sk("Konáre prineste upravené a zviazané na dĺžku 1,5 až 2 metre.")}</span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                <Leaf aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-bin-glass" strokeWidth={2} />
                <span>Trávu a lístie prineste vo vreciach.</span>
              </li>
            </ul>
            <p className="mt-5">
              <Link href="/oznamy/otvaracia-doba-zberneho-dvora" className="link">Oznam o otváracej dobe</Link>
            </p>
            <Image
              src="/images/zberny-dvor.jpg"
              alt="Kontajner naplnený objemným odpadom"
              width={1138}
              height={640}
              sizes="(min-width: 1024px) 460px, 100vw"
              className="mt-8 aspect-[16/10] w-full rounded-[22px] object-cover"
            />
          </section>
        </div>
      </Container>
    </>
  );
}

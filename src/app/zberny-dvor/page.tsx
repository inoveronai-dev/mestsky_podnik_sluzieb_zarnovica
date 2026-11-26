import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { company, yard } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zberný dvor",
  description:
    "Zberný dvor na Partizánskej ulici 1043/84 je od 1. 1. 2025 otvorený v stredu od 6:00 do 16:30 a v sobotu od 8:00 do 12:00.",
};

export default function YardPage() {
  return (
    <>
      <PageHeader
        eyebrow="Zberný dvor"
        title="Kam s odpadom, ktorý nepatrí do nádoby"
        lead="Zberný dvor slúži poplatníkom na území mesta Žarnovica. Berie sa objemný odpad, drobný stavebný odpad, nebezpečné zložky, elektroodpad a záhradný biologický odpad."
      />
      <Container className="grid gap-8 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="rounded-3xl border border-line bg-white p-5">
            <h2 className="text-xl font-extrabold">Otváracia doba od {yard.since}</h2>
            <p className="mt-2 text-sm text-muted">{yard.place}</p>
            <ul className="mt-4 divide-y divide-line">
              {yard.hours.map((row) => (
                <li key={row.day} className="flex justify-between py-3 text-sm">
                  <span>{row.day}</span>
                  <span className="font-bold">{row.hours}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-xl font-extrabold">Čo sa zbiera</h2>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
              {yard.waste.map((item) => (
                <li key={item} className="rounded-2xl border border-line bg-white px-4 py-3">{item}</li>
              ))}
            </ul>
          </section>
          <section className="text-sm leading-7 text-muted">
            <h2 className="text-xl font-extrabold text-ink">Ako pripraviť zelený odpad</h2>
            <p className="mt-3">
              Konáre prineste upravené a zviazané na dĺžku 1,5 až 2 metre. Trávu a lístie prineste vo vreciach. Podmienky zverejnil podnik v ozname k 1. 8. 2023 a druhy odpadu potvrdil oznamom k 1. 1. 2025.
            </p>
            <p className="mt-3">
              Dňa 5. 8. 2026 bol dvor pre vysoké teploty otvorený len do 15:00. Išlo o jednorazovú zmenu, nie o trvalú úpravu hodín.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/oznamy/otvaracia-doba-zberneho-dvora" className="font-bold text-brand">Oznam o otváracej dobe</Link>
              <a href={`tel:${company.phoneTel}`} className="font-bold text-ink">{company.phoneDisplay}</a>
            </div>
          </section>
        </div>
        <Image
          src="/images/zberny-dvor.jpg"
          alt="Žltý kontajner naplnený objemným odpadom"
          width={1138}
          height={640}
          className="h-fit rounded-3xl object-cover"
        />
      </Container>
    </>
  );
}

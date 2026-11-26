import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { activities, company, registers } from "@/lib/site";

export const metadata: Metadata = {
  title: "Služby",
  description:
    "Zber odpadu, údržba zelene, zimná údržba komunikácií, pohrebiská, doprava a ďalšie služby Mestského podniku služieb Žarnovica.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Služby"
        title="Čo pre mesto a obyvateľov robíme"
        lead="Hlavnou činnosťou je zber, odvoz a separácia komunálnych odpadov pre mesto Žarnovica a okolité obce. Popri tom sa staráme o zeleň, zimné komunikácie, pohrebiská a ďalší majetok mesta."
      />
      <Container className="space-y-10 py-10">
        <div className="grid gap-5 lg:grid-cols-3">
          <article id="odpad" className="scroll-mt-24 rounded-3xl border border-line bg-white p-5">
            <h2 className="text-xl font-extrabold">Odpadové hospodárstvo</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Zabezpečujeme zber, odvoz a separáciu komunálneho odpadu. V rokoch 2026 a 2027 vozíme komunálny odpad aj odpad s obsahom nebezpečných látok a elektroodpad pre mesto Žarnovica.
            </p>
            <Link href="/odpady" className="mt-4 inline-flex font-bold text-brand">Odvoz a triedenie</Link>
          </article>
          <article id="udrzba-zelene" className="scroll-mt-24 rounded-3xl border border-line bg-white p-5">
            <h2 className="text-xl font-extrabold">Údržba zelene</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              V letnom období zabezpečujeme údržbu verejnej zelene pre mesto aj mestské časti. Ponúkame aj práce mobilným štiepkovačom v Žarnovici a okolí.
            </p>
            <Link href="/oznamy/praca-stiepkovacom" className="mt-4 inline-flex font-bold text-brand">Štiepkovanie</Link>
          </article>
          <article id="zimna-udrzba" className="scroll-mt-24 rounded-3xl border border-line bg-white p-5">
            <h2 className="text-xl font-extrabold">Zimná údržba</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              V zimnom období zabezpečujeme zimnú údržbu miestnych komunikácií a chodníkov na území mesta. Platí operačný plán na sezónu 2026/2027.
            </p>
            <Link href="/oznamy/operacny-plan-zimnej-udrzby-2026-2027" className="mt-4 inline-flex font-bold text-brand">Operačný plán</Link>
          </article>
        </div>

        <section id="doprava" className="scroll-mt-24 grid items-center gap-6 rounded-3xl border border-line bg-white p-5 lg:grid-cols-2">
          <Image src="/images/sluzba-technika.jpg" alt="Štiepkovač Laski a žlté nákladné vozidlo na dvore podniku" width={1138} height={640} className="rounded-2xl object-cover" />
          <div>
            <h2 className="text-2xl font-extrabold">Doprava, technika a ďalšia správa</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Podnik vykonáva vnútroštátnu nákladnú cestnú dopravu a prenajíma hnuteľné veci. Pre mesto zabezpečuje správu pohrebísk v Žarnovici a Revištskom Podzámčí, opravy verejného osvetlenia a mestského rozhlasu, prevádzkuje mestské trhovisko, prenajíma a spravuje budovu Centra integrovanej zdravotnej starostlivosti a nehnuteľný majetok na výrobu tepla a teplej úžitkovej vody. Spravuje aj mestský športový areál.
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Vo voľných kapacitách poskytuje služby obyvateľom a podnikateľom podľa zverejneného cenníka.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/cennik" className="rounded-[9px] bg-brand px-4 py-2 text-sm font-bold text-white">Cenník</Link>
              <Link href="/objednat-sluzbu" className="rounded-[9px] border border-line px-4 py-2 text-sm font-bold">Objednať službu</Link>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold">História</h2>
          <div className="mt-4 max-w-3xl space-y-3 text-sm leading-7 text-muted">
            <p>
              Mestský podnik služieb začal písať svoju históriu 1. 7. 1971, keď vznikli Technické služby mesta Žarnovica. Ich úlohou bola starostlivosť o čistotu a hygienu, verejné osvetlenie a údržba verejných priestranstiev a zelene.
            </p>
            <p>
              Technické služby boli k 1. 1. 1994 zrušené a vznikol Mestský podnik služieb Žarnovica ako príspevková organizácia mesta. K 1. 1. 1995 mestské zastupiteľstvo uznesením č. 33/95 zriadilo podnik ako príspevkovú organizáciu s právnou subjektivitou. Dňa 1. 8. 2008 sa zápisom do obchodného registra zmenila právna forma na spoločnosť s ručením obmedzeným. Dňa 1. 7. 2009 sa podnik na základe zmluvy o zlúčení zlúčil s Mestským podnikom bytového hospodárstva Žarnovica s.r.o. a stal sa nástupníckou spoločnosťou.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-extrabold">Predmet podnikania</h2>
          <ul className="mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2">
            {activities.map((item) => (
              <li key={item} className="rounded-2xl border border-line bg-white px-4 py-3">{item}</li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-extrabold">Projekt triedeného zberu</h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              Projekt „Triedený zber komunálnych odpadov v Žarnovici“ mal kód NFP310010A919, výzvu OPKZP-PO1-SC111-2016-11 a miesto realizácie Žarnovica a okolie. Realizácia trvala od júna do novembra 2017. Výška nenávratného finančného príspevku bola 163 239,45 €. Nakúpil sa traktor s čelným nakladačom a návesom na zber biologicky rozložiteľného odpadu a technika na štiepkovanie.
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Projekt „Mobilná kompostáreň pre Žarnovicu a okolie“ bol schválený, no mimoriadne ukončený. Dôvodom bol nesúlad pôvodne uvedenej metódy verejného obstarávania s požiadavkami po podpise zmluvy a rast cien, ktorý by vyžadoval vyššie spolufinancovanie. Vedenie podniku po konzultácii s mestom od projektu odstúpilo.
            </p>
            <ul className="mt-3 space-y-1 text-sm font-semibold">
              <li><a className="text-brand" href="https://www.itms2014.sk/schvalena-zonfp?id=670b794a-db42-4cbf-86c1-e9edabe71e7c">ITMS2014+</a></li>
              <li><a className="text-brand" href="https://crz.gov.sk/2746242/">Centrálny register zmlúv</a></li>
            </ul>
          </div>
          <Image src="/images/projekt-eu.jpg" alt="Tabuľa projektu Triedený zber komunálnych odpadov v Žarnovici, spolufinancovaného Európskou úniou" width={963} height={653} className="rounded-2xl border border-line bg-white" />
        </section>

        <section>
          <h2 className="text-2xl font-extrabold">Verejné obstarávanie</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
            {company.legalName} je verejným obstarávateľom podľa § 7 ods. 1 písm. d) zákona č. 343/2015 Z. z. Záujemcovia sa môžu obstarávania zúčastniť za podmienok v konkrétnych oznámeniach a výzvach. Kontakt:{" "}
            <a className="font-semibold text-ink" href={`mailto:${company.procurementEmail}`}>{company.procurementEmail}</a>.
          </p>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            {registers.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full border border-line bg-white px-4 py-2" target="_blank" rel="noreferrer">{item.label}</a>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}

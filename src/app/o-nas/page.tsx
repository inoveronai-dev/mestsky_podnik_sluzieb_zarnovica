import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Disclosure } from "@/components/Disclosure";
import { PageHeader } from "@/components/PageHeader";
import { sk } from "@/lib/format";
import { activities, company, registers } from "@/lib/site";

export const metadata: Metadata = {
  title: "O nás",
  description: "História, predmet podnikania, projekty a verejné obstarávanie Mestského podniku služieb Žarnovica.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="O nás"
        title="Mestský podnik služieb Žarnovica"
        lead="Staráme sa o odpad, zeleň, zimné komunikácie, pohrebiská a ďalší majetok mesta."
      />
      <Container className="space-y-12 py-10 lg:py-16">
        <section className="measure space-y-4">
          <h2 className="text-3xl lg:text-4xl">História</h2>
          <p>{sk("Mestský podnik služieb začal písať svoju históriu 1. 7. 1971, keď vznikli Technické služby mesta Žarnovica. Ich úlohou bola starostlivosť o čistotu a hygienu, verejné osvetlenie a údržba verejných priestranstiev a zelene.")}</p>
          <p>{sk("Technické služby boli k 1. 1. 1994 zrušené a vznikol Mestský podnik služieb Žarnovica ako príspevková organizácia mesta. K 1. 1. 1995 mestské zastupiteľstvo uznesením č. 33/95 zriadilo podnik ako príspevkovú organizáciu s právnou subjektivitou. Dňa 1. 8. 2008 sa zápisom do obchodného registra zmenila právna forma na spoločnosť s ručením obmedzeným. Dňa 1. 7. 2009 sa podnik na základe zmluvy o zlúčení zlúčil s Mestským podnikom bytového hospodárstva Žarnovica s.r.o. a stal sa nástupníckou spoločnosťou.")}</p>
        </section>

        <Disclosure title="Predmet podnikania">
          <ul className="grid gap-2 sm:grid-cols-2">
            {activities.map((item) => (
              <li key={item} className="rounded-xl bg-paper px-3 py-2">{item}</li>
            ))}
          </ul>
        </Disclosure>

        <section id="sprava" className="scroll-mt-28 measure space-y-4">
          <h2 className="text-3xl lg:text-4xl">Správa majetku mesta</h2>
          <p>{sk("Podnik vykonáva vnútroštátnu nákladnú cestnú dopravu a prenajíma hnuteľné veci. Pre mesto zabezpečuje správu pohrebísk v Žarnovici a Revištskom Podzámčí, opravy verejného osvetlenia a mestského rozhlasu, prevádzkuje mestské trhovisko, prenajíma a spravuje budovu Centra integrovanej zdravotnej starostlivosti a nehnuteľný majetok na výrobu tepla a teplej úžitkovej vody. Spravuje aj mestský športový areál.")}</p>
          <p>Vo voľných kapacitách poskytuje služby obyvateľom a podnikateľom podľa zverejneného cenníka.</p>
        </section>

        <section className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="measure space-y-4">
            <h2 className="text-3xl lg:text-4xl">Projekty EÚ</h2>
            <p>{sk("Projekt „Triedený zber komunálnych odpadov v Žarnovici“ mal kód NFP310010A919, výzvu OPKZP-PO1-SC111-2016-11 a miesto realizácie Žarnovica a okolie. Realizácia trvala od júna do novembra 2017. Výška nenávratného finančného príspevku bola 163 239,45 €. Nakúpil sa traktor s čelným nakladačom a návesom na zber biologicky rozložiteľného odpadu a technika na štiepkovanie.")}</p>
            <p>{sk("Projekt „Mobilná kompostáreň pre Žarnovicu a okolie“ bol schválený, no mimoriadne ukončený. Dôvodom bol nesúlad pôvodne uvedenej metódy verejného obstarávania s požiadavkami po podpise zmluvy a rast cien, ktorý by vyžadoval vyššie spolufinancovanie. Vedenie podniku po konzultácii s mestom od projektu odstúpilo.")}</p>
            <ul className="space-y-2 font-bold">
              <li><a className="link" href="https://www.itms2014.sk/schvalena-zonfp?id=670b794a-db42-4cbf-86c1-e9edabe71e7c">ITMS2014+</a></li>
              <li><a className="link" href="https://crz.gov.sk/2746242/">Centrálny register zmlúv</a></li>
            </ul>
          </div>
          <Image src="/images/projekt-eu.jpg" alt="Tabuľa projektu Triedený zber komunálnych odpadov v Žarnovici, spolufinancovaného Európskou úniou" width={963} height={653} className="rounded-[22px] bg-white ring-1 ring-line" />
        </section>

        <section>
          <h2 className="text-3xl lg:text-4xl">Verejné obstarávanie</h2>
          <p className="measure mt-3">
            {company.legalName} je verejným obstarávateľom podľa § 7 ods. 1 písm. d) zákona č. 343/2015 Z. z. Záujemcovia sa môžu obstarávania zúčastniť za podmienok v konkrétnych oznámeniach a výzvach. Kontakt:{" "}
            <a className="font-bold" href={`mailto:${company.procurementEmail}`}>{company.procurementEmail}</a>.
          </p>
        </section>

        <section>
          <h2 className="text-3xl lg:text-4xl">Registre a povinné zverejňovanie</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {registers.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noreferrer" className="flex min-h-12 items-center rounded-[22px] bg-white ring-1 ring-line px-4 py-3 font-bold hover:ring-2 hover:ring-asphalt">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}

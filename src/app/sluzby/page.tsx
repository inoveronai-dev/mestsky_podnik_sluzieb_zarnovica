import type { Metadata } from "next";
import { Building2, Flower2, Recycle, Snowflake, Trees, Truck, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { serviceCards } from "@/lib/services";

export const metadata: Metadata = {
  title: "Služby",
  description: "Odvoz odpadu, zberný dvor, zeleň, zimná údržba, hroby, doprava a správa mestského majetku.",
};

const icons: Record<string, LucideIcon> = {
  odvoz: Truck,
  "zberny-dvor": Recycle,
  zelen: Trees,
  zima: Snowflake,
  hroby: Flower2,
  doprava: Truck,
  sprava: Building2,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Služby"
        title="Čo pre vás vieme urobiť"
        lead="Vyberte službu. Pri objednávke ju predvyplníme. Ceny sú v aktuálnom cenníku."
      />
      <Container className="py-10 lg:py-16">
        <ul className="space-y-6 lg:space-y-8">
          {serviceCards.map((service, index) => {
            const Icon = icons[service.id] ?? Truck;
            return (
              <li key={service.id}>
                <article
                  id={service.id}
                  className="grid scroll-mt-28 overflow-hidden rounded-[28px] bg-white ring-1 ring-line md:grid-cols-2"
                >
                  <div className={`relative min-h-56 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.alt ?? ""}
                        fill
                        sizes="(min-width: 768px) 600px, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-56 items-center justify-center bg-gold">
                        <Icon aria-hidden className="h-20 w-20 text-asphalt" strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-10">
                    <h2 className="text-3xl lg:text-4xl">{service.title}</h2>
                    <p className="mt-3 text-lg text-muted">{service.text}</p>
                    {service.price ? (
                      <p className="mt-4 inline-flex w-fit rounded-xl bg-gold-soft px-3 py-2 font-bold">{service.price}</p>
                    ) : null}
                    <div className="mt-6 flex flex-wrap gap-3">
                      {service.order ? (
                        <Link href={service.order} className="btn btn-primary">
                          Objednať
                        </Link>
                      ) : null}
                      <Link href={service.info} className="btn btn-ghost">
                        Viac informácií
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { IconArrow, IconCalendar } from "@/components/Icons";
import { PageHeader } from "@/components/PageHeader";
import { announcements } from "@/lib/announcements";

export const metadata: Metadata = {
  title: "Oznamy",
  description: "Oznamy Mestského podniku služieb Žarnovica prevzaté z webového sídla mspszc.sk.",
};

export default function AnnouncementsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Oznamy"
        title="Aktuálne oznamy"
        lead="Uvádzame oznamy, ktorých znenie sme overili na mspszc.sk. Dátum je dátum článku alebo rýchlej správy na tom istom webe."
      />
      <Container className="grid gap-4 py-10">
        {announcements.map((item) => (
          <article key={item.slug} className="rounded-3xl border border-line bg-white p-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-muted">
              <IconCalendar className="h-4 w-4 text-brand" />
              <time dateTime={item.date}>{item.dateLabel}</time>
            </p>
            <h2 className="mt-2 text-xl font-extrabold">
              <Link href={`/oznamy/${item.slug}`} className="hover:text-brand">{item.title}</Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{item.excerpt}</p>
            <Link href={`/oznamy/${item.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand">
              Čítať viac <IconArrow className="h-4 w-4" />
            </Link>
          </article>
        ))}
      </Container>
    </>
  );
}

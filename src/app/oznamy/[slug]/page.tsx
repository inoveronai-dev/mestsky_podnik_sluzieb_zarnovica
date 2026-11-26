import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { announcements, getAnnouncement } from "@/lib/announcements";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return announcements.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getAnnouncement(slug);
  if (!item) return { title: "Oznam" };
  return { title: item.title, description: item.excerpt };
}

export default async function AnnouncementPage({ params }: Props) {
  const { slug } = await params;
  const item = getAnnouncement(slug);
  if (!item) notFound();

  return (
    <Container className="py-10">
      <p className="text-sm font-semibold text-brand">
        <Link href="/oznamy">Oznamy</Link>
      </p>
      <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{item.title}</h1>
      <p className="mt-3 text-sm text-muted">
        <time dateTime={item.date}>{item.dateLabel}</time>
      </p>
      <div className="mt-6 max-w-3xl space-y-4 text-base leading-7">
        {item.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {item.list ? (
          <ul className="list-disc space-y-1 pl-5">
            {item.list.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        ) : null}
        {item.chips ? (
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">Neidentifikované čipy zberných nádob</caption>
              <thead className="bg-paper text-xs uppercase text-muted">
                <tr>
                  <th className="px-3 py-2">Číslo</th>
                  <th className="px-3 py-2">Druh</th>
                  <th className="px-3 py-2">Objem</th>
                </tr>
              </thead>
              <tbody>
                {item.chips.map((chip) => (
                  <tr key={chip.id} className="border-t border-line">
                    <td className="px-3 py-2 font-semibold">{chip.id}</td>
                    <td className="px-3 py-2">{chip.kind}</td>
                    <td className="px-3 py-2">{chip.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {item.pdf ? (
          <p>
            <a href={item.pdf.href} download className="font-bold text-brand">{item.pdf.label}</a>
          </p>
        ) : null}
      </div>
      <p className="mt-8 text-sm text-muted">
        Text je prevzatý z{" "}
        <a href={item.sourceUrl} className="font-semibold text-ink" target="_blank" rel="noreferrer">
          mspszc.sk
        </a>
        .
      </p>
    </Container>
  );
}

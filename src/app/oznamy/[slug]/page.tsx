import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { announcements, getAnnouncement } from "@/lib/announcements";
import { categoryOf } from "@/lib/news";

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

  const related = announcements
    .filter((entry) => entry.slug !== item.slug)
    .sort((a, b) => Number(categoryOf(b.slug) === categoryOf(item.slug)) - Number(categoryOf(a.slug) === categoryOf(item.slug)))
    .slice(0, 2);

  return (
    <>
    <div className="bg-gold">
      <Container className="py-10 sm:py-14">
        <nav aria-label="Omrvinky" className="text-sm font-bold">
          <Link href="/" className="underline decoration-2 underline-offset-4 hover:text-brand">Úvod</Link>
          <span aria-hidden className="mx-2">/</span>
          <Link href="/oznamy" className="underline decoration-2 underline-offset-4 hover:text-brand">Oznamy</Link>
        </nav>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold">
          <time dateTime={item.date} className="tabular rounded-full bg-asphalt px-3 py-1 text-gold">{item.dateLabel}</time>
          <span className="rounded-full bg-white/70 px-3 py-1">{categoryOf(item.slug)}</span>
        </p>
        <h1 className="mt-4 max-w-[24ch] text-[2.25rem] leading-[1] text-asphalt sm:text-5xl">{item.title}</h1>
      </Container>
    </div>
    <Container className="py-10 lg:py-16">
      <div className="measure space-y-4 text-lg">
        {item.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {item.list ? (
          <ul className="list-disc space-y-2 pl-5">
            {item.list.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        ) : null}
        {item.chips ? (
          <>
            <ul className="grid gap-2 sm:hidden">
              {item.chips.map((chip) => (
                <li key={chip.id} className="rounded-[22px] bg-white ring-1 ring-line p-4">
                  <p className="font-bold">{chip.id}</p>
                  <p>{chip.kind}</p>
                  <p className="text-sm text-muted">{chip.volume}</p>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto rounded-2xl bg-white ring-1 ring-line sm:block">
              <table className="w-full text-left">
                <caption className="sr-only">Neidentifikované čipy zberných nádob</caption>
                <thead className="bg-paper text-sm text-muted">
                  <tr>
                    <th className="px-3 py-2">Číslo</th>
                    <th className="px-3 py-2">Druh</th>
                    <th className="px-3 py-2">Objem</th>
                  </tr>
                </thead>
                <tbody>
                  {item.chips.map((chip) => (
                    <tr key={chip.id} className="border-t border-line">
                      <td className="px-3 py-2 font-bold">{chip.id}</td>
                      <td className="px-3 py-2">{chip.kind}</td>
                      <td className="px-3 py-2">{chip.volume}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>
      {item.pdf ? (
        <a href={item.pdf.href} download className="on-dark mt-8 flex max-w-xl items-center gap-4 rounded-[22px] bg-asphalt p-5 font-bold text-white hover:bg-black">
          <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gold text-sm text-asphalt">PDF</span>
          <span className="min-w-0 flex-1">{item.pdf.label}</span>
          <span className="text-gold underline decoration-2 underline-offset-4">Stiahnuť</span>
        </a>
      ) : null}
      {related.length > 0 ? (
        <section className="mt-14">
          <h2 className="text-3xl">Súvisiace oznamy</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link href={`/oznamy/${entry.slug}`} className="group block h-full rounded-[22px] bg-white p-5 ring-1 ring-line hover:bg-gold-soft">
                  <time dateTime={entry.date} className="tabular text-sm font-bold text-brand">{entry.dateLabel}</time>
                  <span className="display mt-1 block text-xl font-bold group-hover:text-brand">{entry.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <p className="mt-10">
        <Link href="/oznamy" className="link">Späť na všetky oznamy</Link>
      </p>
    </Container>
    </>
  );
}

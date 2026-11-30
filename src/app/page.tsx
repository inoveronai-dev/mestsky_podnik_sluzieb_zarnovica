import { ArrowRight, CalendarDays, ClipboardList, Mail, MapPin, Megaphone, Phone, Recycle, Search, Trash2, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BinIcon } from "@/components/BinIcon";
import { Container } from "@/components/Container";
import { SeasonAlert } from "@/components/SeasonAlert";
import { YardStatus } from "@/components/YardStatus";
import { YardTimetable } from "@/components/YardTimetable";
import { announcements } from "@/lib/announcements";
import { sk } from "@/lib/format";
import { serviceCards } from "@/lib/services";
import { company, hqDirectionsHref, hqMapEmbedSrc } from "@/lib/site";
import { sortingBins } from "@/lib/sorting";

const tasks = [
  { href: "/odpady#kalendar", title: "Kedy je zvoz", hint: "Zvozový kalendár 2026", icon: CalendarDays },
  { href: "/zberny-dvor", title: "Zberný dvor", hint: "", icon: Recycle, yard: true },
  { href: "/odpady#triedenie", title: "Ako triediť", hint: "Čo patrí do ktorej nádoby", icon: Trash2 },
  { href: "/nahlasit-podnet", title: "Nahlásiť problém", hint: "Nádoba, zeleň, sneh, osvetlenie", icon: Megaphone },
  { href: "/cennik", title: "Cenník", hint: "Platný od 16. 11. 2026", icon: ClipboardList },
  { href: "/objednat-sluzbu", title: "Objednať službu", hint: "Štiepkovanie, hroby, doprava", icon: Truck },
];

const yardTakes = [
  { label: "Objemný odpad" },
  { label: "Drobný stavebný odpad", note: "0,20 €/kg" },
  { label: "Elektroodpad" },
  { label: "Nebezpečné odpady z domácností" },
  { label: "Konáre, lístie a tráva" },
];

const binNote: Record<string, string> = {
  papier: "modrá nádoba",
  plasty: "žltá nádoba",
  sklo: "zelená nádoba",
  kovy: "červená nádoba",
  bio: "hnedá nádoba",
};

const featured = [
  { id: "odvoz", image: "/images/sluzba-zvoz.jpg", alt: "Červeno-žlté zberové vozidlo MAN s nápisom Žarnovica" },
  { id: "zelen", image: "/images/sluzba-kosenie.jpg", alt: "Pracovník podniku kosí verejnú zeleň" },
];
const moreServices = ["doprava", "zima", "hroby", "sprava"];

function service(id: string) {
  const item = serviceCards.find((entry) => entry.id === id);
  if (!item) throw new Error(`Chýba služba ${id}`);
  return item;
}

function splitDate(label: string) {
  const parts = label.split(" ").filter(Boolean);
  return { dayMonth: `${parts[0]} ${parts[1]}`, year: parts[2] ?? "" };
}

export default function HomePage() {
  const news = announcements.slice(0, 3);

  return (
    <>
      <SeasonAlert />

      {/* Hero: letecký pohľad na mesto, biely nadpis priamo na stmavenej fotke */}
      <section className="on-dark relative isolate overflow-hidden bg-asphalt text-white">
        <Image
          src="/images/hero-zarnovica-letecky.jpg"
          alt="Letecký pohľad na Žarnovicu: sídlisko, centrum mesta a okolité kopce"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[65%_center] md:object-[center_55%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-asphalt/90 via-asphalt/35 to-asphalt/15" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-asphalt/80 via-asphalt/35 to-transparent" />

        <a
          href="https://www.facebook.com/photo.php?fbid=206025132101401"
          target="_blank"
          rel="noreferrer"
          className="absolute right-3 top-3 rounded-md bg-black/35 px-2 py-0.5 text-[11px] text-white/85 hover:text-white"
        >
          Foto: Mesto Žarnovica
        </a>

        <Container className="flex min-h-[340px] items-end pb-24 pt-16 sm:min-h-[460px] md:min-h-[620px] md:pb-36 lg:min-h-[700px]">
          <div className="max-w-[720px]">
            <h1 className="text-[2.5rem] leading-[1.18] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-[5.5rem]">
              Spoločne pre čistejšiu Žarnovicu.
            </h1>
            <p className="measure mt-5 hidden text-lg text-white/85 sm:block lg:text-xl">
              {sk("Vyvážame odpad, staráme sa o zeleň, cesty v zime a ďalšie služby pre mesto a okolie.")}
            </p>
            <div className="mt-7 hidden flex-wrap items-center gap-3 sm:flex">
              <Link href="/odpady#kalendar" className="btn btn-yellow">
                <CalendarDays aria-hidden className="h-5 w-5" strokeWidth={2} />
                Kedy je zvoz
              </Link>
              <a href={`tel:${company.phoneTel}`} className="btn border-2 border-white/30 text-white backdrop-blur-sm hover:border-white">
                <Phone aria-hidden className="h-5 w-5" strokeWidth={2} />
                <span className="tabular">{company.phoneDisplay}</span>
              </a>
              <Link href="/zberny-dvor" className="inline-flex min-h-[3.25rem] items-center rounded-xl bg-white/10 px-4 backdrop-blur-sm hover:bg-white/15">
                <YardStatus tone="dark" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Tabuľa: čo potrebujete */}
      <section aria-labelledby="ulohy" className="relative z-10 -mt-16 md:-mt-24">
        <Container>
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_-28px_rgba(30,35,40,0.45)] ring-1 ring-black/5">
            <h2 id="ulohy" className="px-4 pt-4 text-2xl sm:px-7 sm:pt-7">Čo potrebujete?</h2>
            <ul className="mt-3 grid grid-cols-2 lg:grid-cols-3">
              {tasks.map((task, index) => (
                <li
                  key={task.href}
                  className={`border-line ${index % 2 === 0 ? "border-r" : ""} lg:border-r-0 ${index % 3 !== 2 ? "lg:border-r" : ""} border-t`}
                >
                  <Link href={task.href} className="group flex h-full min-h-[4.75rem] items-center gap-3 p-3.5 hover:bg-gold-soft sm:items-start sm:gap-4 sm:p-7">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-asphalt text-gold sm:h-12 sm:w-12 sm:rounded-xl">
                      <task.icon aria-hidden className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
                    </span>
                    <span className="min-w-0">
                      <span className="display block text-lg font-bold leading-[1.1] group-hover:text-brand sm:text-2xl">{task.title}</span>
                      {"yard" in task ? (
                        <>
                          <span className="mt-1 block sm:hidden"><YardStatus className="text-sm" compact /></span>
                          <span className="mt-1 hidden sm:block"><YardStatus className="text-sm" /></span>
                        </>
                      ) : (
                        <span className="mt-1 hidden text-muted sm:block">{task.hint}</span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Zberný dvor ako cestovný poriadok */}
      <section className="py-14 lg:py-20">
        <Container>
          <div className="on-dark grid gap-10 overflow-hidden rounded-[28px] bg-asphalt px-5 py-7 text-white sm:p-10 lg:grid-cols-[0.9fr_1.25fr_0.95fr] lg:gap-12">
            <div className="min-w-0">
              <h2 className="text-4xl xl:text-5xl">Zberný dvor</h2>
              <YardStatus className="mt-4 sm:text-lg" tone="dark" />
              <p className="mt-4 flex items-start gap-2 text-white/80">
                <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={2} />
                {company.street}, {company.city}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={hqDirectionsHref()} target="_blank" rel="noreferrer" className="btn btn-yellow">Navigovať</a>
                <Link href="/zberny-dvor" className="btn border-2 border-white/25 text-white hover:border-white">Viac o dvore</Link>
              </div>
            </div>

            <YardTimetable className="self-center" />

            <div className="min-w-0">
              <h3 className="text-2xl">Čo môžete doniesť</h3>
              <ul className="mt-3 space-y-2">
                {yardTakes.map((item) => (
                  <li key={item.label} className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <span>{item.label}</span>
                    {item.note ? <span className="tabular shrink-0 font-bold text-gold">{item.note}</span> : null}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-white/60">Pre poplatníkov na území mesta Žarnovica.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Triedenie: farby nádob */}
      <section aria-labelledby="triedenie-h" className="pb-14 lg:pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="triedenie-h" className="text-4xl sm:text-5xl">Ako triediť</h2>
            <Link href="/odpady#triedenie" className="link">Celé pravidlá triedenia</Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {sortingBins.map((bin) => (
              <li key={bin.id}>
                <Link
                  href="/odpady#triedenie"
                  className="flex h-full min-h-36 flex-col justify-between rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
                  style={{ background: bin.color, color: bin.ink }}
                >
                  <BinIcon className="h-10 w-10 opacity-90" />
                  <span>
                    <span className="display block text-2xl font-bold">{bin.title}</span>
                    <span className="block text-sm opacity-85">{binNote[bin.id]}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/odpady#triedenie" className="flex h-full min-h-36 flex-col justify-between rounded-2xl border-2 border-dashed border-asphalt/30 bg-white p-4 hover:border-asphalt">
                <Search aria-hidden className="h-9 w-9 text-brand" strokeWidth={2} />
                <span>
                  <span className="display block text-2xl font-bold">Kam s tým?</span>
                  <span className="block text-sm text-muted">Vyhľadajte odpad</span>
                </span>
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      {/* Služby */}
      <section aria-labelledby="sluzby-h" className="bg-white py-14 lg:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="sluzby-h" className="text-4xl sm:text-5xl">Naše služby</h2>
            <Link href="/sluzby" className="link">Všetky služby</Link>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr_0.9fr]">
            {featured.map((entry) => {
              const item = service(entry.id);
              return (
                <article key={entry.id} className="group">
                  <Link href={item.info} className="block overflow-hidden rounded-[22px]">
                    <Image
                      src={entry.image}
                      alt={entry.alt}
                      width={800}
                      height={500}
                      sizes="(min-width: 1024px) 400px, 100vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <h3 className="mt-4 text-2xl">
                    <Link href={item.info} className="hover:text-brand">{item.title}</Link>
                  </h3>
                  <p className="mt-1 text-muted">{item.text}</p>
                  {item.price ? <p className="mt-2 font-bold">{item.price}</p> : null}
                  {item.order ? (
                    <Link href={item.order} className="link mt-3 inline-block">Objednať</Link>
                  ) : null}
                </article>
              );
            })}
            <div className="rounded-[22px] bg-paper p-6">
              <h3 className="text-2xl">Ďalej sa staráme o</h3>
              <ul className="mt-2 divide-y divide-line">
                {moreServices.map((id) => {
                  const item = service(id);
                  return (
                    <li key={id}>
                      <Link href={item.info} className="group flex items-start justify-between gap-3 py-4">
                        <span>
                          <span className="block font-bold group-hover:text-brand">{item.title}</span>
                          {item.price ? <span className="block text-sm text-muted">{item.price}</span> : null}
                        </span>
                        <ArrowRight aria-hidden className="mt-1 h-5 w-5 shrink-0 text-brand" strokeWidth={2} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href="/objednat-sluzbu" className="btn btn-primary mt-4 w-full">Objednať službu</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Oznamy */}
      <section aria-labelledby="oznamy-h" className="py-14 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_2fr]">
          <div>
            <h2 id="oznamy-h" className="text-4xl sm:text-5xl">Oznamy</h2>
            <p className="mt-3 text-muted">Novinky o zvoze, zbernom dvore a službách.</p>
            <Link href="/oznamy" className="btn btn-ghost mt-5">Všetky oznamy</Link>
          </div>
          <ul className="divide-y divide-line overflow-hidden rounded-[22px] bg-white ring-1 ring-line">
            {news.map((item) => {
              const date = splitDate(item.dateLabel);
              return (
                <li key={item.slug}>
                  <Link href={`/oznamy/${item.slug}`} className="group grid gap-2 p-5 hover:bg-gold-soft sm:grid-cols-[8.5rem_1fr] sm:gap-4 sm:p-6">
                    <time dateTime={item.date} className="display flex items-baseline gap-2 leading-none sm:block">
                      <span className="tabular block whitespace-nowrap text-2xl font-extrabold text-brand sm:text-4xl">{date.dayMonth}</span>
                      <span className="tabular mt-1 block text-sm font-bold text-muted">{date.year}</span>
                    </time>
                    <span>
                      <span className="display block text-xl font-bold leading-snug group-hover:text-brand sm:text-2xl">{item.title}</span>
                      <span className="mt-1 block text-muted">{item.excerpt}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Kontakt */}
      <section aria-labelledby="kontakt-h" className="pb-16 lg:pb-24">
        <Container>
          <div className="grid overflow-hidden rounded-[28px] bg-white ring-1 ring-line lg:grid-cols-2">
            <div className="p-6 sm:p-10">
              <h2 id="kontakt-h" className="text-4xl sm:text-5xl">Ozvite sa nám</h2>
              <p className="mt-3 text-muted">Radi poradíme so zvozom, zberným dvorom aj objednávkou.</p>
              <a href={`tel:${company.phoneTel}`} className="display tabular mt-6 flex items-center gap-3 text-3xl font-extrabold hover:text-brand sm:text-4xl">
                <Phone aria-hidden className="h-7 w-7 text-brand" strokeWidth={2.25} />
                {company.phoneDisplay}
              </a>
              <a href={`mailto:${company.email}`} className="mt-3 flex items-center gap-3 text-lg font-bold hover:text-brand">
                <Mail aria-hidden className="h-6 w-6 text-brand" strokeWidth={2} />
                {company.email}
              </a>
              <p className="mt-3 flex items-center gap-3 text-lg">
                <MapPin aria-hidden className="h-6 w-6 shrink-0 text-brand" strokeWidth={2} />
                {company.street}, {company.postalCode} {company.city}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/kontakt" className="btn btn-dark">Kontakty podľa témy</Link>
                <a href={hqDirectionsHref()} target="_blank" rel="noreferrer" className="btn btn-ghost">Navigovať</a>
              </div>
            </div>
            <div className="relative min-h-80 bg-paper">
              <iframe
                title="Mapa: sídlo podniku a zberný dvor, Partizánska ulica 1043/84, Žarnovica"
                src={hqMapEmbedSrc()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
              <a
                href="https://www.openstreetmap.org/copyright"
                className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-0.5 text-xs text-muted"
                target="_blank"
                rel="noreferrer"
              >
                © prispievatelia OpenStreetMap
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

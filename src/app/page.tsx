import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import {
  IconArrow,
  IconCalendar,
  IconCemetery,
  IconCoins,
  IconDocuments,
  IconExternal,
  IconMail,
  IconMedical,
  IconMegaphone,
  IconPhone,
  IconPin,
  IconRecycle,
  IconSmartphone,
  IconSnowflake,
  IconSpeech,
  IconTownHall,
  IconTrash,
  IconTruck,
} from "@/components/Icons";
import { announcements } from "@/lib/announcements";
import { company, hqDirectionsHref, hqMapEmbedSrc, yard } from "@/lib/site";

const quick = [
  { href: "/odpady", title: "Odvoz odpadu", icon: IconTrash },
  {
    href: "/zberny-dvor",
    title: "Zberný dvor",
    icon: IconRecycle,
    lines: yard.hours.map((row) => ({ day: row.day, hours: row.hours })),
  },
  { href: "/cennik", title: "Cenník služieb", icon: IconCoins },
  { href: "/nahlasit-podnet", title: "Nahlásiť podnet", icon: IconMegaphone },
];

const useful = [
  {
    href: "https://www.cintoriny.sk/src/index.php?simpleSearch&type=home&city=%C5%BDarnovica",
    label: "Cintorín",
    icon: IconCemetery,
  },
  {
    href: "https://odvoz-odpadu.eu/",
    label: "Odpady v mobile",
    icon: IconSmartphone,
  },
  {
    href: "https://e-ambulancia.sk/zarnovica/",
    label: "Zdravotné centrum",
    name: "Centrum integrovanej zdravotnej starostlivosti",
    icon: IconMedical,
  },
  {
    href: "https://zmluvy.egov.sk/egov/contracts/orderBy:datum/direction:desc/place:299",
    label: "Zmluvy a faktúry",
    name: "Zmluvy, faktúry a objednávky",
    icon: IconDocuments,
  },
  {
    href: "https://www.zarnovica.sk/",
    label: "Mesto Žarnovica",
    icon: IconTownHall,
  },
];

const services = [
  {
    href: "/odpady",
    title: "Odpadové hospodárstvo",
    image: "/images/sluzba-zvoz.jpg",
    alt: "Zberové vozidlo MAN Mestského podniku služieb Žarnovica",
  },
  {
    href: "/sluzby#udrzba-zelene",
    title: "Údržba zelene",
    image: "/images/sluzba-kosenie.jpg",
    alt: "Pracovník podniku kosí verejnú zeleň kosačkou",
  },
  {
    href: "/sluzby#doprava",
    title: "Doprava a technika",
    image: "/images/sluzba-nakladac.jpg",
    alt: "Komunálny nakladač Locust z techniky podniku",
  },
];

const heroAlt = "Budova mestského úradu v Žarnovici, námestie so zeleňou a lavičkami";

const heroButton =
  "pressable inline-flex h-12 items-center justify-center gap-2 rounded-[9px] px-5 text-sm font-bold";

export default function HomePage() {
  const news = announcements.filter((item) => item.slug !== "zberny-dvor-5-8-2026").slice(0, 2);

  return (
    <>
      <section className="hero-warm relative overflow-hidden">
        {/* hero-mesto.jpg is a local, replaceable copy. See README, section Úvodná fotografia. */}
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="hero-curve" clipPathUnits="objectBoundingBox">
              <path d="M0.07,0 C0.055,0.28 0.045,0.55 0.05,0.72 C0.055,0.88 0.065,0.96 0.07,1 L1,1 L1,0 Z" />
            </clipPath>
          </defs>
        </svg>
        <Container className="relative z-10 flex items-center py-6 lg:min-h-[340px] lg:py-7">
          <div className="relative w-full max-w-[34rem]">
            <svg
              aria-hidden="true"
              focusable="false"
              className="hero-contours pointer-events-none absolute left-[-6%] top-[44%] h-[72%] w-[118%] text-ink"
              viewBox="0 0 560 240"
              fill="none"
            >
              <g stroke="currentColor" strokeWidth="1.25">
                <path d="M20 210c48-44 108-26 156-64 46-36 98-18 148-46 44-24 96-8 150 14" />
                <path d="M8 228c54-42 118-24 170-60 50-34 104-16 156-42 48-24 104-6 168 18" />
                <path d="M48 176c40-36 88-20 126-50 40-30 88-14 132-38" />
                <path d="M78 154c32-28 72-16 108-40 36-24 76-12 114-32" />
                <ellipse cx="168" cy="188" rx="74" ry="28" />
                <ellipse cx="168" cy="188" rx="46" ry="16" />
                <ellipse cx="392" cy="156" rx="86" ry="34" />
                <ellipse cx="392" cy="156" rx="54" ry="20" />
              </g>
            </svg>
            <div
              aria-hidden="true"
              className="hero-glow pointer-events-none absolute inset-x-[-8%] bottom-[-20%] h-28"
            />
            <div className="relative">
              <h1 className="hero-rise text-[1.85rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink sm:text-[2.15rem] lg:text-[2.85rem] lg:leading-[1.02] xl:text-[3.35rem]">
                Spoločne pre{" "}
                <br className="hidden lg:block" />
                <span className="lg:whitespace-nowrap">čistejšiu Žarnovicu.</span>
              </h1>
              <span className="hero-rise hero-d1 mt-2 block h-[5px] w-16 rounded-sm bg-gold" />
              <p className="hero-rise hero-d2 mt-3 max-w-[32rem] text-[15px] leading-6 text-ink sm:text-base">
                Zabezpečujeme zber a odvoz odpadu, starostlivosť o verejnú zeleň, údržbu mesta a ďalšie komunálne služby pre čisté a príjemné prostredie v Žarnovici.
              </p>
              <div className="hero-rise hero-d3 mt-4 flex flex-wrap gap-3">
                <Link href="/objednat-sluzbu" className={`${heroButton} btn-solid bg-brand text-white`}>
                  <IconTruck className="h-5 w-5" />
                  Objednať službu
                </Link>
                <Link href="/kontakt" className={`${heroButton} btn-line border border-brand bg-white text-brand`}>
                  <IconPhone className="h-5 w-5" />
                  Kontakty
                </Link>
              </div>
            </div>
          </div>
        </Container>

        <div className="relative h-[210px] sm:h-[250px] lg:absolute lg:inset-y-0 lg:right-0 lg:z-0 lg:h-auto lg:w-[54%] lg:[clip-path:url(#hero-curve)]">
          <Image
            src="/images/hero-mesto.jpg"
            alt={heroAlt}
            fill
            priority
            quality={86}
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="hero-photo object-cover object-[52%_64%] brightness-[1.05]"
          />
          <p className="absolute bottom-2 right-2 z-[1] max-w-[15rem] rounded bg-black/60 px-2 py-1 text-right text-xs leading-snug text-white">
            <a href="https://commons.wikimedia.org/wiki/User:Lure" className="underline">
              Lure
            </a>
            {", "}
            <a
              href="https://commons.wikimedia.org/wiki/File:%C5%BDarnovica_04.jpg"
              className="underline"
            >
              Wikimedia Commons
            </a>
            {", "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/deed.sk"
              className="whitespace-nowrap underline"
            >
              CC BY-SA 4.0
            </a>
            . Orez a kompresia.
          </p>
        </div>
      </section>

      <section aria-label="Rýchle odkazy" className="section-fade pt-4">
        <Container className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {quick.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="quick-card flex h-full min-h-[168px] flex-col items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 py-4 text-center"
            >
              <item.icon className="h-11 w-11 text-brand" />
              <span className="text-sm font-bold leading-tight sm:text-base">{item.title}</span>
              {"lines" in item && item.lines ? (
                <span className="text-[13px] font-semibold leading-5 text-muted">
                  {item.lines.map((row) => (
                    <span key={row.day} className="block">
                      {row.day}: <span className="whitespace-nowrap">{row.hours}</span>
                    </span>
                  ))}
                </span>
              ) : null}
            </Link>
          ))}
        </Container>
      </section>

      <section className="section-fade pt-3">
        <Container>
          <Link href="/odpady#kalendar" className="pressable text-link inline-flex items-center gap-2 text-sm font-bold text-brand">
            <IconCalendar className="h-5 w-5" />
            <span className="underline decoration-brand underline-offset-4">Zvozový kalendár</span>
            <IconArrow className="link-arrow h-4 w-4" />
          </Link>
        </Container>
      </section>

      <section className="section-fade pt-3">
        <Container>
          <div className="flex flex-col gap-2 rounded-xl border border-[#f3e4ae] bg-sun px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex items-center gap-3">
              <IconSnowflake className="h-7 w-7 shrink-0 text-brand" />
              <h2 className="text-base font-extrabold">Zimná údržba 2026/2027</h2>
            </div>
            <Link href="/oznamy/operacny-plan-zimnej-udrzby-2026-2027" className="pressable text-link inline-flex items-center gap-1 text-sm font-bold text-ink">
              Dôležité informácie
              <IconArrow className="link-arrow h-4 w-4 text-brand" />
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="uzitocne-odkazy" className="section-fade pt-4">
        <Container>
          <h2 id="uzitocne-odkazy" className="text-sm font-extrabold tracking-tight">
            Užitočné odkazy
          </h2>
          <span className="mt-1 block h-0.5 w-8 rounded-sm bg-gold" />
          <ul className="mt-2.5 grid grid-cols-2 gap-2 lg:grid-cols-5">
            {useful.map((item) => (
              <li key={item.href} className="min-w-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"name" in item ? item.name : undefined}
                  className="soft-card pressable flex h-full min-h-11 min-w-0 items-center gap-1.5 rounded-[11px] border border-line bg-white px-1.5 py-2 sm:gap-2 sm:px-2.5"
                >
                  <item.icon className="h-6 w-6 shrink-0 text-brand" />
                  <span className="min-w-0 flex-1 text-sm font-bold leading-tight tracking-tight">{item.label}</span>
                  <IconExternal className="h-3 w-3 shrink-0 text-muted" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-fade pt-5 pb-1">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-tight">Ako vám môžeme pomôcť?</h2>
          <span className="mt-2 block h-1 w-12 rounded-sm bg-gold" />
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.title} href={service.href} className="service-card group block overflow-hidden rounded-xl">
                <span className="block overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    width={800}
                    height={500}
                    className="service-photo aspect-[16/10] w-full object-cover"
                  />
                </span>
                <span className="service-bar flex items-center justify-between gap-3 px-4 py-3 text-white">
                  <span className="text-base font-bold leading-snug">{service.title}</span>
                  <IconArrow className="service-arrow h-4 w-4 shrink-0" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-fade bg-paper py-8">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Aktuálne oznamy</h2>
              <span className="mt-2 block h-1 w-12 rounded-sm bg-gold" />
            </div>
            <Link href="/oznamy" className="pressable text-link hidden text-sm font-bold text-brand sm:inline">
              Všetky oznamy
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {news.map((item) => (
              <Link
                key={item.slug}
                href={`/oznamy/${item.slug}`}
                className="news-card pressable flex h-full gap-3 rounded-xl border border-line bg-white p-4"
              >
                {item.slug.includes("zimn") ? (
                  <IconSnowflake className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                ) : (
                  <IconMegaphone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-muted">
                    <time dateTime={item.date}>{item.dateLabel}</time>
                  </span>
                  <span className="mt-1 block font-extrabold leading-snug">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted">{item.excerpt}</span>
                </span>
                <IconArrow className="link-arrow mt-1 h-4 w-4 shrink-0 text-brand" />
              </Link>
            ))}
          </div>
          <Link href="/oznamy" className="pressable text-link mt-4 inline-flex text-sm font-bold text-brand sm:hidden">
            Všetky oznamy
          </Link>
        </Container>
      </section>

      <section aria-labelledby="podnet-vyzva" className="section-fade pt-6">
        <Container>
          <div className="flex flex-col gap-3 rounded-xl border border-[#f0d4d6] bg-[#fff0f1] px-4 py-3 sm:flex-row sm:items-center sm:px-5">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <IconSpeech className="h-8 w-8 shrink-0 text-brand" />
              <div>
                <h2 id="podnet-vyzva" className="text-base font-extrabold">
                  Pomôžte nám zlepšovať Žarnovicu
                </h2>
                <p className="mt-0.5 max-w-3xl text-sm leading-6 text-muted">
                  Máte podnet, pripomienku alebo ste si všimli problém? Dajte nám vedieť.
                </p>
              </div>
            </div>
            <Link href="/nahlasit-podnet" className="pressable btn-solid inline-flex items-center justify-center gap-2 rounded-[9px] bg-brand px-4 py-2.5 text-sm font-bold text-white">
              Pridať podnet
              <IconArrow className="link-arrow h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="otazka-kontakt" className="section-fade mt-6 bg-white py-7">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 id="otazka-kontakt" className="text-3xl font-extrabold tracking-tight">
                Máte otázku? Ozvite sa nám.
              </h2>
              <span className="mt-2 block h-1 w-12 rounded-sm bg-gold" />
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
                Radi vám pomôžeme s informáciami o službách, odpadoch či zbernom dvore.
              </p>
              <a href={`tel:${company.phoneTel}`} className="mt-4 inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight whitespace-nowrap">
                <IconPhone className="h-6 w-6 text-brand" />
                {company.phoneDisplay}
              </a>
              <p className="mt-1 text-sm text-muted">Všeobecné informácie</p>
              <a href={`mailto:${company.email}`} className="mt-3 inline-flex items-center gap-2 font-semibold">
                <IconMail className="h-5 w-5 text-brand" />
                {company.email}
              </a>
              <div>
                <Link href="/kontakt" className="pressable btn-line mt-5 inline-flex items-center gap-2 rounded-[9px] border border-brand bg-white px-4 py-2.5 text-sm font-bold text-brand">
                  Všetky kontakty
                  <IconArrow className="link-arrow h-4 w-4" />
                </Link>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Kde nás nájdete</h2>
              <p className="mt-2 flex gap-2 text-sm leading-6">
                <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>
                  {company.street}, {company.postalCode} {company.city}
                </span>
              </p>
              <iframe
                title="Mapa sídla na Partizánskej ulici 1043/84 v Žarnovici"
                src={hqMapEmbedSrc()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                tabIndex={-1}
                className="pointer-events-none mt-3 h-[300px] w-full rounded-xl border border-line"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">
                  <a
                    href="https://www.openstreetmap.org/copyright"
                    className="underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    © prispievatelia OpenStreetMap
                  </a>
                </p>
                <a
                  href={hqDirectionsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable btn-line inline-flex items-center gap-2 rounded-[9px] border border-brand bg-white px-4 py-2.5 text-sm font-bold text-brand"
                >
                  Navigovať
                  <IconArrow className="link-arrow h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

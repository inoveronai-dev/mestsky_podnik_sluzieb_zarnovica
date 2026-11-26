import { unidentifiedChips } from "./chips";

export type ChipRow = { id: string; kind: string; volume: string };

export type Announcement = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  excerpt: string;
  paragraphs: string[];
  list?: string[];
  afterList?: string[];
  chips?: readonly ChipRow[];
  pdf?: { href: string; label: string };
  sourceUrl: string;
};

export const announcements: Announcement[] = [
  {
    slug: "operacny-plan-zimnej-udrzby-2026-2027",
    title: "Operačný plán zimnej údržby v zimnom období 2026–2027",
    date: "2026-11-11",
    dateLabel: "11. 11. 2026",
    excerpt:
      "Operačný plán zimnej údržby miestnych komunikácií a chodníkov na sezónu 2026/2027 je zverejnený.",
    paragraphs: [
      "Operačný plán zimnej údržby v zimnom období 2026–2027 je zverejnený ako príloha oznamu.",
      "Plán údržby si môžete pozrieť v priloženom súbore.",
    ],
    pdf: {
      href: "/dokumenty/operacny-plan-zimnej-udrzby-2026-2027.pdf",
      label: "Operačný plán ZÚ 2026–2027 (PDF)",
    },
    sourceUrl:
      "https://www.mspszc.sk/novinka/143373/operacny-plan-zimnej-udrzby-v-zimnom-obdobi-2026-2027",
  },
  {
    slug: "zberny-dvor-5-8-2026",
    title: "Oznam: zberný dvor 5. 8. 2026",
    date: "2026-08-04",
    dateLabel: "4. 8. 2026",
    excerpt:
      "Dňa 5. 8. 2026 bol zberný dvor pre vysoké teploty otvorený len do 15:00.",
    paragraphs: [
      "Mestský podnik služieb Žarnovica s.r.o. informuje občanov mesta Žarnovica, že z dôvodu pretrvávajúcich vysokých teplôt bude zberný dvor dňa 5. 8. 2026 otvorený do 15:00 hod.",
      "Za pochopenie ďakujeme.",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/137967/oznam",
  },
  {
    slug: "hladame-vodica",
    title: "Voľná pracovná pozícia: hľadáme vodiča",
    date: "2026-07-30",
    dateLabel: "30. 7. 2026",
    excerpt:
      "30. 7. 2026 podnik zverejnil ponuku miesta vodiča na zber odpadu a obsluhu komunálnej techniky.",
    paragraphs: [
      "Mestský podnik služieb Žarnovica s.r.o. príjme do trvalého pracovného pomeru vodiča.",
      "Náplň práce: vedenie vozidla na zber komunálneho odpadu v obciach, obsluha traktora a komunálnej techniky, práca so strojmi určenými na údržbu a čistenie mesta a bežná starostlivosť o zverenú techniku.",
      "Očakávame vodičský preukaz skupiny C a T, zodpovedný prístup k práci a technike, technickú zručnosť pri drobných opravách a základnej údržbe stroja, spoľahlivosť a samostatnosť.",
      "Ponúkame základnú mzdu 1 150 € brutto a príplatky, stravné (gastrolístky), pracovný čas pondelok – piatok od 6:00 do 14:00, stabilné zamestnanie a pravidelný režim.",
      "Termín nástupu dohodou. V prípade záujmu volajte na 0911 806 722.",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/133404/volna-pracovna-pozicia",
  },
  {
    slug: "opat-budeme-odvazat-komunalny-odpad",
    title: "Opäť budeme odvážať komunálny odpad v Žarnovici",
    date: "2025-12-04",
    dateLabel: "4. 12. 2025",
    excerpt:
      "Podnik uspel vo verejnom obstarávaní na zvoz komunálneho a nebezpečného odpadu pre Žarnovicu v rokoch 2026 a 2027.",
    paragraphs: [
      "Mestský podnik služieb Žarnovica s.r.o. uspel vo verejnom obstarávaní na zvoz komunálneho a nebezpečného odpadu pre mesto Žarnovica v rokoch 2026 a 2027.",
      "Mesto Žarnovica v septembri vyhlásilo verejné obstarávanie na zber komunálneho odpadu a tiež odpadu z domácností s obsahom nebezpečných látok, elektroodpadu a kuchynského odpadu počas rokov 2026 a 2027.",
      "Do súťaže sme sa prihlásili v dvoch oblastiach — komunálny odpad a odpad s obsahom nebezpečných látok a elektroodpad. V oboch častiach zákazky sme sa stali úspešnými a konateľ spoločnosti podpísal zmluvy v celkovej hodnote viac ako 400 000 €.",
      "Nové vozidlo, ktoré bolo zakúpené v uplynulých týždňoch, bude využívané nielen v okolitých obciach, ale aj v Žarnovici.",
    ],
    sourceUrl:
      "https://www.mspszc.sk/novinka/123307/opat-budeme-odvazat-komunalny-odpad-v-zarnovici",
  },
  {
    slug: "praca-stiepkovacom",
    title: "Práca štiepkovačom",
    date: "2025-10-23",
    dateLabel: "23. 10. 2025",
    excerpt:
      "Ponúkame práce mobilným štiepkovačom v Žarnovici a okolí. Cena je 50 € s DPH za každú začatú hodinu.",
    paragraphs: [
      "Ponúkame práce mobilným štiepkovačom v meste Žarnovica a okolí.",
      "Cena za štiepkovanie je 50 € s DPH za každú začatú hodinu. Doprava mimo mesta Žarnovica je 3,26 € s DPH za 1 km.",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/120545/praca-stiepkovacom",
  },
  {
    slug: "starostlivost-o-hroby",
    title: "Starostlivosť o hroby",
    date: "2025-09-30",
    dateLabel: "30. 9. 2025",
    excerpt:
      "Ponúkame údržbu a úpravu hrobového miesta. Cena podľa oznamu je od 20 € do 50 € podľa rozsahu.",
    paragraphs: [
      "Mestský podnik služieb Žarnovica s.r.o. ponúka záujemcom kompletné služby spojené s údržbou a úpravou hrobového miesta.",
      "Cena za úpravu hrobového miesta podľa objednávky je od 20 € do 50 € podľa rozsahu znečistenia. Bližšie informácie na telefónnom čísle 0911 320 275.",
    ],
    list: [
      "čistenie a úprava hrobov",
      "výmena alebo doplnenie kvetinovej výzdoby",
      "odstránenie buriny, machu, lístia a nečistôt",
      "umývanie náhrobného kameňa a doplnkov",
      "pravidelná starostlivosť v priebehu celého roka",
      "fotodokumentácia pred a po úprave hrobu pre zákazníka",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/116624/starostlivost-o-hroby",
  },
  {
    slug: "modernizacia-vozoveho-parku",
    title: "Chceme modernizovať vozový park",
    date: "2025-09-18",
    dateLabel: "18. 9. 2025",
    excerpt:
      "Podnik plánuje obstaranie ďalšieho vozidla na zber komunálneho odpadu. Dňa 18. 9. 2025 bol vyhlásený prieskum trhu.",
    paragraphs: [
      "Vzhľadom na stav techniky spoločnosti plánujeme v nasledujúcich mesiacoch obstarať ďalšie vozidlo na zber komunálneho odpadu.",
      "Mestský podnik služieb Žarnovica s.r.o. plánuje v blízkej budúcnosti zakúpiť ďalšie vozidlo na zber komunálneho odpadu. Ako prvý krok je potrebné stanoviť predpokladanú hodnotu zákazky. Za týmto účelom bol dňa 18. 9. 2025 vyhlásený prieskum trhu.",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/115953/chceme-modernizovat-vozovy-park",
  },
  {
    slug: "otvaracia-doba-zberneho-dvora",
    title: "Otváracia doba zberného dvora",
    date: "2025-01-02",
    dateLabel: "2. 1. 2025",
    excerpt:
      "Od 1. 1. 2025 je zberný dvor na Partizánskej ulici otvorený v stredu a v sobotu.",
    paragraphs: [
      "Mestský podnik služieb Žarnovica s.r.o. oznamuje občanom mesta Žarnovica, ktorí sú poplatníkmi na území mesta Žarnovica, že od 1. 1. 2025 bude zberný dvor na Partizánskej ulici 1043/84 otvorený dva dni v týždni:",
      "streda od 6:00 do 16:30 hod.",
      "sobota od 8:00 do 12:00 hod.",
      "Na zbernom dvore sa budú zbierať od občanov mesta nasledovné druhy komunálnych odpadov:",
    ],
    list: [
      "objemný odpad (20 03 07)",
      "drobný stavebný odpad (20 03 08) — spoplatnený 0,20 € za kilogram odpadu v zmysle VZN č. 10/2024",
      "oddelene zbierané zložky komunálneho odpadu z domácností s obsahom nebezpečných látok",
      "elektroodpad",
      "biologicky rozložiteľný odpad zo záhrad — konáre, lístie, tráva (20 02 01)",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/100204/otvaracia-doba",
  },
  {
    slug: "hladame-majitelov-zbernych-nadob",
    title: "Hľadáme majiteľov niektorých zberných nádob",
    date: "2024-10-15",
    dateLabel: "15. 10. 2024",
    excerpt:
      "Kompletizujeme údaje o zberných nádobách. 36 čipov z 1 519 sa zatiaľ nepodarilo priradiť.",
    paragraphs: [
      "Stále kompletizujeme údaje o zberných nádobách a niekoľko nádob sa ešte nepodarilo identifikovať.",
      "V uplynulých mesiacoch sme umiestnili identifikačné čipy na takmer všetky odpadové nádoby v meste, za účelom prípravy na množstvový zber komunálneho odpadu. V priebehu leta sme pokračovali s priradením jednotlivých čipov ku konkrétnym obyvateľom a nehnuteľnostiam. Aktuálne máme začipovaných a priradených viac ako 1 480 ks nádob, respektíve kontajnerov.",
      "Niekoľko posledných čipov sa napriek snahe nepodarilo priradiť k poplatníkovi či nehnuteľnosti — spolu 36 ks z celkového počtu 1 519 zberných nádob. Poplatníci nádoby s čipom vykladajú veľmi sporadicky, dokonca niektoré ešte vôbec neboli na výsyp vyložené. Druhou možnosťou je, že nádoba sa už nepoužíva, ale čip nebol vrátený.",
      "Ak máte na svojej zbernej nádobe niektoré z uvedených čísiel, kontaktujte nás telefonicky na 0911 191 204 alebo e-mailom na pentekova@mspszc.sk.",
    ],
    chips: unidentifiedChips,
    sourceUrl:
      "https://www.mspszc.sk/novinka/95238/hladame-majitelov-niektorych-zbernych-nadob",
  },
  {
    slug: "dovody-nevysypania",
    title: "Dôvody na nevysypanie smetnej nádoby",
    date: "2024-09-18",
    dateLabel: "18. 9. 2024",
    excerpt:
      "Nádoba sa nevyklopí, ak nie je včas vyložená, je preťažená, poškodená, bez čipu alebo k nej nie je prístup.",
    paragraphs: [
      "Mestský podnik služieb Žarnovica s.r.o. oznamuje občanom bývajúcim v individuálnej bytovej výstavbe, že pri zvoze komunálneho odpadu nebude vysypaná smetná nádoba z nasledovných dôvodov. Občanovi bude pri smetnej nádobe zanechané písomné oznámenie o dôvode jej nevysypania.",
    ],
    list: [
      "smetná nádoba nebola v deň zvozu včas vyložená (čas vyloženia 6:00), respektíve bola uzamknutá",
      "odpad v smetnej nádobe bol silne utlačený a nedal sa dostatočne alebo vôbec vysypať",
      "smetná nádoba bola preťažená alebo obsahovala ťažký, nevhodný odpad",
      "smetná nádoba je pokazená (odhnité dno, pokazený poklop, zlomené alebo zhrdzavené kolieska)",
      "prístup k smetnej nádobe bol znemožnený prekážkou, napríklad zaparkovaným vozidlom, rozkopávkou alebo neodhrnutým snehom",
      "smetná nádoba bola od zberného vozidla vzdialená viac ako 10 m",
      "smetná nádoba obsahovala horúci alebo tlejúci popol",
      "odpad v smetnej nádobe bol zamrznutý a nedal sa vysypať",
      "v nádobe sa nachádza biologicky rozložiteľný odpad",
      "smetná nádoba nemá namontovaný príslušný čip",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/93573/dovody-na-nevysypanie-smetnej-nadoby",
  },
  {
    slug: "zmeny-pri-zbere",
    title: "Zmeny pri zbere komunálneho odpadu",
    date: "2024-03-05",
    dateLabel: "5. 3. 2024",
    excerpt:
      "Od 1. 4. 2024 sa vysýpajú len začipované nádoby na zmesový komunálny odpad. Vrecia pri nádobách sa neberú.",
    paragraphs: [
      "Nezačipované zberné nádoby na zmesový komunálny odpad sa od 1. 4. 2024 už nebudú vysýpať. Takisto sa nebudú brať ani vrecia s odpadom uložené pri nádobách.",
      "V roku 2023 sa v Žarnovici vykonalo pre obyvateľov bezplatné čipovanie zberných nádob na zmesový komunálny odpad za účelom ich identifikácie a evidencie. Cieľom je príprava na prechod z paušálneho poplatku na množstvový zber.",
      "Ak nemáte začipovanú nádobu, podľa oznamu je potrebné túto skutočnosť telefonicky nahlásiť na čísle 045/681 21 54 alebo 0911 191 204 a dohodnúť si montáž čipu. Od januára 2024 je táto služba spoplatnená sumou 2,40 €.",
      "Novú zbernú nádobu bolo podľa toho istého oznamu možné zakúpiť spolu s čipom na adrese Partizánska ulica 1043/84, 966 81 Žarnovica, v pracovných dňoch od 6:00 do 14:00. Každú ďalšiu nádobu je potrebné dať začipovať.",
    ],
    sourceUrl: "https://www.mspszc.sk/novinka/80912/zmeny-pri-zbere-komunalneho-odpadu",
  },
  {
    slug: "zeleny-a-nebezpecny-odpad",
    title: "Nové možnosti zberu zeleného a nebezpečného odpadu",
    date: "2023-07-13",
    dateLabel: "13. 7. 2023",
    excerpt:
      "Od 1. 8. 2023 môžu obyvatelia Žarnovice odovzdávať záhradný zelený odpad a nebezpečný odpad na zbernom dvore.",
    paragraphs: [
      "Od 1. augusta 2023 môžu občania s trvalým pobytom v Žarnovici odovzdávať zelený odpad zo svojich záhrad — trávu, lístie a konáre z orezávania a strihania stromov a kríkov — na zbernom dvore Mestského podniku služieb Žarnovica, s.r.o., Partizánska 1043/84, a to každú stredu od 6:00 do 16:30.",
      "Konáre je potrebné priniesť upravené a zviazané na manipulačnú dĺžku 1,5 až 2 m, trávu a lístie vo vreciach.",
      "Zároveň bolo od 1. augusta 2023 počas pracovných dní možné odovzdať aj odpad z domácností s obsahom nebezpečných látok, napríklad zvyšky farieb, odpadové oleje a elektroodpad. Aktuálny režim zberného dvora od 1. 1. 2025 je uvedený v ozname o otváracej dobe.",
    ],
    sourceUrl:
      "https://www.mspszc.sk/novinka/58847/nove-moznosti-zberu-biologicky-rozlozitelneho-zeleneho-odpadu-a-nebezpecneho-odpadu",
  },
];

export function getAnnouncement(slug: string) {
  return announcements.find((item) => item.slug === slug);
}

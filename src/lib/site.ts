export const company = {
  name: "Mestský podnik služieb Žarnovica",
  legalName: "Mestský podnik služieb Žarnovica s.r.o.",
  street: "Partizánska ulica 1043/84",
  postalCode: "966 81",
  city: "Žarnovica",
  phoneDisplay: "+421 903 506 676",
  phoneTel: "+421903506676",
  email: "mspszc@mspszc.sk",
  ico: "44 299 311",
  dic: "2022649431",
  vatId: "SK2022649431",
  iban: "SK23 0200 0000 0024 8498 0453",
  registry:
    "Obchodný register Okresného súdu Banská Bystrica, oddiel Sro, vložka číslo 15162/S",
  procurementEmail: "obstaravanie@mspszc.sk",
} as const;

/**
 * Building Partizánska 1043/84, verified in OpenStreetMap as way 174342990
 * (house number 1043/84, postcode 966 81, Žarnovica). This is not the town hall.
 */
export const hqLocation = {
  lat: 48.4907126,
  lon: 18.7007508,
  osmWayId: 174342990,
} as const;

export function hqMapEmbedSrc() {
  const { lat, lon } = hqLocation;
  const bbox = [lon - 0.0065, lat - 0.0042, lon + 0.0065, lat + 0.0042].map((n) => n.toFixed(6)).join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
}

export function hqDirectionsHref() {
  const { lat, lon } = hqLocation;
  return `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=;${lat},${lon}`;
}

export const yard = {
  place: "Zberný dvor, Partizánska ulica 1043/84, Žarnovica",
  since: "1. 1. 2025",
  hours: [
    { day: "Streda", hours: "6:00 – 16:30" },
    { day: "Sobota", hours: "8:00 – 12:00" },
  ],
  waste: [
    "objemný odpad (20 03 07)",
    "drobný stavebný odpad (20 03 08) — 0,20 € za kilogram podľa VZN č. 10/2024",
    "oddelene zbierané zložky komunálneho odpadu z domácností s obsahom nebezpečných látok",
    "elektroodpad",
    "biologicky rozložiteľný odpad zo záhrad — konáre, lístie, tráva (20 02 01)",
  ],
} as const;

export const staff = [
  {
    name: "Ing. Peter Hós",
    role: "Konateľ",
    phone: "0903 506 676",
    tel: "+421903506676",
    email: "hos@mspszc.sk",
  },
  {
    name: "Ľuboš Ziman",
    role: "Technický riaditeľ",
    phone: "0911 815 580",
    tel: "+421911815580",
    email: "ziman@mspszc.sk",
  },
  {
    name: "Mgr. Eva Tauchmanová",
    role: "Mzdy a personalistika, ekonomika",
    phone: "0911 806 722",
    tel: "+421911806722",
    email: "tauchmanova@mspszc.sk",
  },
  {
    name: "Andrea Halabrínová",
    role: "Odpadové hospodárstvo, centrum integrovanej zdravotnej starostlivosti, pohrebníctvo",
    phone: "0911 320 275",
    tel: "+421911320275",
    email: "halabrinova@mspszc.sk",
  },
  {
    name: "Ing. Karmen Kutková",
    role: "Doprava, sklady, mestský športový areál",
    phone: "0911 806 723",
    tel: "+421911806723",
    email: "kutkova@mspszc.sk",
  },
] as const;

export const activities = [
  "montáž, rekonštrukcia a údržba vyhradených elektrických zariadení",
  "podnikanie v oblasti nakladania s iným ako nebezpečným odpadom",
  "kúpa tovaru na účely jeho predaja konečnému spotrebiteľovi (maloobchod) alebo iným prevádzkovateľom živnosti (veľkoobchod) – predaj kukanádob a kontajnerov",
  "prípravné práce k realizácii stavby",
  "dokončovacie stavebné práce pri realizácii exteriérov a interiérov",
  "poskytovanie služieb v poľnohospodárstve a záhradníctve",
  "opracovanie drevnej hmoty a výroba komponentov z dreva",
  "čistiace a upratovacie práce",
  "správa trhových miest",
  "uskutočňovanie stavieb a ich zmien",
  "prenájom hnuteľných vecí",
  "osadzovanie a údržba dopravného značenia a inštalovanie dopravných značiek",
  "poskytovanie služieb v lesníctve",
  "prevádzkovanie pohrebiska – Žarnovica a Revištské Podzámčie",
  "vnútroštátna nákladná cestná doprava",
  "obstarávanie služieb spojených so správou bytového a nebytového fondu",
  "správa bytového a nebytového fondu",
  "maliarske, natieračské a sklenárske práce",
  "vedenie účtovníctva",
  "zváračské práce",
  "paličské práce",
  "práce so špeciálnymi mechanizmami",
  "demolácie, búracie práce, príprava staveniska, terénne úpravy",
  "betonárske práce (prístupové cesty, chodníky, spevnené plochy – ukladanie hotových betónových dielcov)",
] as const;

export const registers = [
  {
    label: "Obchodný register",
    href: "https://www.orsr.sk/vypis.asp?ID=133449&SID=3&P=0",
  },
  { label: "Finstat", href: "https://www.finstat.sk/44299311" },
  {
    label: "Register účtovných závierok",
    href: "https://www.registeruz.sk/cruz-public/domain/accountingentity/show/720898",
  },
  {
    label: "Register partnerov verejného sektora",
    href: "https://rpvs.gov.sk/rpvs/Partner/Partner/Detail/611",
  },
  {
    label: "Profil verejného obstarávateľa (ÚVO)",
    href: "https://www.uvo.gov.sk/vyhladavanie-profilov/detail/17930",
  },
  {
    label: "Zmluvy, objednávky a faktúry",
    href: "https://zmluvy.egov.sk/egov/contracts/orderBy:datum/direction:desc/place:299",
  },
] as const;

import { companyFiles, gdprFiles, priceFiles, wasteFiles, type HostedFile } from "./files";
import { fileTime } from "./format";

const labels: Record<string, string> = {
  "https://www.mspszc.sk/data/page/mspszc.sk/13805/cennik-prac-a-sluzieb-2025.pdf":
    "Cenník prác a služieb 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/13805/cennik-prac-a-sluzieb-na-rok-2025-dodatok.pdf":
    "Dodatok k cenníku 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/13805/cennik-prac-a-sluzieb-na-rok-2025-dodatok-c-2.pdf":
    "Dodatok č. 2 k cenníku 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/13805/cennik-prac-a-sluzieb-2026.pdf":
    "Cenník prác a služieb 2026",
  "https://www.mspszc.sk/data/page/mspszc.sk/13805/cennik-prac-a-sluzieb-na-rok-2026-dodatok-c-1.pdf":
    "Dodatok č. 1 k cenníku 2026",
  "https://www.mspszc.sk/data/page/mspszc.sk/13805/cennik-prac-a-sluzieb-2026-platny-od-1-3-2026.pdf":
    "Cenník platný od 1. 3. 2026",
  "/dokumenty/cennik-2026-od-1-4-2026.pdf": "Cenník platný od 1. 4. 2026",
  "/dokumenty/cennik-2026-od-16-11-2026.pdf": "Cenník platný od 16. 11. 2026",

  "https://www.mspszc.sk/data/page/mspszc.sk/13402/smernica-kriminalita.pdf": "Smernica – kriminalita",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/smernica-staznosti.pdf":
    "Smernica o vybavovaní sťažností",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/rozhodnutia-ou-zp-zc.zip": "Rozhodnutia OU ZP ZC",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/trhovy-poriadok.pdf": "Trhový poriadok",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/prevadzkovy-poriadok-pohrebisk.pdf":
    "Prevádzkový poriadok pohrebísk",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/operacny-plan-zu-2024-2025.pdf":
    "Operačný plán zimnej údržby 2024–2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/operacny-plan-zu-2025-2026.pdf":
    "Operačný plán zimnej údržby 2025–2026",
  "/dokumenty/operacny-plan-zimnej-udrzby-2026-2027.pdf": "Operačný plán zimnej údržby 2026–2027",

  "/dokumenty/zvozovy-kalendar-zarnovica-2026.pdf": "Zvozový kalendár 2026 – mesto Žarnovica",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/harmonogram-odvozu-komunalneho-odpadu-pre-rok-2023.pdf":
    "Harmonogram odvozu komunálneho odpadu 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/1-3-zberovy-kalendar-2023-pre-zarnovicu.pdf":
    "Zberový kalendár 2023 pre Žarnovicu",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/1-2-kalendar-okienkovy-pre-msps-na-rok-2023.pdf":
    "Kalendár okienkový 2023",

  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-llq-2024.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – II. štvrťrok 2024",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-lvq-2025.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – IV. štvrťrok 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-lllq-2025.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – III. štvrťrok 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-llq-2025.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – II. štvrťrok 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/priloha-c-7-za-1q2025.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – I. štvrťrok 2025",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015-z-z-2-polrok-2024.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – 2. polrok 2024",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-ivq-2025.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – IV. štvrťrok 2024",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-lllq-2024.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – III. štvrťrok 2024",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-1-polrok-2024.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – 1. polrok 2024",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/20220602_5420640-2-ozv.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 (31. 8. 2022)",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-lq-2024.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – I. štvrťrok 2024",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/2-polrok-2023.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – 2. polrok 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015z-z-iv-q-2023.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – IV. štvrťrok 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/iii-q-2023.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – III. štvrťrok 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015-z-z-ll-q-2023.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – II. štvrťrok 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejjnovane-udaje-podla-vyhlasky-373-2015-z-z-za-1-polrok-2023.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – 1. polrok 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015-z-z-1q2023.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 – I. štvrťrok 2023",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-3732015-z-z.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 (28. 2. 2023)",
  "https://www.mspszc.sk/data/page/mspszc.sk/11222/zverejnovane-udaje-podla-vyhlasky-373-2015-z-z.pdf":
    "Zverejňované údaje podľa vyhl. 373/2015 (30. 11. 2022)",

  "https://www.mspszc.sk/data/page/mspszc.sk/22227/19_informacna-povinnost_uchadzaci-o-zamestnanie_mps-zarnovica.pdf":
    "Informačná povinnosť – uchádzači o zamestnanie",
  "https://www.mspszc.sk/data/page/mspszc.sk/22227/15_informacna-povinnost-_kamerovy-system_mps-zarnovica.pdf":
    "Informačná povinnosť – kamerový systém",
  "https://www.mspszc.sk/data/page/mspszc.sk/22227/18_informacna-povinnost_klineti-a-zmluvni-partneri_mps-zarnovica.pdf":
    "Informačná povinnosť – klienti a zmluvní partneri",
  "https://www.mspszc.sk/data/page/mspszc.sk/22227/17a_-informacna-povinnost_web_-mps-zarnovica.pdf":
    "Informačná povinnosť – web",
  "https://www.mspszc.sk/data/page/mspszc.sk/22227/11_informacna-povinnost-_zamestnanci_mps-zarnovica.pdf":
    "Informačná povinnosť – zamestnanci",
};

export function fileLabel(file: HostedFile) {
  return labels[file.href] ?? file.name;
}

export function byDateDesc(files: readonly HostedFile[]) {
  return [...files].sort((a, b) => fileTime(b.date) - fileTime(a.date));
}

export function groupByYear(files: readonly HostedFile[]) {
  const groups = new Map<string, HostedFile[]>();
  for (const file of byDateDesc(files)) {
    const year = file.date.split(".").at(-1)?.trim() || "Ostatné";
    const list = groups.get(year) ?? [];
    list.push(file);
    groups.set(year, list);
  }
  return [...groups.entries()];
}

export const currentPriceList = priceFiles.find((file) => file.href === "/dokumenty/cennik-2026-od-16-11-2026.pdf");
export const archivedPriceLists = byDateDesc(
  priceFiles.filter((file) => file.href !== currentPriceList?.href),
);

export const currentCalendar = wasteFiles.find(
  (file) => file.href === "/dokumenty/zvozovy-kalendar-zarnovica-2026.pdf",
);
export const olderCalendars = byDateDesc(
  wasteFiles.filter((file) => /kalend[aá]r|harmonogram/i.test(file.name) && file.href !== currentCalendar?.href),
);
export const disclosureFiles = byDateDesc(
  wasteFiles.filter((file) => file.href !== currentCalendar?.href && !olderCalendars.some((item) => item.href === file.href)),
);

const residentHrefs = new Set([
  "/dokumenty/operacny-plan-zimnej-udrzby-2026-2027.pdf",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/prevadzkovy-poriadok-pohrebisk.pdf",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/trhovy-poriadok.pdf",
]);

const directiveHrefs = new Set([
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/smernica-staznosti.pdf",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/smernica-kriminalita.pdf",
  "https://www.mspszc.sk/data/page/mspszc.sk/13402/rozhodnutia-ou-zp-zc.zip",
]);

export const residentFiles = companyFiles.filter((file) => residentHrefs.has(file.href));
export const directiveFiles = companyFiles.filter((file) => directiveHrefs.has(file.href));
export const archiveCompanyFiles = byDateDesc(
  companyFiles.filter((file) => !residentHrefs.has(file.href) && !directiveHrefs.has(file.href)),
);

export const searchableDocuments: { group: string; file: HostedFile }[] = [
  ...residentFiles.map((file) => ({ group: "Pre obyvateľov", file })),
  ...directiveFiles.map((file) => ({ group: "Interné smernice", file })),
  ...archiveCompanyFiles.map((file) => ({ group: "Archív", file })),
  ...gdprFiles.map((file) => ({ group: "Ochrana osobných údajov", file })),
  ...priceFiles.map((file) => ({ group: "Cenníky", file })),
];

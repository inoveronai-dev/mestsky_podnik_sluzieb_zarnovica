export type SortingBin = {
  id: string;
  title: string;
  color: string;
  ink: string;
  yes: string[];
  no: string[];
};

export const sortingBins: SortingBin[] = [
  {
    id: "papier",
    title: "Papier",
    color: "#1d5fb4",
    ink: "#ffffff",
    yes: [
      "noviny",
      "časopisy",
      "letáky",
      "obálky",
      "listy",
      "stlačené krabice",
      "kartóny",
      "papierové obaly",
      "obaly so symbolom PAP",
    ],
    no: [
      "mokrý, mastný a znečistený papier",
      "voskovaný papier",
      "papierové vreckovky",
      "kuchynské utierky",
      "väzbové obaly kníh",
      "obaly od vajec",
      "rolky od toaletného papiera",
      "jednorazové plienky",
      "termopapier",
    ],
  },
  {
    id: "plasty",
    title: "Plasty",
    color: "#f2c200",
    ink: "#1f1b18",
    yes: [
      "stlačené PET fľaše",
      "plastové obaly od jedla",
      "obaly od čistiacich prostriedkov, šampónov a sprchových gélov",
      "tašky",
      "mikroténové vrecká",
      "fólie",
      "obaly so symbolmi PET, HDPE, LDPE, PP a PS",
    ],
    no: [
      "mastné obaly so zvyškami potravín",
      "obaly z chemických a nebezpečných látok",
      "linoleum",
      "žuvačky",
      "guma",
      "PVC",
      "molitan",
      "znečistený polystyrén z jedla",
      "plexisklo",
    ],
  },
  {
    id: "sklo",
    title: "Sklo",
    color: "#1f8a4c",
    ink: "#ffffff",
    yes: ["sklenené fľaše", "poháre", "črepy", "sklenené obaly so symbolom GL"],
    no: [
      "porcelán",
      "keramika",
      "tabuľové sklo",
      "zrkadlá",
      "plexisklo",
      "žiarovky",
      "žiarivky",
      "autosklo",
      "drôtosklo",
      "borosilikátové sklo",
    ],
  },
  {
    id: "kovy",
    title: "Kovy",
    color: "#c62828",
    ink: "#ffffff",
    yes: [
      "nápojové plechovky",
      "konzervy",
      "viečka od jogurtov",
      "čistý alobal",
      "viečka zaváracích pohárov",
      "obaly so symbolmi FE a ALU",
    ],
    no: [
      "kovové obaly od farieb, lepidiel, chemikálií a zubných pást",
      "väčšie kovové kusy patria na zberný dvor",
    ],
  },
  {
    id: "bio",
    title: "Bioodpad",
    color: "#7a4b26",
    ink: "#ffffff",
    yes: [
      "kvety",
      "štiepky",
      "piliny",
      "tráva",
      "malé konáre",
      "lístie",
      "burina",
      "slama",
      "popol",
      "odpad z ovocia a zeleniny",
      "zvyšky kávy a čaju",
      "škrupiny z vajec a orechov",
    ],
    no: [
      "živočíšny odpad",
      "mliečne a mäsové výrobky",
      "lesklý a pergamenový papier",
      "tetrapaky",
      "varená zelenina a ovocie",
      "ohorky",
      "vrecká z vysávača",
      "vlasy",
      "lieky",
      "výkaly zvierat",
    ],
  },
];

export const otherWaste = [
  { title: "Olej z varenia", text: "V nádobe ho odneste na čerpaciu stanicu Slovnaft." },
  { title: "Batérie", text: "Odneste ich na zberné miesta v predajniach." },
  { title: "Nepoužité lieky", text: "Odneste ich do lekárne." },
];

export type WasteHit = {
  bin: string;
  color: string;
  ink: string;
  fits: boolean;
  text: string;
};

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function searchWaste(query: string): WasteHit[] {
  const needle = fold(query.trim());
  if (needle.length < 2) return [];
  const hits: WasteHit[] = [];

  for (const bin of sortingBins) {
    for (const item of bin.yes) {
      if (fold(item).includes(needle)) {
        hits.push({ bin: bin.title, color: bin.color, ink: bin.ink, fits: true, text: item });
      }
    }
    for (const item of bin.no) {
      if (fold(item).includes(needle)) {
        hits.push({ bin: bin.title, color: bin.color, ink: bin.ink, fits: false, text: item });
      }
    }
  }

  for (const item of otherWaste) {
    if (fold(`${item.title} ${item.text}`).includes(needle)) {
      hits.push({ bin: "Ostatné", color: "#4a4541", ink: "#ffffff", fits: true, text: `${item.title}: ${item.text}` });
    }
  }

  return hits;
}

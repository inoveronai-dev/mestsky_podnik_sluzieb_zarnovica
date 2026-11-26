export const newsCategories = ["Odpad", "Zberný dvor", "Zimná údržba", "Služby", "Kariéra"] as const;

export type NewsCategory = (typeof newsCategories)[number];

const categoryBySlug: Record<string, NewsCategory> = {
  "operacny-plan-zimnej-udrzby-2026-2027": "Zimná údržba",
  "zberny-dvor-5-8-2026": "Zberný dvor",
  "hladame-vodica": "Kariéra",
  "opat-budeme-odvazat-komunalny-odpad": "Odpad",
  "praca-stiepkovacom": "Služby",
  "starostlivost-o-hroby": "Služby",
  "modernizacia-vozoveho-parku": "Služby",
  "otvaracia-doba-zberneho-dvora": "Zberný dvor",
  "hladame-majitelov-zbernych-nadob": "Odpad",
  "dovody-nevysypania": "Odpad",
  "zmeny-pri-zbere": "Odpad",
  "zeleny-a-nebezpecny-odpad": "Zberný dvor",
};

export function categoryOf(slug: string): NewsCategory {
  return categoryBySlug[slug] ?? "Služby";
}

export function isOlderThanYear(isoDate: string, now = new Date()) {
  const published = new Date(`${isoDate}T12:00:00`);
  const cutoff = new Date(now);
  cutoff.setFullYear(cutoff.getFullYear() - 1);
  return published < cutoff;
}

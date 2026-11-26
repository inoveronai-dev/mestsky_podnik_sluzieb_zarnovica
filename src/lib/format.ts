const prepositions = /(?<=\s|^)([AaIiKkOoSsUuVvZz])\s+/g;

/** Nezlomiteľná medzera za jednopísmenovou predložkou, aby neostala na konci riadka. */
export function sk(text: string) {
  return text.replace(prepositions, "$1\u00a0");
}

export function formatFileDate(value: string) {
  const [day, month, year] = value.split(".");
  if (!day || !month || !year) return value;
  return `${Number(day)}. ${Number(month)}. ${year.trim()}`;
}

export function fileTime(value: string) {
  const [day, month, year] = value.split(".").map((part) => Number(part));
  if (!year || !month || !day) return 0;
  return new Date(year, month - 1, day).getTime();
}

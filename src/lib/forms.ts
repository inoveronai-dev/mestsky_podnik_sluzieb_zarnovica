export type FieldErrors = Record<string, string>;

export type OrderValues = {
  email: string;
  name: string;
  phone: string;
  street: string;
  zip: string;
  city: string;
  ico: string;
  dic: string;
  vatId: string;
  service: string;
  message: string;
  consent: boolean;
  companyWebsite: string;
};

export type ReportValues = {
  name: string;
  email: string;
  phone: string;
  title: string;
  message: string;
  category: string;
  place: string;
  anonymize: boolean;
  consent: boolean;
  companyWebsite: string;
};

export const serviceOptions = [
  "Zber a odvoz odpadu",
  "Zberný dvor",
  "Údržba zelene a štiepkovanie",
  "Zimná údržba",
  "Starostlivosť o hroby",
  "Doprava a prenájom techniky",
  "Iné",
] as const;

export const serviceSlugs: Record<string, (typeof serviceOptions)[number]> = {
  odvoz: "Zber a odvoz odpadu",
  "zberny-dvor": "Zberný dvor",
  stiepkovanie: "Údržba zelene a štiepkovanie",
  zelen: "Údržba zelene a štiepkovanie",
  zimna: "Zimná údržba",
  hroby: "Starostlivosť o hroby",
  doprava: "Doprava a prenájom techniky",
  ine: "Iné",
};

export const reportCategories = [
  "Odpad a nádoby",
  "Zberný dvor",
  "Zeleň",
  "Zimná údržba",
  "Osvetlenie a rozhlas",
  "Cintorín",
  "Iné",
] as const;

export const serviceInfo: Record<string, { text: string; price?: string }> = {
  "Zber a odvoz odpadu": {
    text: "Zber, odvoz a triedenie komunálneho odpadu.",
  },
  "Zberný dvor": {
    text: "Drobný stavebný odpad sa na zbernom dvore váži.",
    price: "0,20 €/kg",
  },
  "Údržba zelene a štiepkovanie": {
    text: "Práce mobilným štiepkovačom v Žarnovici a okolí. Doprava mimo Žarnovice je 3,26 € s DPH za 1 km.",
    price: "50 € s DPH za začatú hodinu",
  },
  "Zimná údržba": {
    text: "Údržba miestnych komunikácií a chodníkov podľa operačného plánu 2026/2027.",
  },
  "Starostlivosť o hroby": {
    text: "Úprava hrobového miesta podľa rozsahu znečistenia. Bližšie informácie na 0911 320 275.",
    price: "Od 20 € do 50 €",
  },
  "Doprava a prenájom techniky": {
    text: "Rozsah a cenu určuje aktuálny cenník prác a služieb.",
  },
  Iné: {
    text: "Opíšte, čo potrebujete. Ozveme sa vám.",
  },
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function cleanText(value: string, max: number) {
  return value.replace(/\r/g, "").trim().slice(0, max);
}

function checkEmail(value: string, required: boolean, errors: FieldErrors, key: string) {
  const email = cleanText(value, 160);
  if (!email) {
    if (required) errors[key] = "Vyplňte e-mailovú adresu.";
    return;
  }
  if (!emailPattern.test(email)) {
    errors[key] = "E-mailová adresa nemá platný tvar.";
  }
}

function checkPhone(value: string, errors: FieldErrors) {
  const phone = cleanText(value, 40);
  if (!phone) {
    errors.phone = "Vyplňte telefónne číslo.";
    return;
  }
  if (digits(phone).length < 9) {
    errors.phone = "Telefónne číslo je príliš krátke.";
  }
}

export function validateOrder(input: OrderValues): FieldErrors {
  const errors: FieldErrors = {};
  checkEmail(input.email, true, errors, "email");
  checkPhone(input.phone, errors);
  if (!serviceOptions.includes(input.service as (typeof serviceOptions)[number])) {
    errors.service = "Vyberte službu.";
  }
  if (cleanText(input.name, 120).length < 2) {
    errors.name = "Vyplňte meno, aby sme vedeli, koho kontaktovať.";
  }
  if (cleanText(input.message, 5000).length < 10) {
    errors.message = "Napíšte, čo potrebujete, aspoň v jednej vete.";
  }
  const zip = cleanText(input.zip, 12);
  if (zip && digits(zip).length !== 5) {
    errors.zip = "PSČ zadajte ako päť číslic.";
  }
  const ico = cleanText(input.ico, 16);
  if (ico && digits(ico).length !== 8) {
    errors.ico = "IČO má 8 číslic.";
  }
  if (!input.consent) {
    errors.consent = "Na odoslanie je potrebný súhlas so spracovaním údajov.";
  }
  return errors;
}

export function validateReport(input: ReportValues): FieldErrors {
  const errors: FieldErrors = {};
  checkEmail(input.email, false, errors, "email");
  checkPhone(input.phone, errors);
  if (!reportCategories.includes(input.category as (typeof reportCategories)[number])) {
    errors.category = "Vyberte, čoho sa problém týka.";
  }
  if (cleanText(input.place, 160).length < 3) {
    errors.place = "Napíšte ulicu alebo miesto, kde to je.";
  }
  if (cleanText(input.title, 160).length < 3) {
    errors.title = "Napíšte stručne, o čo ide. Aspoň 3 znaky.";
  }
  if (cleanText(input.message, 5000).length < 10) {
    errors.message = "Opíšte problém aspoň v jednej vete.";
  }
  if (!input.consent) {
    errors.consent = "Na odoslanie je potrebný súhlas so spracovaním údajov.";
  }
  return errors;
}

export function isCompanyRecipient(email: string) {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  return domain === "mspszc.sk" || domain.endsWith(".mspszc.sk");
}

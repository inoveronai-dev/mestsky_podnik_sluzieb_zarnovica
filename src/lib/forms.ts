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
  anonymize: boolean;
  consent: boolean;
  companyWebsite: string;
};

export const serviceOptions = [
  "Zber a odvoz odpadu",
  "Zberný dvor",
  "Údržba zelene a štiepkovanie",
  "Starostlivosť o hroby",
  "Doprava a prenájom techniky",
  "Iné",
] as const;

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
  if (cleanText(input.message, 5000).length < 10) {
    errors.message = "Text objednávky musí mať aspoň 10 znakov.";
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
  if (cleanText(input.title, 160).length < 3) {
    errors.title = "Názov podnetu musí mať aspoň 3 znaky.";
  }
  if (cleanText(input.message, 5000).length < 10) {
    errors.message = "Opis podnetu musí mať aspoň 10 znakov.";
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

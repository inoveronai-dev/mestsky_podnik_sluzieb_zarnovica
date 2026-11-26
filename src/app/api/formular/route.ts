import { NextResponse } from "next/server";
import {
  cleanText,
  isCompanyRecipient,
  serviceOptions,
  validateOrder,
  validateReport,
  type OrderValues,
  type ReportValues,
} from "@/lib/forms";

export const runtime = "nodejs";

const notDelivered =
  "Správu sa nepodarilo odoslať a nič sme neuložili. Zavolajte na +421 903 506 676 alebo napíšte na mspszc@mspszc.sk.";

function flag(value: FormDataEntryValue | null) {
  return value === "1" || value === "on" || value === "true";
}

function text(form: FormData, key: string, max: number) {
  const value = form.get(key);
  return cleanText(typeof value === "string" ? value : "", max);
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Správu sa nepodarilo načítať. Skúste menšie prílohy." },
      { status: 400 },
    );
  }

  const kind = text(form, "kind", 20);
  const honeypot = text(form, "companyWebsite", 200);
  if (honeypot) {
    return NextResponse.json(
      { ok: false, message: "Správu sa nepodarilo odoslať." },
      { status: 400 },
    );
  }

  const files = form
    .getAll("images")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (kind === "report") {
    if (files.length > 3 || files.some((file) => file.size > 1_500_000)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Obrázky nespĺňajú limit. Správa sa neodoslala.",
          fields: { images: "Najviac 3 obrázky, každý do 1,5 MB." },
        },
        { status: 400 },
      );
    }
    if (files.some((file) => !["image/jpeg", "image/png"].includes(file.type))) {
      return NextResponse.json(
        {
          ok: false,
          message: "Nepodporovaný typ súboru. Správa sa neodoslala.",
          fields: { images: "Povolené sú len súbory JPG a PNG." },
        },
        { status: 400 },
      );
    }
  }

  let subject = "";
  let lines: string[] = [];
  let replyTo = "";

  if (kind === "order") {
    const input: OrderValues = {
      email: text(form, "email", 160),
      name: text(form, "name", 120),
      phone: text(form, "phone", 40),
      street: text(form, "street", 160),
      zip: text(form, "zip", 12),
      city: text(form, "city", 80),
      ico: text(form, "ico", 16),
      dic: text(form, "dic", 20),
      vatId: text(form, "vatId", 20),
      service: text(form, "service", 80),
      message: text(form, "message", 5000),
      consent: flag(form.get("consent")),
      companyWebsite: "",
    };
    if (input.service && !serviceOptions.includes(input.service as (typeof serviceOptions)[number])) {
      input.service = "";
    }
    const fields = validateOrder(input);
    if (Object.keys(fields).length > 0) {
      return NextResponse.json(
        { ok: false, message: "Skontrolujte vyznačené polia. Správa sa neodoslala.", fields },
        { status: 400 },
      );
    }
    replyTo = input.email;
    subject = "Objednávka služby z webu";
    lines = [
      "Nová objednávka z webového formulára.",
      "",
      `E-mail: ${input.email}`,
      `Meno: ${input.name || "—"}`,
      `Telefón: ${input.phone}`,
      `Služba: ${input.service || "—"}`,
      `Ulica: ${input.street || "—"}`,
      `PSČ: ${input.zip || "—"}`,
      `Obec: ${input.city || "—"}`,
      `IČO: ${input.ico || "—"}`,
      `DIČ: ${input.dic || "—"}`,
      `IČ DPH: ${input.vatId || "—"}`,
      "",
      "Text objednávky:",
      input.message,
    ];
  } else if (kind === "report") {
    const input: ReportValues = {
      name: text(form, "name", 120),
      email: text(form, "email", 160),
      phone: text(form, "phone", 40),
      title: text(form, "title", 160),
      message: text(form, "message", 5000),
      category: text(form, "category", 80),
      place: text(form, "place", 160),
      anonymize: flag(form.get("anonymize")),
      consent: flag(form.get("consent")),
      companyWebsite: "",
    };
    const fields = validateReport(input);
    if (Object.keys(fields).length > 0) {
      return NextResponse.json(
        { ok: false, message: "Skontrolujte vyznačené polia. Správa sa neodoslala.", fields },
        { status: 400 },
      );
    }
    replyTo = input.email;
    subject = `Podnet: ${input.title.replace(/\s+/g, " ")}`;
    lines = [
      "Nový podnet z webového formulára.",
      "",
      `Kategória: ${input.category || "—"}`,
      `Kde: ${input.place || "—"}`,
      `O čo ide: ${input.title}`,
      `Meno: ${input.name || "—"}`,
      `E-mail: ${input.email || "—"}`,
      `Telefón: ${input.phone}`,
      ...(input.anonymize ? ["Žiada anonymizovať meno pri prípadnom zverejnení."] : []),
      `Počet obrázkov: ${files.length}`,
      "",
      "Popis:",
      input.message,
    ];
  } else {
    return NextResponse.json(
      { ok: false, message: "Neznámy typ formulára. Správa sa neodoslala." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.FORM_FROM_EMAIL;
  const to = process.env.FORM_TO_EMAIL;
  if (!apiKey || !from || !to || isCompanyRecipient(to)) {
    return NextResponse.json({ ok: false, message: notDelivered }, { status: 503 });
  }

  const attachments = await Promise.all(
    files.map(async (file) => ({
      filename: file.name.replace(/[^\w.\-]+/g, "_").slice(0, 80) || "obrazok.jpg",
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
    })),
  );

  const payload: Record<string, unknown> = {
    from,
    to: [to],
    subject,
    text: lines.join("\n"),
  };
  if (replyTo) payload.reply_to = replyTo;
  if (attachments.length > 0) payload.attachments = attachments;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Správu sa nepodarilo doručiť. Skúste to neskôr alebo nás kontaktujte telefonicky.",
        },
        { status: 502 },
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Spojenie s odosielacou službou zlyhalo. Správa sa neodoslala.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      kind === "order"
        ? "Ďakujeme, objednávku sme prijali. Ozveme sa vám."
        : "Ďakujeme, podnet sme prijali. Ak budeme potrebovať doplniť info, zavoláme vám.",
  });
}

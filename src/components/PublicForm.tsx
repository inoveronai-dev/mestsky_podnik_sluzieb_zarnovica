"use client";

import { useId, useState } from "react";
import {
  serviceOptions,
  validateOrder,
  validateReport,
  type FieldErrors,
  type OrderValues,
  type ReportValues,
} from "@/lib/forms";

type Status =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const emptyOrder: OrderValues = {
  email: "",
  name: "",
  phone: "",
  street: "",
  zip: "",
  city: "",
  ico: "",
  dic: "",
  vatId: "",
  service: "",
  message: "",
  consent: false,
  companyWebsite: "",
};

const emptyReport: ReportValues = {
  name: "",
  email: "",
  phone: "",
  title: "",
  message: "",
  anonymize: true,
  consent: false,
  companyWebsite: "",
};

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {required ? <span className="text-brand"> *</span> : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-brand">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputClass =
  "w-full rounded-[9px] border border-line bg-white px-4 py-3 text-base text-ink outline-none";

export function PublicForm({ kind }: { kind: "order" | "report" }) {
  const uid = useId();
  const [order, setOrder] = useState<OrderValues>(emptyOrder);
  const [report, setReport] = useState<ReportValues>(emptyReport);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [files, setFiles] = useState<File[]>([]);

  const id = (name: string) => `${uid}-${name}`;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = kind === "order" ? validateOrder(order) : validateReport(report);
    if (kind === "report") {
      if (files.length > 3) nextErrors.images = "Môžete priložiť najviac 3 obrázky.";
      if (files.some((file) => file.size > 1_500_000)) {
        nextErrors.images = "Každý obrázok môže mať najviac 1,5 MB.";
      }
      if (files.some((file) => !["image/jpeg", "image/png"].includes(file.type))) {
        nextErrors.images = "Povolené sú len súbory JPG a PNG.";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ state: "error", message: "Skontrolujte vyznačené polia. Správa sa neodoslala." });
      return;
    }

    setStatus({ state: "loading" });
    const body = new FormData();
    body.set("kind", kind);
    const values = kind === "order" ? order : report;
    Object.entries(values).forEach(([key, value]) => {
      body.set(key, typeof value === "boolean" ? (value ? "1" : "") : value);
    });
    files.forEach((file) => body.append("images", file));

    try {
      const response = await fetch("/api/formular", { method: "POST", body });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; fields?: FieldErrors }
        | null;
      if (!response.ok || !data?.ok) {
        if (data?.fields) setErrors(data.fields);
        setStatus({
          state: "error",
          message:
            data?.message ||
            "Správu sa nepodarilo odoslať. Skúste to neskôr alebo nás kontaktujte telefonicky.",
        });
        return;
      }
      setStatus({
        state: "success",
        message: data.message || "Správa bola odoslaná.",
      });
      setOrder(emptyOrder);
      setReport(emptyReport);
      setFiles([]);
    } catch {
      setStatus({
        state: "error",
        message: "Spojenie zlyhalo. Správa sa neodoslala.",
      });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-3xl border border-line bg-white p-6">
        <h2 className="text-xl font-extrabold">Správa bola odoslaná</h2>
        <p className="mt-2 text-muted">{status.message}</p>
      </div>
    );
  }

  const err = (name: string) => errors[name];

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-white p-5 sm:p-7" aria-busy={status.state === "loading"}>
      <p className="text-sm text-muted">
        Polia označené <span className="text-brand">*</span> sú povinné. Správu odošleme len vtedy, keď je
        doručenie skutočne nastavené. Inak sa nič neuloží a uvidíte chybu.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {kind === "order" ? (
          <>
            <Field id={id("email")} label="E-mail" required error={err("email")}>
              <input id={id("email")} name="email" type="email" autoComplete="email" value={order.email} aria-invalid={Boolean(err("email"))} aria-describedby={err("email") ? `${id("email")}-error` : undefined} className={inputClass} onChange={(event) => setOrder({ ...order, email: event.target.value })} />
            </Field>
            <Field id={id("name")} label="Meno" error={err("name")}>
              <input id={id("name")} name="name" autoComplete="name" value={order.name} className={inputClass} onChange={(event) => setOrder({ ...order, name: event.target.value })} />
            </Field>
            <Field id={id("phone")} label="Tel. číslo" required error={err("phone")}>
              <input id={id("phone")} name="phone" type="tel" autoComplete="tel" value={order.phone} aria-invalid={Boolean(err("phone"))} aria-describedby={err("phone") ? `${id("phone")}-error` : undefined} className={inputClass} onChange={(event) => setOrder({ ...order, phone: event.target.value })} />
            </Field>
            <Field id={id("service")} label="Služba" error={err("service")}>
              <select id={id("service")} name="service" value={order.service} className={inputClass} onChange={(event) => setOrder({ ...order, service: event.target.value })}>
                <option value="">Vyberte, ak viete</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field id={id("street")} label="Ulica" error={err("street")}>
              <input id={id("street")} name="street" autoComplete="street-address" value={order.street} className={inputClass} onChange={(event) => setOrder({ ...order, street: event.target.value })} />
            </Field>
            <Field id={id("zip")} label="PSČ" error={err("zip")}>
              <input id={id("zip")} name="zip" inputMode="numeric" autoComplete="postal-code" value={order.zip} aria-invalid={Boolean(err("zip"))} aria-describedby={err("zip") ? `${id("zip")}-error` : undefined} className={inputClass} onChange={(event) => setOrder({ ...order, zip: event.target.value })} />
            </Field>
            <Field id={id("city")} label="Obec" error={err("city")}>
              <input id={id("city")} name="city" autoComplete="address-level2" value={order.city} className={inputClass} onChange={(event) => setOrder({ ...order, city: event.target.value })} />
            </Field>
            <Field id={id("ico")} label="IČO" error={err("ico")}>
              <input id={id("ico")} name="ico" value={order.ico} aria-invalid={Boolean(err("ico"))} aria-describedby={err("ico") ? `${id("ico")}-error` : undefined} className={inputClass} onChange={(event) => setOrder({ ...order, ico: event.target.value })} />
            </Field>
            <Field id={id("dic")} label="DIČ" error={err("dic")}>
              <input id={id("dic")} name="dic" value={order.dic} className={inputClass} onChange={(event) => setOrder({ ...order, dic: event.target.value })} />
            </Field>
            <Field id={id("vatId")} label="IČ DPH" error={err("vatId")}>
              <input id={id("vatId")} name="vatId" value={order.vatId} className={inputClass} onChange={(event) => setOrder({ ...order, vatId: event.target.value })} />
            </Field>
            <div className="sm:col-span-2">
              <Field id={id("message")} label="Text objednávky" required error={err("message")}>
                <textarea id={id("message")} name="message" required rows={6} value={order.message} aria-invalid={Boolean(err("message"))} aria-describedby={err("message") ? `${id("message")}-error` : undefined} className="w-full rounded-3xl border border-line bg-white px-4 py-3 text-base outline-none" onChange={(event) => setOrder({ ...order, message: event.target.value })} />
              </Field>
            </div>
          </>
        ) : (
          <>
            <Field id={id("name")} label="Meno" error={err("name")}>
              <input id={id("name")} name="name" autoComplete="name" value={report.name} className={inputClass} onChange={(event) => setReport({ ...report, name: event.target.value })} />
            </Field>
            <Field id={id("email")} label="E-mail" error={err("email")}>
              <input id={id("email")} name="email" type="email" autoComplete="email" value={report.email} aria-invalid={Boolean(err("email"))} aria-describedby={err("email") ? `${id("email")}-error` : undefined} className={inputClass} onChange={(event) => setReport({ ...report, email: event.target.value })} />
            </Field>
            <Field id={id("phone")} label="Telefónne číslo" required error={err("phone")}>
              <input id={id("phone")} name="phone" type="tel" autoComplete="tel" required value={report.phone} aria-invalid={Boolean(err("phone"))} aria-describedby={err("phone") ? `${id("phone")}-error` : undefined} className={inputClass} onChange={(event) => setReport({ ...report, phone: event.target.value })} />
            </Field>
            <Field id={id("title")} label="Názov" required error={err("title")}>
              <input id={id("title")} name="title" required value={report.title} aria-invalid={Boolean(err("title"))} aria-describedby={err("title") ? `${id("title")}-error` : undefined} className={inputClass} onChange={(event) => setReport({ ...report, title: event.target.value })} />
            </Field>
            <div className="sm:col-span-2">
              <Field id={id("message")} label="Otázka" required error={err("message")}>
                <textarea id={id("message")} name="message" required rows={6} value={report.message} aria-invalid={Boolean(err("message"))} aria-describedby={err("message") ? `${id("message")}-error` : undefined} className="w-full rounded-3xl border border-line bg-white px-4 py-3 text-base outline-none" onChange={(event) => setReport({ ...report, message: event.target.value })} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id={id("images")} label="Obrázky" error={err("images")}>
                <input
                  id={id("images")}
                  name="images"
                  type="file"
                  accept="image/jpeg,image/png"
                  multiple
                  aria-describedby={err("images") ? `${id("images")}-error` : `${id("images")}-hint`}
                  className="block w-full text-sm"
                  onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
                />
                <p id={`${id("images")}-hint`} className="mt-1 text-xs text-muted">
                  Najviac 3 súbory JPG alebo PNG, každý do 1,5 MB.
                </p>
              </Field>
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" className="mt-1 h-4 w-4" checked={report.anonymize} onChange={(event) => setReport({ ...report, anonymize: event.target.checked })} />
                <span>Anonymizovať na prípadnom zverejnení moje meno. Kontaktné údaje ostanú v správe pre vybavenie podnetu.</span>
              </label>
            </div>
          </>
        )}
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Webová stránka
          <input tabIndex={-1} autoComplete="off" value={kind === "order" ? order.companyWebsite : report.companyWebsite} onChange={(event) => kind === "order" ? setOrder({ ...order, companyWebsite: event.target.value }) : setReport({ ...report, companyWebsite: event.target.value })} />
        </label>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4"
            checked={kind === "order" ? order.consent : report.consent}
            aria-invalid={Boolean(err("consent"))}
            onChange={(event) =>
              kind === "order"
                ? setOrder({ ...order, consent: event.target.checked })
                : setReport({ ...report, consent: event.target.checked })
            }
          />
          <span>
            Súhlasím so spracovaním uvedených údajov len na vybavenie tejto{" "}
            {kind === "order" ? "objednávky" : "správy"}. <span className="text-brand">*</span>
          </span>
        </label>
        {err("consent") ? <p className="mt-1 text-sm text-brand">{err("consent")}</p> : null}
      </div>

      {status.state === "error" ? (
        <p role="alert" className="mt-4 rounded-2xl bg-[#fff1f1] px-4 py-3 text-sm text-brand-dark">
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status.state === "loading"}
        className="mt-5 inline-flex rounded-[9px] bg-brand px-6 py-3 text-sm font-bold text-white hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70"
      >
        {status.state === "loading" ? "Odosielam…" : kind === "order" ? "Odoslať objednávku" : "Odoslať podnet"}
      </button>
    </form>
  );
}

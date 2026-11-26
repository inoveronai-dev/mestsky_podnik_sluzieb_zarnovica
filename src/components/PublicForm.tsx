"use client";

import { useEffect, useId, useState } from "react";
import {
  reportCategories,
  serviceInfo,
  serviceOptions,
  validateOrder,
  validateReport,
  type FieldErrors,
  type OrderValues,
  type ReportValues,
} from "@/lib/forms";
import { shrinkPhoto } from "@/lib/shrink-image";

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
  category: "",
  place: "",
  anonymize: false,
  consent: false,
  companyWebsite: "",
};

const inputClass = "h-14 w-full rounded-xl border-2 border-line bg-white px-4 text-[18px] text-ink outline-none transition-colors hover:border-asphalt/40 focus:border-asphalt focus:ring-4 focus:ring-gold/60";
const areaClass = "py-3 w-full rounded-xl border-2 border-line bg-white px-4 text-[18px] text-ink outline-none transition-colors hover:border-asphalt/40 focus:border-asphalt focus:ring-4 focus:ring-gold/60";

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
      <label htmlFor={id} className="font-bold">
        {label}
        {required ? <span className="text-brand"> *</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-brand">{error}</p>
      ) : null}
    </div>
  );
}

export function PublicForm({ kind, initialService = "" }: { kind: "order" | "report"; initialService?: string }) {
  const uid = useId();
  const [order, setOrder] = useState<OrderValues>({ ...emptyOrder, service: initialService });
  const [report, setReport] = useState<ReportValues>(emptyReport);
  const [asCompany, setAsCompany] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [files, setFiles] = useState<File[]>([]);
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: string) => errors[name];

  useEffect(() => {
    if (!initialService) return;
    setOrder((current) => ({ ...current, service: initialService }));
  }, [initialService]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextOrder = asCompany ? order : { ...order, ico: "", dic: "", vatId: "" };
    const nextErrors = kind === "order" ? validateOrder(nextOrder) : validateReport(report);

    if (kind === "report") {
      if (files.length > 3) nextErrors.images = "Môžete priložiť najviac 3 fotky.";
      if (files.some((file) => file.size > 1_500_000)) {
        nextErrors.images = "Fotka je aj po zmenšení väčšia ako 1,5 MB. Skúste inú.";
      }
      if (files.some((file) => file.type !== "image/jpeg" && file.type !== "image/png")) {
        nextErrors.images = "Povolené sú len fotky JPG a PNG.";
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
    const values = kind === "order" ? nextOrder : report;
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
          message: data?.message || "Správu sa nepodarilo odoslať. Zavolajte na +421 903 506 676.",
        });
        return;
      }
      setStatus({
        state: "success",
        message:
          kind === "order"
            ? "Ďakujeme, objednávku sme prijali. Ozveme sa vám."
            : "Ďakujeme, podnet sme prijali. Ak budeme potrebovať doplniť info, zavoláme vám.",
      });
      setOrder({ ...emptyOrder, service: initialService });
      setReport(emptyReport);
      setFiles([]);
      setAsCompany(false);
    } catch {
      setStatus({ state: "error", message: "Spojenie zlyhalo. Správa sa neodoslala. Skúste to ešte raz alebo zavolajte." });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="rounded-[28px] bg-white p-6 ring-1 ring-line sm:p-10">
        <h2 className="text-3xl lg:text-4xl">Ďakujeme</h2>
        <p className="measure mt-3">{status.message}</p>
      </div>
    );
  }

  const described = (name: string) => (err(name) ? { "aria-invalid": true as const, "aria-describedby": `${id(name)}-error` } : {});
  const info = serviceInfo[order.service];

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[28px] bg-white p-5 ring-1 ring-line sm:p-10" aria-busy={status.state === "loading"}>
      <p className="text-sm text-muted">
        Polia označené <span className="text-brand">*</span> sú povinné.
      </p>
      {status.state === "error" ? (
        <p role="alert" className="mt-4 rounded-xl bg-[#fff1f1] px-4 py-3 text-sm font-semibold text-brand-dark">{status.message}</p>
      ) : null}

      {kind === "order" ? (
        <div className="mt-6 space-y-8">
          <fieldset>
            <legend className="display text-2xl font-bold">1. Čo potrebujete</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-describedby={err("service") ? `${id("service")}-error` : undefined}>
              {serviceOptions.map((option) => {
                const selected = order.service === option;
                return (
                  <label key={option} className={`flex min-h-12 cursor-pointer items-center rounded-xl border-2 px-4 py-3 font-bold has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold ${selected ? "border-asphalt bg-gold-soft text-ink" : "border-line bg-white hover:border-asphalt/40"}`}>
                    <input
                      type="radio"
                      name="service"
                      className="sr-only"
                      value={option}
                      checked={selected}
                      onChange={() => setOrder({ ...order, service: option })}
                    />
                    {option}
                  </label>
                );
              })}
            </div>
            {err("service") ? <p id={`${id("service")}-error`} className="mt-2 text-sm font-semibold text-brand">{err("service")}</p> : null}
            {info ? (
              <p className="mt-3 rounded-xl bg-gold-soft px-4 py-3">
                {info.text}
                {info.price ? <span className="mt-1 block text-lg font-extrabold text-brand">{info.price}</span> : null}
                <span className="mt-1 block text-sm text-muted">Záväzné sú ceny v aktuálnom cenníku.</span>
              </p>
            ) : null}
            <div className="mt-4">
              <Field id={id("message")} label="Čo máme urobiť" required error={err("message")}>
                <textarea id={id("message")} name="message" rows={5} value={order.message} {...described("message")} className={areaClass} onChange={(event) => setOrder({ ...order, message: event.target.value })} />
              </Field>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="display text-2xl font-bold">2. Kde</legend>
            <Field id={id("street")} label="Ulica a číslo" error={err("street")}>
              <input id={id("street")} autoComplete="street-address" value={order.street} className={inputClass} onChange={(event) => setOrder({ ...order, street: event.target.value })} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id={id("zip")} label="PSČ" error={err("zip")}>
                <input id={id("zip")} inputMode="numeric" autoComplete="postal-code" value={order.zip} {...described("zip")} className={inputClass} onChange={(event) => setOrder({ ...order, zip: event.target.value })} />
              </Field>
              <Field id={id("city")} label="Obec" error={err("city")}>
                <input id={id("city")} autoComplete="address-level2" value={order.city} className={inputClass} onChange={(event) => setOrder({ ...order, city: event.target.value })} />
              </Field>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="display text-2xl font-bold">3. Kontakt na vás</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id={id("name")} label="Meno" required error={err("name")}>
                <input id={id("name")} autoComplete="name" value={order.name} {...described("name")} className={inputClass} onChange={(event) => setOrder({ ...order, name: event.target.value })} />
              </Field>
              <Field id={id("phone")} label="Telefón" required error={err("phone")}>
                <input id={id("phone")} type="tel" autoComplete="tel" value={order.phone} {...described("phone")} className={inputClass} onChange={(event) => setOrder({ ...order, phone: event.target.value })} />
              </Field>
            </div>
            <Field id={id("email")} label="E-mail" required error={err("email")}>
              <input id={id("email")} type="email" autoComplete="email" value={order.email} {...described("email")} className={inputClass} onChange={(event) => setOrder({ ...order, email: event.target.value })} />
            </Field>
            <label className="flex min-h-12 items-center gap-3 font-semibold">
              <input type="checkbox" className="h-5 w-5 accent-[#b8121b]" checked={asCompany} onChange={(event) => setAsCompany(event.target.checked)} />
              Objednávam ako firma
            </label>
            {asCompany ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <Field id={id("ico")} label="IČO" error={err("ico")}>
                  <input id={id("ico")} value={order.ico} {...described("ico")} className={inputClass} onChange={(event) => setOrder({ ...order, ico: event.target.value })} />
                </Field>
                <Field id={id("dic")} label="DIČ" error={err("dic")}>
                  <input id={id("dic")} value={order.dic} className={inputClass} onChange={(event) => setOrder({ ...order, dic: event.target.value })} />
                </Field>
                <Field id={id("vatId")} label="IČ DPH" error={err("vatId")}>
                  <input id={id("vatId")} value={order.vatId} className={inputClass} onChange={(event) => setOrder({ ...order, vatId: event.target.value })} />
                </Field>
              </div>
            ) : null}
          </fieldset>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <fieldset>
            <legend className="font-semibold">
              Kategória <span className="text-brand">*</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {reportCategories.map((category) => {
                const selected = report.category === category;
                return (
                  <label key={category} className={`inline-flex min-h-12 cursor-pointer items-center rounded-full border-2 px-4 font-bold has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold ${selected ? "border-asphalt bg-asphalt text-white" : "border-line bg-white hover:border-asphalt/40"}`}>
                    <input type="radio" name="category" className="sr-only" value={category} checked={selected} onChange={() => setReport({ ...report, category })} />
                    {category}
                  </label>
                );
              })}
            </div>
            {err("category") ? <p id={`${id("category")}-error`} className="mt-2 text-sm font-semibold text-brand">{err("category")}</p> : null}
          </fieldset>
          <Field id={id("place")} label="Kde to je? (ulica, miesto)" required error={err("place")}>
            <input id={id("place")} value={report.place} {...described("place")} className={inputClass} onChange={(event) => setReport({ ...report, place: event.target.value })} />
          </Field>
          <Field id={id("title")} label="O čo ide (stručne)" required error={err("title")}>
            <input id={id("title")} value={report.title} {...described("title")} className={inputClass} onChange={(event) => setReport({ ...report, title: event.target.value })} />
          </Field>
          <Field id={id("message")} label="Popis problému" required error={err("message")}>
            <textarea id={id("message")} rows={5} value={report.message} {...described("message")} className={areaClass} onChange={(event) => setReport({ ...report, message: event.target.value })} />
          </Field>
          <Field id={id("images")} label="Fotky" error={err("images")}>
            <input
              id={id("images")}
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              aria-describedby={err("images") ? `${id("images")}-error` : `${id("images")}-hint`}
              className="block w-full text-sm"
              onChange={async (event) => {
                const picked = Array.from(event.target.files ?? []);
                try {
                  const prepared = await Promise.all(picked.map((file) => shrinkPhoto(file)));
                  setFiles(prepared);
                  setErrors((current) => {
                    const next = { ...current };
                    delete next.images;
                    return next;
                  });
                } catch {
                  setFiles([]);
                  setErrors((current) => ({ ...current, images: "Fotku sa nepodarilo pripraviť. Skúste ju pridať ešte raz." }));
                }
              }}
            />
            <p id={`${id("images")}-hint`} className="mt-1 text-sm text-muted">
              Najviac 3 fotky. Z telefónu ich pred odoslaním zmenšíme, aby prešli limitom 1,5 MB.
            </p>
          </Field>
          <Field id={id("phone")} label="Telefón" required error={err("phone")}>
            <input id={id("phone")} type="tel" autoComplete="tel" value={report.phone} {...described("phone")} className={inputClass} onChange={(event) => setReport({ ...report, phone: event.target.value })} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={id("name")} label="Meno" error={err("name")}>
              <input id={id("name")} autoComplete="name" value={report.name} className={inputClass} onChange={(event) => setReport({ ...report, name: event.target.value })} />
            </Field>
            <Field id={id("email")} label="E-mail" error={err("email")}>
              <input id={id("email")} type="email" autoComplete="email" value={report.email} {...described("email")} className={inputClass} onChange={(event) => setReport({ ...report, email: event.target.value })} />
            </Field>
          </div>
        </div>
      )}

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Webová stránka
          <input
            tabIndex={-1}
            autoComplete="off"
            value={kind === "order" ? order.companyWebsite : report.companyWebsite}
            onChange={(event) =>
              kind === "order"
                ? setOrder({ ...order, companyWebsite: event.target.value })
                : setReport({ ...report, companyWebsite: event.target.value })
            }
          />
        </label>
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 accent-[#b8121b]"
            checked={kind === "order" ? order.consent : report.consent}
            aria-invalid={Boolean(err("consent"))}
            aria-describedby={err("consent") ? `${id("consent")}-error` : undefined}
            onChange={(event) =>
              kind === "order"
                ? setOrder({ ...order, consent: event.target.checked })
                : setReport({ ...report, consent: event.target.checked })
            }
          />
          <span>
            Súhlasím so spracovaním uvedených údajov len na vybavenie tejto {kind === "order" ? "objednávky" : "správy"}.{" "}
            <span className="text-brand">*</span>
          </span>
        </label>
        {err("consent") ? <p id={`${id("consent")}-error`} className="mt-1 text-sm font-semibold text-brand">{err("consent")}</p> : null}
      </div>

      <button
        type="submit"
        disabled={status.state === "loading"}
        className="mt-8 btn btn-primary w-full text-lg sm:w-auto sm:px-8 disabled:cursor-wait disabled:opacity-70"
      >
        {status.state === "loading" ? "Odosielam…" : kind === "order" ? "Odoslať objednávku" : "Odoslať podnet"}
      </button>
    </form>
  );
}

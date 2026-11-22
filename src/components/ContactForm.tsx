"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactSchema } from "@/lib/contactSchema";
import { SERVICE_VALUES } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { btn } from "./buttonStyles";

type Errors = Partial<Record<"name" | "phone" | "email" | "service" | "form", string>>;
const field = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-ink";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [service, setService] = useState("");
  const [clientType, setClientType] = useState("פרטי");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onSelect = (e: Event) => setService((e as CustomEvent<string>).detail);
    window.addEventListener("select-service", onSelect);
    return () => window.removeEventListener("select-service", onSelect);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      clientType,
      service,
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };
    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const f = parsed.error.flatten().fieldErrors;
      setErrors({ name: f.name?.[0], phone: f.phone?.[0], email: f.email?.[0], service: f.service?.[0] });
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(raw) });
      if (!res.ok) throw new Error(String(res.status));
      trackEvent("contact_form_submit_success");
      setStatus("success");
      formRef.current?.reset();
      setService("");
      setClientType("פרטי");
    } catch {
      trackEvent("contact_form_submit_error");
      setStatus("idle");
      setErrors({ form: "אירעה שגיאה בשליחה. נסו שוב או פנו אלינו בטלפון או בוואטסאפ." });
    }
  }

  const err = (id: keyof Errors) => (errors[id] ? <p id={`cf-${id}-err`} role="alert" className="mt-1 text-sm font-medium text-red-700">{errors[id]}</p> : null);
  const describe = (id: keyof Errors) => (errors[id] ? `cf-${id}-err` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
      {status === "success" && (
        <p role="status" className="rounded-xl bg-emerald-50 p-4 font-bold text-emerald-900">הפנייה התקבלה בהצלחה! ניצור איתכם קשר בהקדם האפשרי.</p>
      )}
      <div>
        <label htmlFor="cf-name" className="mb-1 block font-medium text-ink">שם מלא *</label>
        <input id="cf-name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={describe("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="cf-phone" className="mb-1 block font-medium text-ink">טלפון לחזרה *</label>
        <input id="cf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className={`${field} text-end`} aria-invalid={!!errors.phone} aria-describedby={describe("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-1 block font-medium text-ink">אימייל</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" dir="ltr" className={`${field} text-end`} aria-invalid={!!errors.email} aria-describedby={describe("email")} />
        {err("email")}
      </div>
      <fieldset>
        <legend className="mb-1 font-medium text-ink">סוג לקוח</legend>
        <div className="flex gap-2">
          {["פרטי", "עסקי"].map((t) => (
            <label key={t} className={`cursor-pointer rounded-full border px-5 py-2 font-medium has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${clientType === t ? "border-accent bg-accent text-white" : "border-slate-300 bg-white text-ink"}`}>
              <input type="radio" name="clientType" value={t} checked={clientType === t} onChange={() => setClientType(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="cf-service" className="mb-1 block font-medium text-ink">סוג השירות *</label>
        <select id="cf-service" name="service" value={service} onChange={(e) => setService(e.target.value)} className={field} aria-invalid={!!errors.service} aria-describedby={describe("service")}>
          <option value="">בחרו שירות</option>
          {SERVICE_VALUES.map((s) => (<option key={s} value={s}>{s}</option>))}
        </select>
        {err("service")}
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-1 block font-medium text-ink">תיאור קצר של התקלה או הצורך</label>
        <textarea id="cf-message" name="message" rows={4} className={field} />
      </div>
      <div aria-hidden="true" className="absolute -start-[9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {err("form")}
      <button type="submit" disabled={status === "sending"} className={`${btn.primary} w-full disabled:opacity-60`}>
        {status === "sending" ? "שולח…" : "שליחת פנייה וקבלת מענה"}
      </button>
    </form>
  );
}

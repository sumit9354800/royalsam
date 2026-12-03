"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { locations, propertyTypes, services, whatsappLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

type Fields = { name: string; phone: string; propertyType: string; service: string; location: string; details: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", phone: "", propertyType: "", service: "", location: "", details: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Please enter a valid 10-digit mobile number.";
  if (!f.propertyType) e.propertyType = "Please choose a property type.";
  if (!f.service) e.service = "Please choose a service.";
  if (!f.location) e.location = "Please choose your location.";
  return e;
}

/**
 * The enquiry is delivered to the business on WhatsApp as a pre-filled message,
 * so it works without a mail server. To also store leads, POST `fields` to your CRM/API in onSubmit.
 */
export default function EnquiryForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const msg = [
      "Hello Royal Sam Interior, I'd like a free consultation.",
      "",
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Property: ${f.propertyType}`,
      `Service: ${f.service}`,
      `Location: ${f.location}`,
      f.details.trim() ? `Details: ${f.details.trim()}` : "",
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-5 py-10">
        <CheckCircle2 className="h-10 w-10 text-gold" aria-hidden />
        <h3 className="font-serif text-4xl">Thank you, {f.name.split(" ")[0]}.</h3>
        <p className="max-w-md text-sm leading-relaxed text-stone-muted">
          Your enquiry has been prepared in WhatsApp — just press send there and our team will get back to you shortly.
          If WhatsApp didn&rsquo;t open, use the button below.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onSubmit} className="inline-flex items-center gap-3 bg-gold px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white hover:bg-gold-dark">
            <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp again
          </button>
          <button type="button" onClick={() => { setF(empty); setSent(false); }} className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-charcoal underline-offset-4 hover:underline">
            New enquiry
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof Fields) =>
    errors[k] ? <p id={`e-${k}`} role="alert" className="mt-2 text-xs text-[#a5432f]">{errors[k]}</p> : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });
  const select = "field cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23B9955B%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:12px] bg-[right_4px_center] bg-no-repeat pr-6";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <div>
        <label htmlFor="f-name" className="field-label">Full Name *</label>
        <input id="f-name" className="field" autoComplete="name" value={f.name} onChange={set("name")} placeholder="Your name" {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="f-phone" className="field-label">Phone Number *</label>
        <input id="f-phone" className="field" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} placeholder="10-digit mobile number" {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-propertyType" className="field-label">Property Type *</label>
        <select id="f-propertyType" className={select} value={f.propertyType} onChange={set("propertyType")} {...aria("propertyType")}>
          <option value="" disabled>Select property type</option>
          {propertyTypes.map((p) => <option key={p}>{p}</option>)}
        </select>
        {err("propertyType")}
      </div>
      <div>
        <label htmlFor="f-service" className="field-label">Preferred Service *</label>
        <select id="f-service" className={select} value={f.service} onChange={set("service")} {...aria("service")}>
          <option value="" disabled>Select a service</option>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
        </select>
        {err("service")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-location" className="field-label">Location *</label>
        <select id="f-location" className={select} value={f.location} onChange={set("location")} {...aria("location")}>
          <option value="" disabled>Select your city</option>
          {locations.map((l) => <option key={l}>{l}</option>)}
          <option>Other (Delhi NCR)</option>
        </select>
        {err("location")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-details" className="field-label">Project Details</label>
        <textarea id="f-details" rows={4} className="field resize-none" value={f.details} onChange={set("details")} placeholder="Tell us about your space, rooms, timeline or ideas" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-stone-muted">Your enquiry will open in WhatsApp, ready to send.</p>
        <button type="submit" className="inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-500 hover:bg-gold-dark">
          <WhatsAppIcon className="h-4 w-4" /> Send Enquiry
        </button>
      </div>
    </form>
  );
}

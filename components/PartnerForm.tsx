"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Copy, MessageSquare, Send } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { contentMap } from "@/lib/content";
import { BRAND_NAME, whatsAppUrl } from "@/lib/site";

export type PartnerCategory = "institution" | "mentor" | "investor" | "donor";

type Field = "name" | "email" | "phone" | "organization" | "country" | "category" | "message";
type Values = Record<Exclude<Field, "category">, string>;

const emptyValues: Values = { name: "", email: "", phone: "", organization: "", country: "", message: "" };
const fieldOrder: Field[] = ["name", "email", "phone", "organization", "country", "category", "message"];
// Keeps the WhatsApp link within a safe URL length, including for Sindhi and Urdu text.
const MESSAGE_LIMIT = 1000;

interface PartnerFormProps {
  category: PartnerCategory | "";
  onCategoryChange: (category: PartnerCategory | "") => void;
}

export function PartnerForm({ category, onCategoryChange }: PartnerFormProps) {
  const { t } = useLanguage();
  const copy = t.partner;
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [ready, setReady] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    resultRef.current?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView({ block: "center" });
  }, [ready]);

  const validate = () => {
    const digits = values.phone.replace(/\D/g, "").length;
    const next: Partial<Record<Field, string>> = {};
    if (values.name.trim().length < 2) next.name = copy.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = copy.errEmail;
    if (!/^\+?[\d\s()-]+$/.test(values.phone.trim()) || digits < 7 || digits > 15) next.phone = copy.errPhone;
    // Individual mentors and donors may not belong to an organisation.
    if (category === "institution" && !values.organization.trim()) next.organization = copy.errOrg;
    if (values.country.trim().length < 2) next.country = copy.errCountry;
    if (!category) next.category = copy.errCategory;
    if (values.message.trim().length < 20) next.message = copy.errMessage;
    return next;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    const firstInvalid = fieldOrder.find((field) => next[field]);
    if (firstInvalid) {
      document.getElementById(`partner-${firstInvalid}`)?.focus();
      return;
    }
    setCopyState("idle");
    setReady(true);
  };

  const clearError = (field: Field) =>
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));

  // The team reads inquiries in English, whichever language the visitor used.
  const labels = contentMap.en.partner;
  const inquiry = [
    `${BRAND_NAME}: ${labels.eyebrow}`,
    `${labels.category}: ${labels.categories.find((item) => item.id === category)?.title ?? ""}`,
    `${labels.fullName}: ${values.name.trim()}`,
    `${labels.email}: ${values.email.trim()}`,
    `${labels.phone}: ${values.phone.trim()}`,
    `${labels.organization}: ${values.organization.trim() || "-"}`,
    `${labels.country}: ${values.country.trim()}`,
    "",
    labels.message,
    values.message.trim()
  ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiry);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const fieldClass = (field: Field) =>
    `w-full min-h-12 rounded-xl border bg-white/[0.04] px-3.5 py-2.5 text-base text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold/40 ${
      errors[field] ? "border-red-400" : "border-white/20 focus:border-gold"
    }`;

  const a11y = (field: Field) => ({
    id: `partner-${field}`,
    name: field,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `partner-${field}-error` : undefined
  });

  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`partner-${field}-error`} className="mt-1 flex items-start gap-1.5 text-xs text-red-300">
        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>{errors[field]}</span>
      </p>
    );

  const input = (field: keyof Values, label: string, type: string, autoComplete: string, optional = false) => (
    <div className="min-w-0">
      <label htmlFor={`partner-${field}`} className="block text-sm font-medium text-stone-200 mb-1">
        {label}
        {optional && <span className="font-normal text-stone-300"> ({copy.optional})</span>}
      </label>
      <input
        {...a11y(field)}
        type={type}
        autoComplete={autoComplete}
        required={!optional}
        maxLength={120}
        value={values[field]}
        onChange={(event) => {
          setValues({ ...values, [field]: event.target.value });
          clearError(field);
        }}
        className={fieldClass(field)}
      />
      {errorText(field)}
    </div>
  );

  if (ready) {
    return (
      <div ref={resultRef} role="status" tabIndex={-1} className="partner-panel p-6 sm:p-10 text-center focus:outline-none">
        <CheckCircle2 className="w-10 h-10 mx-auto text-gold" />
        <h3 className="mt-3 font-serif text-2xl font-normal text-white">{copy.readyTitle}</h3>
        <p className="mt-2 mx-auto max-w-md text-sm text-stone-300">{copy.readyDesc}</p>
        <pre dir="auto" className="rounded-xl border border-white/10 bg-black/25 mt-5 max-h-56 overflow-auto whitespace-pre-wrap break-words p-4 text-start font-sans text-xs text-stone-300 select-text">
          {inquiry}
        </pre>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsAppUrl(inquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full press bg-cta px-5 text-sm font-semibold text-cta-ink hover:bg-cta-hover"
          >
            <MessageSquare className="w-4 h-4" />
            {copy.sendWhatsApp}
          </a>
          <button type="button" onClick={handleCopy} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-xs font-semibold text-stone-100 hover:border-gold cursor-pointer">
            <Copy className="w-4 h-4" />
            {copyState === "copied" ? copy.copied : copy.copy}
          </button>
          <button type="button" onClick={() => setReady(false)} className="min-h-11 px-3 text-sm font-medium text-stone-200 underline cursor-pointer">
            {copy.edit}
          </button>
        </div>
        {copyState === "failed" && <p className="mt-3 text-xs text-red-300">{copy.copyFailed}</p>}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="partner-panel p-6 sm:p-10">
      {Object.values(errors).some(Boolean) && (
        <p role="alert" className="mb-4 rounded-xl border border-red-400/40 bg-red-950/40 p-3 text-xs text-red-200">
          {copy.errorSummary}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {input("name", copy.fullName, "text", "name")}
        {input("email", copy.email, "email", "email")}
        {input("phone", copy.phone, "tel", "tel")}
        {input("organization", copy.organization, "text", "organization", category !== "institution")}
        {input("country", copy.country, "text", "country-name")}
        <div className="min-w-0">
          <label htmlFor="partner-category" className="block text-sm font-medium text-stone-200 mb-1">
            {copy.category}
          </label>
          <select
            {...a11y("category")}
            required
            value={category}
            onChange={(event) => {
              onCategoryChange(event.target.value as PartnerCategory | "");
              clearError("category");
              clearError("organization");
            }}
            className={fieldClass("category")}
          >
            <option value="">{copy.categoryPlaceholder}</option>
            {copy.categories.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
          {errorText("category")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="partner-message" className="block text-sm font-medium text-stone-200 mb-1">
            {copy.message}
          </label>
          <textarea
            {...a11y("message")}
            required
            rows={5}
            maxLength={MESSAGE_LIMIT}
            value={values.message}
            onChange={(event) => {
              setValues({ ...values, message: event.target.value });
              clearError("message");
            }}
            className={fieldClass("message")}
          />
          <div className="flex justify-between gap-3">
            <div>{errorText("message")}</div>
            <span className="ms-auto text-[11px] text-stone-300" dir="ltr">{values.message.length}/{MESSAGE_LIMIT}</span>
          </div>
        </div>
      </div>
      <button type="submit" className="mt-5 w-full min-h-12 rounded-full press bg-cta hover:bg-cta-hover text-cta-ink text-sm font-bold flex items-center justify-center gap-2 cursor-pointer">
        <Send className="w-4 h-4" />
        {copy.submit}
      </button>
    </form>
  );
}

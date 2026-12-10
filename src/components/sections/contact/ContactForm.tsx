"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Card } from "@/components/ui/Card";
import { INDUSTRIES, INTERESTS } from "@/content/plans";
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/validation";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  organisation: "",
  interest: "A FLINT demo",
  industry: "",
  description: "",
  phone: "",
  company_website: "",
};

type Field = keyof Omit<ContactFormValues, "company_website">;
type Status = "idle" | "submitting" | "success" | "error";

const INPUT_CLASSES =
  "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/60";

const INDUSTRY_CHOICES = [...INDUSTRIES.map((industry) => industry.name), "Other"];

const TEXT_FIELDS: { field: "name" | "email" | "organisation"; label: string; type: string; placeholder: string; autoComplete: string }[] = [
  { field: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name" },
  { field: "email", label: "Work email", type: "email", placeholder: "you@organisation.com", autoComplete: "email" },
  { field: "organisation", label: "Organisation", type: "text", placeholder: "Your college or organisation", autoComplete: "organization" },
];

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const confirmationRef = useRef<HTMLDivElement | null>(null);

  // An example chosen elsewhere on the site arrives as ?topic=...; it starts the question, and stays editable.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const topic = query.get("topic");
    const interest = INTERESTS.find((choice) => choice === query.get("interest"));
    const industry = INDUSTRY_CHOICES.find((choice) => choice === query.get("industry"));
    if (topic || interest || industry) {
      setValues((current) => ({
        ...current,
        interest: interest ?? current.interest,
        industry: industry ?? current.industry,
        description: current.description || (topic ? topic.slice(0, 1000) : ""),
      }));
    }
  }, []);

  useEffect(() => {
    if (status === "success") {
      confirmationRef.current?.focus();
    }
  }, [status]);

  function handleBlur(field: Field) {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateContactForm(values));
  }

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setTouched({ name: true, email: true, organisation: true, interest: true, industry: true, description: true, phone: true });
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("request-failed");

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        `We couldn't send your enquiry. Please try again, or write to ${["founder", "sundram.tech"].join("@")}.`,
      );
    }
  }

  function resetForm() {
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
    setStatus("idle");
    setErrorMessage(null);
  }

  if (status === "success") {
    return (
      <Card>
        <div ref={confirmationRef} tabIndex={-1} className="outline-none">
          <p className="text-lg font-semibold text-white">Thank you. SUN-DRAM has received your enquiry.</p>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            We will reply to the email address you gave, typically within one business day.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-6 text-sm text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
          >
            Send another enquiry
          </button>
        </div>
      </Card>
    );
  }

  const shown = (field: Field) => (touched[field] ? errors[field] : undefined);
  const descriptionError = shown("description");
  const industryError = shown("industry");
  const phoneError = shown("phone");
  const submitting = status === "submitting";

  return (
    <Card>
      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        {errorMessage && (
          <p role="alert" className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-300">
            {errorMessage}
          </p>
        )}

        {/* Honeypot — hidden from users and assistive tech */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company_website">Company Website</label>
          <input
            id="company_website"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company_website}
            onChange={(event) => handleChange("company_website", event.target.value)}
          />
        </div>

        <fieldset>
          <legend className="mb-3 block text-sm text-zinc-400">I&apos;m interested in</legend>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((choice) => (
              <label
                key={choice}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition focus-within:ring-2 focus-within:ring-cyan-400/60 ${
                  values.interest === choice ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100" : "border-white/10 text-zinc-400 hover:text-white"
                }`}
              >
                <input
                  type="radio"
                  name="interest"
                  value={choice}
                  checked={values.interest === choice}
                  onChange={() => handleChange("interest", choice)}
                  className="sr-only"
                />
                {choice}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="description" className="mb-2 block text-sm text-zinc-400">
            Describe your task
          </label>
          <textarea
            id="description"
            required
            rows={7}
            value={values.description}
            onChange={(event) => handleChange("description", event.target.value)}
            onBlur={() => handleBlur("description")}
            placeholder="Each morning I sequence the day’s work orders across three shared machines from a spreadsheet of operations and run times."
            aria-invalid={descriptionError ? "true" : undefined}
            aria-describedby={descriptionError ? "description-error" : undefined}
            className={`${INPUT_CLASSES} resize-y`}
          />
          {descriptionError && (
            <p id="description-error" className="mt-2 text-sm text-zinc-400">
              {descriptionError}
            </p>
          )}
        </div>

        {TEXT_FIELDS.map(({ field, label, type, placeholder, autoComplete }) => {
          const error = shown(field);
          return (
            <div key={field}>
              <label htmlFor={field} className="mb-2 block text-sm text-zinc-400">
                {label}
              </label>
              <input
                id={field}
                type={type}
                required
                autoComplete={autoComplete}
                value={values[field]}
                onChange={(event) => handleChange(field, event.target.value)}
                onBlur={() => handleBlur(field)}
                placeholder={placeholder}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={error ? `${field}-error` : undefined}
                className={INPUT_CLASSES}
              />
              {error && (
                <p id={`${field}-error`} className="mt-2 text-sm text-zinc-400">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        <div>
          <label htmlFor="industry" className="mb-2 block text-sm text-zinc-400">
            Industry
          </label>
          <select
            id="industry"
            required
            value={values.industry}
            onChange={(event) => handleChange("industry", event.target.value)}
            onBlur={() => handleBlur("industry")}
            aria-invalid={industryError ? "true" : undefined}
            aria-describedby={industryError ? "industry-error" : undefined}
            className={`${INPUT_CLASSES} [color-scheme:dark]`}
          >
            <option value="">Choose an industry</option>
            {INDUSTRY_CHOICES.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
          {industryError && (
            <p id="industry-error" className="mt-2 text-sm text-zinc-400">
              {industryError}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm text-zinc-400">
            Phone (optional)
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => handleChange("phone", event.target.value)}
            onBlur={() => handleBlur("phone")}
            placeholder="Phone number"
            aria-invalid={phoneError ? "true" : undefined}
            aria-describedby={phoneError ? "phone-error" : undefined}
            className={INPUT_CLASSES}
          />
          {phoneError && (
            <p id="phone-error" className="mt-2 text-sm text-zinc-400">
              {phoneError}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 rounded-full bg-[linear-gradient(135deg,#f3e0ad_0%,#cfa95f_52%,#e9cf90_100%)] px-7 py-3 text-sm font-semibold text-[#000] shadow-[0_8px_30px_rgba(201,164,92,0.28)] transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
        >
          {submitting ? "Sending…" : "Send enquiry"}
        </button>
      </form>
    </Card>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { INDUSTRIES } from "@/lib/validations";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      businessName: formData.get("businessName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      industry: formData.get("industry"),
      monthlyInvoices: formData.get("monthlyInvoices") || null,
      fundingNeeded: formData.get("fundingNeeded") || null,
      message: formData.get("message") || null,
      consent: formData.get("consent") === "on",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Something went wrong. Please try again.");
        setFieldErrors(json.fieldErrors ?? {});
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-lift text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center text-2xl">✅</div>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy">Message received</h3>
        <p className="mt-2 text-muted leading-relaxed">
          A funding specialist will follow up within 1 business day. In the meantime, feel free to explore our{" "}
          <a href="/resources/learning-center" className="text-teal-600 hover:underline">
            Learning Center
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 sm:p-8 shadow-lift space-y-5" noValidate>
      {error && <div className="rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{error}</div>}

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name" name="name" required errors={fieldErrors.name} />
        <Field label="Business" name="businessName" required errors={fieldErrors.businessName} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Email" name="email" type="email" required errors={fieldErrors.email} />
        <Field label="Phone" name="phone" type="tel" required errors={fieldErrors.phone} />
      </div>

      <SelectField label="Industry" name="industry" required options={INDUSTRIES} errors={fieldErrors.industry} />

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Monthly Invoices" name="monthlyInvoices" placeholder="e.g. $150,000" errors={fieldErrors.monthlyInvoices} />
        <Field label="Funding Needed" name="fundingNeeded" placeholder="e.g. $75,000" errors={fieldErrors.fundingNeeded} />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1.5" htmlFor="message">
          Message <span className="text-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          placeholder="Tell us a bit about your situation"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 rounded border-navy-200 text-teal-600 focus:ring-teal-400" />
        <span>
          I agree to be contacted by FactorNexa about my inquiry. We never sell your data.
          {fieldErrors.consent?.[0] && <span className="block text-xs text-red-600 mt-1">{fieldErrors.consent[0]}</span>}
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center rounded-full bg-teal px-6 py-3.5 font-semibold text-navy-900 hover:bg-teal-400 transition-colors disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  errors,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  errors?: string[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-700 mb-1.5" htmlFor={name}>
        {label} {required && <span className="text-teal-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={`w-full rounded-lg border ${
          errors?.length ? "border-red-400" : "border-navy-100"
        } px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400`}
      />
      {errors?.[0] && <p className="mt-1 text-xs text-red-600">{errors[0]}</p>}
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
  errors,
}: {
  label: string;
  name: string;
  options: readonly string[];
  required?: boolean;
  errors?: string[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-700 mb-1.5" htmlFor={name}>
        {label} {required && <span className="text-teal-600">*</span>}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className={`w-full rounded-lg border ${
          errors?.length ? "border-red-400" : "border-navy-100"
        } px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400`}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {errors?.[0] && <p className="mt-1 text-xs text-red-600">{errors[0]}</p>}
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { INDUSTRIES, YEARS_IN_BUSINESS, PAYMENT_TERMS } from "@/lib/validations";

const PROMISES = [
  "No credit pull on you",
  "1-hour response time",
  "Zero obligation quote",
  "Minimal paperwork to start",
];

type Result = { tierLabel: string; tierDescription: string; email: string } | null;

export function ApplicationForm() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<Result>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      businessName: formData.get("businessName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      industry: formData.get("industry"),
      yearsInBusiness: formData.get("yearsInBusiness"),
      amountToFactor: formData.get("amountToFactor"),
      monthlyVolume: formData.get("monthlyVolume") || null,
      paymentTerms: formData.get("paymentTerms"),
      notes: formData.get("notes") || null,
    };

    try {
      const res = await fetch("/api/applications", {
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

      setResult({ tierLabel: json.tierLabel, tierDescription: json.tierDescription, email: String(payload.email) });
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl bg-white p-8 shadow-lift text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center text-2xl">✅</div>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy">{result.tierLabel}</h3>
        <p className="mt-2 text-muted leading-relaxed">{result.tierDescription}</p>
        <div className="mt-6 rounded-xl bg-paper p-5 text-left">
          <p className="text-sm font-semibold text-navy">Next step: create your secure client portal</p>
          <p className="mt-1 text-sm text-muted">
            Track your application status and securely upload your AR aging report, sample invoice, and other
            documents so we can move faster.
          </p>
          <Link
            href={`/portal/register?email=${encodeURIComponent(result.email)}`}
            className="mt-4 inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 transition-colors"
          >
            Create Portal Account &rarr;
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 sm:p-8 shadow-lift space-y-5" noValidate>
      {error && (
        <div className="rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{error}</div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="First Name" name="firstName" required errors={fieldErrors.firstName} />
        <Field label="Last Name" name="lastName" required errors={fieldErrors.lastName} />
      </div>

      <Field label="Business Name" name="businessName" required errors={fieldErrors.businessName} />

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Business Email" name="email" type="email" required errors={fieldErrors.email} />
        <Field label="Phone" name="phone" type="tel" required errors={fieldErrors.phone} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <SelectField label="Industry" name="industry" required options={INDUSTRIES} errors={fieldErrors.industry} />
        <SelectField
          label="Years in Business"
          name="yearsInBusiness"
          required
          options={YEARS_IN_BUSINESS}
          errors={fieldErrors.yearsInBusiness}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field
          label="Amount to Factor"
          name="amountToFactor"
          type="number"
          required
          prefix="$"
          min={1000}
          placeholder="50,000"
          errors={fieldErrors.amountToFactor}
        />
        <Field
          label="Monthly Invoice Volume"
          name="monthlyVolume"
          type="number"
          prefix="$"
          min={0}
          placeholder="Optional"
          errors={fieldErrors.monthlyVolume}
        />
      </div>

      <SelectField
        label="Typical Payment Terms"
        name="paymentTerms"
        required
        options={PAYMENT_TERMS}
        errors={fieldErrors.paymentTerms}
      />

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1.5" htmlFor="notes">
          Notes <span className="text-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          placeholder="Anything else we should know?"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center rounded-full bg-teal px-6 py-3.5 font-semibold text-navy-900 hover:bg-teal-400 transition-colors disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Get My Free Quote — No Obligation"}
      </button>

      <p className="text-xs text-muted text-center">
        We never sell your data. By submitting, you agree to be contacted about your application.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  prefix,
  errors,
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  prefix?: string;
  errors?: string[];
  min?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-700 mb-1.5" htmlFor={name}>
        {label} {required && <span className="text-teal-600">*</span>}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">{prefix}</span>
        )}
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          className={`w-full rounded-lg border ${
            errors?.length ? "border-red-400" : "border-navy-100"
          } px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 ${prefix ? "pl-7" : ""}`}
          {...rest}
        />
      </div>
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

export function ApplicationPromises() {
  return (
    <ul className="mt-8 space-y-3">
      {PROMISES.map((p) => (
        <li key={p} className="flex items-center gap-3 text-navy-100">
          <span className="text-teal-400">✓</span> {p}
        </li>
      ))}
    </ul>
  );
}

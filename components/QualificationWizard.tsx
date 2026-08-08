"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  INDUSTRIES,
  YEARS_IN_BUSINESS,
  PAYMENT_TERMS,
  EMPLOYEE_BANDS,
  REVENUE_BANDS,
  DSO_BANDS,
  CREDIT_QUALITY,
  CONCENTRATION_BANDS,
  FUNDING_PURPOSES,
  FUNDING_TIMELINES,
  FUNDING_FREQUENCY,
  YES_NO,
  US_STATES,
} from "@/lib/validations";

type FieldType = "text" | "number" | "select" | "textarea" | "email" | "tel";

interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  options?: readonly string[];
  prefix?: string;
  placeholder?: string;
  required?: boolean;
  helper?: string;
}

interface StepConfig {
  title: string;
  description: string;
  fields: FieldConfig[];
}

const STEPS: StepConfig[] = [
  {
    title: "Business Information",
    description: "Tell us the basics about your company.",
    fields: [
      { name: "companyName", label: "Company Name", type: "text", required: true },
      { name: "industry", label: "Industry", type: "select", options: INDUSTRIES, required: true },
      { name: "state", label: "State", type: "select", options: US_STATES, required: true },
      { name: "yearsInBusiness", label: "Years in Business", type: "select", options: YEARS_IN_BUSINESS, required: true },
      { name: "employees", label: "Number of Employees", type: "select", options: EMPLOYEE_BANDS, required: true },
      { name: "monthlyRevenue", label: "Monthly Revenue", type: "select", options: REVENUE_BANDS, required: true },
      { name: "accountsReceivable", label: "Current Accounts Receivable Balance", type: "number", prefix: "$", required: true },
      { name: "monthlyInvoiceCount", label: "Number of Invoices per Month", type: "number", required: true },
      { name: "averageInvoiceAmount", label: "Average Invoice Amount", type: "number", prefix: "$", required: true },
      { name: "largestInvoice", label: "Largest Single Invoice", type: "number", prefix: "$", required: true },
      { name: "paymentTerms", label: "Average Payment Terms", type: "select", options: PAYMENT_TERMS, required: true },
      { name: "averageDSO", label: "Average Days Sales Outstanding (DSO)", type: "select", options: DSO_BANDS, required: true },
      { name: "governmentInvoices", label: "Do you invoice government agencies?", type: "select", options: YES_NO, required: true },
      { name: "consumerInvoices", label: "Do you invoice individual consumers (not businesses)?", type: "select", options: YES_NO, required: true },
    ],
  },
  {
    title: "Customer Information",
    description: "Underwriting leans on your customers' credit more than your own.",
    fields: [
      { name: "largestCustomerConcentration", label: "Largest Customer's Share of Total Receivables", type: "select", options: CONCENTRATION_BANDS, required: true },
      { name: "topCustomers", label: "Your Top Five Customers", type: "textarea", placeholder: "List your five largest customers by revenue", helper: "Optional, but speeds up underwriting" },
      { name: "creditQuality", label: "Overall Customer Credit Quality", type: "select", options: CREDIT_QUALITY, required: true },
      { name: "slowPayingCustomers", label: "Do you have consistently slow-paying customers?", type: "select", options: YES_NO, required: true },
      { name: "badDebtHistory", label: "Any bad debt / write-off history in the past 2 years?", type: "select", options: YES_NO, required: true },
    ],
  },
  {
    title: "Existing Financing",
    description: "Existing financing doesn't disqualify you — we just need the full picture.",
    fields: [
      { name: "existingBankLoan", label: "Do you have an existing bank loan?", type: "select", options: YES_NO, required: true },
      { name: "existingLineOfCredit", label: "Do you have an existing line of credit?", type: "select", options: YES_NO, required: true },
      { name: "currentFactor", label: "Are you currently using another factoring company?", type: "select", options: YES_NO, required: true },
      { name: "equipmentFinancing", label: "Do you have equipment financing?", type: "select", options: YES_NO, required: true },
    ],
  },
  {
    title: "Funding Needs",
    description: "What are you looking to fund, and how fast?",
    fields: [
      { name: "amountRequested", label: "Amount Requested", type: "number", prefix: "$", required: true },
      { name: "purpose", label: "Primary Purpose", type: "select", options: FUNDING_PURPOSES, required: true },
      { name: "timeline", label: "Funding Timeline", type: "select", options: FUNDING_TIMELINES, required: true },
      { name: "fundingFrequency", label: "Desired Funding Frequency", type: "select", options: FUNDING_FREQUENCY, required: true },
    ],
  },
  {
    title: "Contact Information",
    description: "Last step — where should we send your results?",
    fields: [
      { name: "fullName", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Business Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel", required: true },
    ],
  },
];

const READINESS_STYLES: Record<string, string> = {
  "Ready Now": "bg-teal-50 text-teal-700 border-teal-200",
  "Needs Preparation": "bg-amber-50 text-amber-700 border-amber-200",
  "Not Ready Yet": "bg-navy-50 text-navy-700 border-navy-200",
};

interface WizardResult {
  id: string;
  score: number;
  fundingReadiness: string;
  estimatedAdvanceRateLow: number;
  estimatedAdvanceRateHigh: number;
  estimatedFundingAmount: number;
  riskScore: number;
  approvalProbability: number;
  recommendedProgram: string;
  requiredDocuments: string[];
  nextSteps: string[];
  reasons: string[];
}

function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function QualificationWizard() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<WizardResult | null>(null);

  const current = STEPS[step];
  const isLastStep = step === STEPS.length - 1;

  function update(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  function validateStep(): boolean {
    const missing: Record<string, string[]> = {};
    for (const f of current.fields) {
      if (f.required && !values[f.name]?.trim()) {
        missing[f.name] = ["This field is required"];
      }
    }
    setFieldErrors(missing);
    return Object.keys(missing).length === 0;
  }

  function handleNext() {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function handleBack() {
    setFieldErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit() {
    if (!validateStep()) return;
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Something went wrong. Please try again.");
        setFieldErrors(json.fieldErrors ?? {});
        return;
      }
      setResult(json as WizardResult);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="rounded-2xl bg-white shadow-lift p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Your funding readiness</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-navy">{values.companyName}</h3>
          </div>
          <span
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
              READINESS_STYLES[result.fundingReadiness] ?? "bg-navy-50 text-navy-700 border-navy-200"
            }`}
          >
            {result.fundingReadiness}
          </span>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Stat label="Qualification Score" value={`${result.score}/100`} />
          <Stat label="Approval Probability" value={`${result.approvalProbability}%`} />
          <Stat label="Est. Advance Rate" value={`${result.estimatedAdvanceRateLow}–${result.estimatedAdvanceRateHigh}%`} />
          <Stat label="Est. Funding Amount" value={currency(result.estimatedFundingAmount)} accent />
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-display font-bold text-navy">Recommended Program</h4>
            <p className="mt-2 text-sm text-muted leading-relaxed">{result.recommendedProgram}</p>

            <h4 className="mt-6 font-display font-bold text-navy">Why this result</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {result.reasons.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="text-teal-600 mt-0.5">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-navy">Required Documentation</h4>
            <ul className="mt-2 space-y-2 text-sm text-muted">
              {result.requiredDocuments.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-teal-600 mt-0.5">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-display font-bold text-navy">Recommended Next Steps</h4>
            <ol className="mt-2 space-y-2 text-sm text-muted list-decimal list-inside">
              {result.nextSteps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-paper p-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-navy-700">
            Risk score: <span className="font-semibold">{result.riskScore}/100</span> (lower is better) — a funding
            specialist will confirm final terms after reviewing your documents.
          </p>
          <Link
            href={`/portal/register?email=${encodeURIComponent(values.email ?? "")}`}
            className="inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 transition-colors whitespace-nowrap"
          >
            Create Portal Account &rarr;
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white shadow-lift p-6 sm:p-10">
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.title} className="flex-1">
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-teal-500" : "bg-navy-100"}`} />
          </div>
        ))}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wide text-teal-600">
        Step {step + 1} of {STEPS.length}
      </p>
      <h3 className="mt-1 font-display text-2xl font-bold text-navy">{current.title}</h3>
      <p className="mt-1 text-sm text-muted">{current.description}</p>

      {error && <div className="mt-4 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{error}</div>}

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {current.fields.map((f) => (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <WizardField field={f} value={values[f.name] ?? ""} onChange={(v) => update(f.name, v)} errors={fieldErrors[f.name]} />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          disabled={step === 0}
          className="inline-flex items-center rounded-full border border-navy-100 px-5 py-2.5 text-sm font-semibold text-navy-700 disabled:opacity-40 hover:bg-paper transition-colors"
        >
          Back
        </button>
        {isLastStep ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex items-center rounded-full bg-teal px-7 py-3 text-sm font-semibold text-navy-900 hover:bg-teal-400 transition-colors disabled:opacity-60"
          >
            {submitting ? "Calculating…" : "See My Results"}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white hover:bg-navy-600 transition-colors"
          >
            Continue &rarr;
          </button>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-4 ${accent ? "bg-teal-500 text-navy-900" : "bg-paper text-navy"}`}>
      <p className={`text-xs font-semibold uppercase tracking-wide ${accent ? "text-navy-900/70" : "text-muted"}`}>{label}</p>
      <p className="mt-1 font-display text-xl font-bold">{value}</p>
    </div>
  );
}

function WizardField({
  field,
  value,
  onChange,
  errors,
}: {
  field: FieldConfig;
  value: string;
  onChange: (v: string) => void;
  errors?: string[];
}): ReactNode {
  const errClass = errors?.length ? "border-red-400" : "border-navy-100";

  if (field.type === "select") {
    return (
      <label className="block">
        <span className="block text-sm font-medium text-navy-700 mb-1.5">
          {field.label} {field.required && <span className="text-teal-600">*</span>}
        </span>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-lg border ${errClass} px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-400`}
        >
          <option value="" disabled>
            Select…
          </option>
          {field.options?.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors?.[0] && <p className="mt-1 text-xs text-red-600">{errors[0]}</p>}
      </label>
    );
  }

  if (field.type === "textarea") {
    return (
      <label className="block">
        <span className="block text-sm font-medium text-navy-700 mb-1.5">
          {field.label} {field.helper && <span className="text-muted font-normal">({field.helper})</span>}
        </span>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          placeholder={field.placeholder}
          className={`w-full rounded-lg border ${errClass} px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400`}
        />
        {errors?.[0] && <p className="mt-1 text-xs text-red-600">{errors[0]}</p>}
      </label>
    );
  }

  return (
    <label className="block">
      <span className="block text-sm font-medium text-navy-700 mb-1.5">
        {field.label} {field.required && <span className="text-teal-600">*</span>}
      </span>
      <div className="relative">
        {field.prefix && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">{field.prefix}</span>}
        <input
          type={field.type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className={`w-full rounded-lg border ${errClass} px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 ${field.prefix ? "pl-7" : ""}`}
        />
      </div>
      {errors?.[0] && <p className="mt-1 text-xs text-red-600">{errors[0]}</p>}
    </label>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefillEmail = searchParams.get("email") || "";

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const payload = {
      fullName: formData.get("fullName"),
      businessName: formData.get("businessName") || null,
      phone: formData.get("phone") || null,
      email: formData.get("email"),
      password: formData.get("password"),
    };

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Unable to create account.");
        setFieldErrors(json.fieldErrors ?? {});
        return;
      }
      router.push("/portal/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{error}</div>}

      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-navy-700 mb-1.5">Full Name</label>
        <input
          id="fullName"
          name="fullName"
          required
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        {fieldErrors.fullName?.[0] && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName[0]}</p>}
      </div>

      <div>
        <label htmlFor="businessName" className="block text-sm font-medium text-navy-700 mb-1.5">
          Business Name <span className="text-muted font-normal">(optional)</span>
        </label>
        <input
          id="businessName"
          name="businessName"
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-1.5">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={prefillEmail}
          autoComplete="email"
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        {fieldErrors.email?.[0] && <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-navy-700 mb-1.5">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="new-password"
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
        <p className="mt-1 text-xs text-muted">At least 10 characters with uppercase, lowercase, and a number.</p>
        {fieldErrors.password?.[0] && <p className="mt-1 text-xs text-red-600">{fieldErrors.password[0]}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-600 transition-colors disabled:opacity-60"
      >
        {submitting ? "Creating account…" : "Create Account"}
      </button>

      <p className="text-sm text-center text-muted">
        Already have an account?{" "}
        <Link href="/portal/login" className="text-teal-600 font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}

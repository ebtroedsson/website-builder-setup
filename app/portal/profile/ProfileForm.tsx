"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function ProfileForm({
  initialFullName,
  initialBusinessName,
  initialPhone,
  email,
}: {
  initialFullName: string;
  initialBusinessName: string;
  initialPhone: string;
  email: string;
}) {
  const router = useRouter();
  const [fullName, setFullName] = useState(initialFullName);
  const [businessName, setBusinessName] = useState(initialBusinessName);
  const [phone, setPhone] = useState(initialPhone);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, businessName, phone }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Could not save changes.");
        return;
      }
      setSaved(true);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white border border-navy-100 p-7 space-y-5 max-w-lg">
      {error && <div className="rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{error}</div>}
      {saved && <div className="rounded-lg bg-teal-50 text-teal-700 text-sm px-4 py-3">Profile updated.</div>}

      <div>
        <label className="block text-sm font-medium text-navy-700 mb-1.5">Email</label>
        <input value={email} disabled className="w-full rounded-lg border border-navy-100 bg-paper px-3.5 py-2.5 text-sm text-muted" />
        <p className="mt-1 text-xs text-muted">Contact support to change your login email.</p>
      </div>
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-navy-700 mb-1.5">Full Name</label>
        <input
          id="fullName"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>
      <div>
        <label htmlFor="businessName" className="block text-sm font-medium text-navy-700 mb-1.5">Business Name</label>
        <input
          id="businessName"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-navy-700 mb-1.5">Phone</label>
        <input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-navy-100 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 transition-colors disabled:opacity-60"
      >
        {saving ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}

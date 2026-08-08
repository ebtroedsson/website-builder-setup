import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Client Login" };

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <Link href="/"><Logo size={32} /></Link>
        </div>
        <div className="rounded-2xl bg-white border border-navy-100 shadow-card p-7">
          <h1 className="font-display text-xl font-bold text-navy mb-1">Welcome back</h1>
          <p className="text-sm text-muted mb-6">Sign in to your secure client portal.</p>
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Logo } from "./Logo";
import { SignOutButton } from "./SignOutButton";

export function PortalNav({ name }: { name: string }) {
  return (
    <header className="border-b border-navy-100 bg-white">
      <div className="container-xl flex items-center justify-between h-16">
        <Link href="/portal/dashboard">
          <Logo size={26} />
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-navy-700">
          <Link href="/portal/dashboard" className="hover:text-teal-600 transition-colors">Dashboard</Link>
          <Link href="/portal/documents" className="hover:text-teal-600 transition-colors">Documents</Link>
        </nav>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-sm text-muted">Hi, {name.split(" ")[0]}</span>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}

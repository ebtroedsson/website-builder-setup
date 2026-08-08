import Link from "next/link";
import { Logo } from "./Logo";
import { SignOutButton } from "./SignOutButton";

const LINKS = [
  { href: "/portal/dashboard", label: "Dashboard" },
  { href: "/portal/funding", label: "Funding" },
  { href: "/portal/documents", label: "Documents" },
  { href: "/portal/messages", label: "Messages" },
  { href: "/portal/notifications", label: "Notifications" },
  { href: "/portal/agreements", label: "Agreements" },
  { href: "/portal/profile", label: "Profile" },
];

export function PortalNav({ name, unreadCount = 0 }: { name: string; unreadCount?: number }) {
  return (
    <header className="border-b border-navy-100 bg-white">
      <div className="container-xl flex items-center justify-between h-16 gap-4">
        <Link href="/portal/dashboard" className="shrink-0">
          <Logo size={26} />
        </Link>
        <nav className="flex-1 flex items-center gap-5 text-sm font-medium text-navy-700 overflow-x-auto scrollbar-none">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="whitespace-nowrap hover:text-teal-600 transition-colors relative">
              {link.label}
              {link.href === "/portal/notifications" && unreadCount > 0 && (
                <span className="ml-1 inline-flex items-center justify-center rounded-full bg-teal-500 text-white text-[10px] font-bold w-4 h-4">
                  {unreadCount}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline text-sm text-muted">Hi, {name.split(" ")[0]}</span>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#advantages", label: "Why Factor" },
  { href: "#industries", label: "Industries" },
  { href: "#calculator", label: "Calculator" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "bg-white/85 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container-xl flex items-center justify-between h-16 md:h-20">
        <Link href="/" aria-label="FactorNexa home">
          <Logo size={30} />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/portal/login" className="text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors">
            Client Login
          </Link>
          <a
            href="#apply"
            className="inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 transition-colors"
          >
            Get Funded
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-navy"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-navy-100 shadow-lift">
          <div className="container-xl py-4 flex flex-col gap-4">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-navy-700" onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <Link href="/portal/login" className="text-sm font-medium text-navy-700" onClick={() => setOpen(false)}>
              Client Login
            </Link>
            <a
              href="#apply"
              className="inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Get Funded
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

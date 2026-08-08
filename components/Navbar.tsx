"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

const HOW_IT_WORKS_LINKS = [
  { href: "/how-it-works", label: "Overview" },
  { href: "/how-it-works/what-is-invoice-factoring", label: "What Is Invoice Factoring?" },
  { href: "/how-it-works/benefits", label: "Benefits" },
  { href: "/industries", label: "Industries We Serve" },
  { href: "/funding-calculator", label: "Funding Calculator" },
  { href: "/qualification-wizard", label: "Qualification Wizard" },
];

const RESOURCES_LINKS = [
  { href: "/resources/learning-center", label: "Learning Center" },
  { href: "/resources/blog", label: "Blog" },
  { href: "/resources/case-studies", label: "Case Studies" },
  { href: "/resources", label: "Guides & Downloads" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faq", label: "FAQ" },
];

const SIMPLE_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function Dropdown({
  label,
  links,
  openMenu,
  setOpenMenu,
  id,
}: {
  label: string;
  links: { href: string; label: string }[];
  openMenu: string | null;
  setOpenMenu: (v: string | null) => void;
  id: string;
}) {
  const isOpen = openMenu === id;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [isOpen, setOpenMenu]);

  return (
    <div className="relative" ref={ref}>
      <button
        className="flex items-center gap-1 text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors"
        aria-expanded={isOpen}
        onClick={() => setOpenMenu(isOpen ? null : id)}
      >
        {label}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 rounded-xl bg-white shadow-lift border border-navy-100 py-2 z-50">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-2.5 text-sm text-navy-700 hover:bg-paper hover:text-teal-700 transition-colors"
              onClick={() => setOpenMenu(null)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="container-xl flex items-center justify-between h-16 md:h-20">
        <Link href="/" aria-label="FactorNexa home">
          <Logo size={30} />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          <Dropdown label="How It Works" links={HOW_IT_WORKS_LINKS} openMenu={openMenu} setOpenMenu={setOpenMenu} id="how" />
          <Link href="/industries" className="text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors">
            Industries
          </Link>
          <Dropdown label="Resources" links={RESOURCES_LINKS} openMenu={openMenu} setOpenMenu={setOpenMenu} id="resources" />
          {SIMPLE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/portal/login" className="text-sm font-medium text-navy-700 hover:text-teal-600 transition-colors">
            Client Login
          </Link>
          <Link
            href="/apply"
            className="inline-flex items-center rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-600 transition-colors"
          >
            Apply Now
          </Link>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-navy"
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
        <div className="lg:hidden bg-white border-t border-navy-100 shadow-lift max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="container-xl py-4 flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted mt-2">How It Works</p>
            {HOW_IT_WORKS_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="py-2 text-sm font-medium text-navy-700" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <p className="text-xs font-semibold uppercase tracking-wide text-muted mt-3">Resources</p>
            {RESOURCES_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="py-2 text-sm font-medium text-navy-700" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <div className="mt-3 border-t border-navy-100 pt-3 flex flex-col gap-1">
              {SIMPLE_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="py-2 text-sm font-medium text-navy-700" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              ))}
              <Link href="/portal/login" className="py-2 text-sm font-medium text-navy-700" onClick={() => setOpen(false)}>
                Client Login
              </Link>
              <Link
                href="/apply"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

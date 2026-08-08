import Link from "next/link";
import { Logo } from "./Logo";

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "How It Works",
    links: [
      { href: "/how-it-works", label: "Overview" },
      { href: "/how-it-works/what-is-invoice-factoring", label: "What Is Invoice Factoring?" },
      { href: "/how-it-works/benefits", label: "Benefits" },
      { href: "/funding-calculator", label: "Funding Calculator" },
      { href: "/qualification-wizard", label: "Qualification Wizard" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { href: "/industries/trucking", label: "Trucking" },
      { href: "/industries/staffing", label: "Staffing" },
      { href: "/industries/construction", label: "Construction" },
      { href: "/industries/healthcare", label: "Healthcare" },
      { href: "/industries", label: "View All Industries" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/resources/learning-center", label: "Learning Center" },
      { href: "/resources/blog", label: "Blog" },
      { href: "/resources/case-studies", label: "Case Studies" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/apply", label: "Apply Now" },
      { href: "/portal/login", label: "Client Portal" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-xl py-14">
        <div className="grid md:grid-cols-[1.2fr,2fr] gap-10">
          <div className="max-w-sm">
            <Logo size={30} dark />
            <p className="mt-4 text-sm text-navy-200 leading-relaxed">
              FactorNexa connects growing businesses with invoice factoring lines so you get paid on your terms, not
              your customers&apos;.
            </p>
            <p className="mt-4 text-sm text-navy-300">
              <a href="mailto:hello@factornexa.com" className="hover:text-teal transition-colors">hello@factornexa.com</a>
              <br />
              <a href="tel:+18005550142" className="hover:text-teal transition-colors">(800) 555-0142</a>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="font-semibold text-white mb-3">{col.heading}</h4>
                <ul className="space-y-2 text-navy-200">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:text-teal transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-700 flex flex-col sm:flex-row justify-between gap-4 text-xs text-navy-300">
          <p>&copy; {new Date().getFullYear()} FactorNexa. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-teal transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-teal transition-colors">Terms of Service</Link>
            <span>FactorNexa is a factoring brokerage. Terms are provided by our funding partners and subject to underwriting.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

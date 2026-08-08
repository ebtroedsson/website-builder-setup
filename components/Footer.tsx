import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-xl py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
          <div className="max-w-sm">
            <Logo size={30} dark />
            <p className="mt-4 text-sm text-navy-200 leading-relaxed">
              FactorNexa connects growing businesses with invoice factoring lines so you get paid on your terms, not
              your customers&apos;.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h4 className="font-semibold text-white mb-3">Company</h4>
              <ul className="space-y-2 text-navy-200">
                <li><a href="#how-it-works" className="hover:text-teal transition-colors">How It Works</a></li>
                <li><a href="#industries" className="hover:text-teal transition-colors">Industries</a></li>
                <li><a href="#faq" className="hover:text-teal transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Get Started</h4>
              <ul className="space-y-2 text-navy-200">
                <li><a href="#apply" className="hover:text-teal transition-colors">Apply Now</a></li>
                <li><a href="#calculator" className="hover:text-teal transition-colors">Fee Calculator</a></li>
                <li><Link href="/portal/login" className="hover:text-teal transition-colors">Client Portal</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Legal</h4>
              <ul className="space-y-2 text-navy-200">
                <li><a href="#" className="hover:text-teal transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-teal transition-colors">Terms of Service</a></li>
                <li><a href="mailto:hello@factornexa.com" className="hover:text-teal transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-700 flex flex-col sm:flex-row justify-between gap-4 text-xs text-navy-300">
          <p>&copy; {new Date().getFullYear()} FactorNexa. All rights reserved.</p>
          <p>FactorNexa is a factoring brokerage. Terms are provided by our funding partners and subject to underwriting.</p>
        </div>
      </div>
    </footer>
  );
}

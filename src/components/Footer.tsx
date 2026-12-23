import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="mt-16 sm:mt-20 border-t border-stone-200 bg-white text-slate-600 pb-16 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-7 w-7" />
              <p className="text-base font-bold tracking-tight text-slate-900">
                Rupee<span className="text-emerald-700">Metric</span>
              </p>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">
              Independent financial calculators, pre-computed loan &amp; SIP schedules,
              and transparent side-by-side comparisons.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Calculators
            </p>
            <ul className="mt-3 space-y-2.5 text-xs font-medium">
              <li><Link href="/calculators/sip-calculator" className="hover:text-emerald-700">SIP Return Calculator</Link></li>
              <li><Link href="/calculators/emi-calculator" className="hover:text-emerald-700">Loan EMI Calculator</Link></li>
              <li><Link href="/calculators/compound-interest-calculator" className="hover:text-emerald-700">Compound Interest</Link></li>
              <li><Link href="/calculators/freelance-rate-calculator" className="hover:text-emerald-700">Freelance Rate</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Directories
            </p>
            <ul className="mt-3 space-y-2.5 text-xs font-medium">
              <li><Link href="/news" className="hover:text-emerald-700">Live Finance News</Link></li>
              <li><Link href="/scenarios" className="hover:text-emerald-700">All Scenarios (1,260+)</Link></li>
              <li><Link href="/salary" className="hover:text-emerald-700">In-Hand Salary (3–100 LPA)</Link></li>
              <li><Link href="/guides" className="hover:text-emerald-700">Finance &amp; Tax Guides</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Company &amp; Legal
            </p>
            <ul className="mt-3 space-y-2.5 text-xs font-medium">
              <li><Link href="/about" className="hover:text-emerald-700">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-700">Contact</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-emerald-700">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-emerald-700">Terms &amp; Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row justify-between gap-2">
          <p>© 2026 RupeeMetric. Educational estimates only — not financial advice.</p>
          <p>Client-side calculations · Zero data stored.</p>
        </div>
      </div>
    </footer>
  );
}

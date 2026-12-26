import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | RupeeMetric",
  description: "Learn about RupeeMetric's mission to make personal finance math transparent and accessible.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-10 shadow-sm space-y-6">
        <div className="space-y-2 border-b border-stone-100 pb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
            About
          </p>
          <h1 className="font-display text-3xl sm:text-4xl text-slate-950">
            About RupeeMetric
          </h1>
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
          <p>
            RupeeMetric is an independent financial tools and comparison directory built
            to help individuals, freelancers, creators, and families run clear numbers
            before making borrowing, investing, or pricing decisions.
          </p>
          <p>
            Every calculator runs locally in your browser using transparent standard
            formulas — with zero sign-ups, zero paywalls, and no personal financial
            data ever stored on our servers.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2">
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-slate-950">31</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Interactive Calculators</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-slate-950">1,260+</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Pre-Calculated Scenarios</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-slate-950">10</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Editorial Guides</p>
          </div>
          <div className="rounded-xl bg-stone-50 p-4 border border-stone-200/70">
            <p className="tabular-nums text-2xl font-extrabold text-emerald-800">45</p>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Salary Breakdowns</p>
          </div>
        </div>

        <section className="space-y-2.5 border-t border-stone-100 pt-6">
          <h2 className="text-lg font-bold text-slate-950">Editorial &amp; Formula Methodology</h2>
          <p className="text-sm leading-relaxed text-slate-700">
            All calculators and worked examples on RupeeMetric use standard, verifiable financial
            formulas: reducing-balance monthly compounding for loan EMIs, beginning-of-period
            compounding for mutual fund SIPs, quarterly compounding for Indian Fixed Deposits and
            small savings schemes, and FY 2025-26 New vs Old income tax slabs including standard
            deductions and rebate thresholds. Every formula runs directly in your browser without
            storing or transmitting personal inputs.
          </p>
        </section>

        <section className="space-y-2.5 border-t border-stone-100 pt-6">
          <h2 className="text-lg font-bold text-slate-950">Independent Disclaimer</h2>
          <p className="text-sm leading-relaxed text-slate-700">
            RupeeMetric publishes educational tools, comparisons, and planning guides for
            informational purposes only. We are not a SEBI-registered investment advisor, chartered
            accountant, or bank. Interest rates, tax rules, and mutual fund returns change over
            time — always confirm final figures with your bank, official government circulars, or
            a qualified financial advisor before acting.
          </p>
        </section>

        <section className="space-y-2.5 border-t border-stone-100 pt-6">
          <h2 className="text-lg font-bold text-slate-950">Contact &amp; Corrections</h2>
          <p className="text-sm leading-relaxed text-slate-700">
            Spot a rate update or want to suggest a new calculator or guide? Reach our editorial
            team at{" "}
            <a
              href="mailto:hello@rupeemetric.in"
              className="font-semibold text-emerald-800 underline hover:text-emerald-700"
            >
              hello@rupeemetric.in
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="font-semibold text-emerald-800 underline hover:text-emerald-700">
              Contact page
            </Link>
            .
          </p>
        </section>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
          >
            ← Back to Calculators
          </Link>
        </div>
      </div>
    </div>
  );
}

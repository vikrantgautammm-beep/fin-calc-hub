import type { Metadata } from "next";
import Link from "next/link";
import { SALARIES } from "@/data/salaries";
import { calculateNewRegimeTax, formatMoney } from "@/lib/finance";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "In-Hand Salary Calculator & CTC Breakdown (4 LPA to 50 LPA) | RupeeMetric",
  description:
    "Check exact monthly take-home salary for 4 LPA to 50 LPA packages in India under the FY 2025-26 New Tax Regime.",
  alternates: { canonical: "/salary" },
};

export default function SalaryIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
          CTC to Take-Home
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-slate-950">
          In-Hand Salary Breakdowns (4 LPA – 50 LPA)
        </h1>
        <p className="text-sm text-slate-600">
          Exact monthly take-home pay under India&apos;s FY 2025-26 New Tax Regime
          (including ₹75,000 standard deduction and 87A rebate up to ₹12L taxable).
        </p>
      </header>

      <AdSlot slotName="top-banner" />

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {SALARIES.map((s) => {
          const tax = calculateNewRegimeTax(s.annualCtc);
          return (
            <Link
              key={s.slug}
              href={`/salary/${s.slug}`}
              className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm hover:border-emerald-700 transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                {s.lpa} LPA CTC
              </span>
              <p className="tabular-nums mt-1 text-lg font-extrabold text-slate-950">
                {formatMoney(tax.inHandMonthly, "INR")}
                <span className="text-xs font-medium text-slate-500"> / mo</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Annual Tax: {formatMoney(tax.totalTax, "INR")}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
